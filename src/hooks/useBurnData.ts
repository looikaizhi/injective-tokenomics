// src/hooks/useBurnData.ts
import { getNetworkEndpoints, Network } from '@injectivelabs/networks';
import { IndexerGrpcAuctionApi ,ChainGrpcBankApi } from '@injectivelabs/sdk-ts';
import { useState, useEffect, useCallback } from 'react';
//import Big from 'big.js';

// 定义 API 返回的原始数据接口
interface RawAuctionBasket {
  amount: Array<{
    denom: string;
    amount: string;
  }>;
  auctionRound: string;
  auctionClosingTime: string;
  highestBidder: string;
  highestBidAmount: string;
}

interface DerivativeMarket {
  market: {
    ticker: string;
  };
  mark_price: string;
}

// 定义你需要的格式化后的返回结果
interface FormattedAuctionData {
  totalAccumulatedAmount: string; // 转换后的 INJ 数量
  auctionRound: number;           // 轮次数字
}

const getSymbolFromDenom = (denom: string): string => {
  if (denom === 'inj') return 'INJ';
  if (denom.includes('peggy0xdAC17F958D2ee523a2206206994597C13D831ec7')) return 'USDT';
  if (denom.startsWith('factory/')) {
    const parts = denom.split('/');
    const lastPart = parts[parts.length - 1];
    // 处理类似 inj1300xcg... 这种长地址，提取其 symbol
    return lastPart.includes('inj1') ? 'TOKEN' : lastPart.toUpperCase();
  }
  return '';
};

export const getDecimalsAuto = async (denom: string, bankApi: ChainGrpcBankApi) => {

  try {
    // 1. 请求该 denom 的官方元数据
    const metadata = await bankApi.fetchDenomMetadata(denom);
    
    // 2. 在 Injective 中，精度通常定义在 denom_units 中最高的那个 exponent
    const unit = metadata?.denomUnits.reduce((prev, curr) => 
      (prev.exponent > curr.exponent) ? prev : curr
    );

    return unit?.exponent || 18; // 默认返回 18
  } catch {
    // 某些新出的 factory 代币可能还没注册 metadata
    return 18; 
  }
};

/**
 * 获取并处理最新的拍卖资产详情
 */
export const fetchAndFormatAuctionData = async (bankApi: ChainGrpcBankApi): 
  Promise<FormattedAuctionData | null> => {

  const BASKET_URL = "https://sentry.lcd.injective.network/injective/auction/v1beta1/basket";
  const DERIVATIVE_PRICE_URL = "https://sentry.lcd.injective.network/injective/exchange/v2/derivative/markets"

  try {
    const [basketRes, derivativeRes] = await Promise.all([
      fetch(BASKET_URL).then(res => res.json()),
      fetch(DERIVATIVE_PRICE_URL).then(res => res.json()),
    ]);
    if (!(basketRes && derivativeRes)) throw new Error("网络请求失败");
    
    const basketData: RawAuctionBasket = basketRes
    const derivativeMarkets = derivativeRes.markets;

    // 1. 累加 USD 价值（使用 number）
    let totalBasketValueUsd = 0;

    // 2. 遍历并累加所有 amount（用同步循环保证顺序 & await 精度获取）
    for (const item of basketData.amount) {
      const symbol = getSymbolFromDenom(item.denom).toUpperCase();
      if (!symbol) continue;
      let price = 0;

      // 2. 特殊处理稳定币：如果是 USDT 或 USDC，直接设为 1
      if (symbol === 'USDT' || symbol === 'AUSD') {
        price = 1;
      }else{
        const derivativeMarket: DerivativeMarket | undefined = derivativeMarkets.find((m: DerivativeMarket) => 
          m.market.ticker.toUpperCase().startsWith(`${symbol}/`)
        );
        if (!derivativeMarket || !derivativeMarket.mark_price) continue
        else{
          price = Number(derivativeMarket.mark_price)
        }
      }
      
      // console.log(`address: ${item.denom}, price:${price}`)

      const decimals = await getDecimalsAuto(item.denom, bankApi);
      const amount = Number(item.amount) / Math.pow(10, decimals);

      totalBasketValueUsd += amount * price;
    }

    // 3. 转换成 INJ 计价（用 number）
    const injInfo = derivativeMarkets.find((m: DerivativeMarket) => 
        m.market.ticker.toUpperCase().startsWith(`INJ/`)
      );
    const injPrice = Number(injInfo?.mark_price ?? 1);
    const finalAmount = injPrice ? totalBasketValueUsd / injPrice : 0;

    // 4. 返回结果（字符串仅用于显示，内部计算已用 number）
    return {
      totalAccumulatedAmount: finalAmount.toFixed(2),
      auctionRound: parseInt(basketData.auctionRound, 10)
    };

  } catch (error) {
    console.error("获取拍卖数据出错:", error);
    return null;
  }
};

// 模拟返回的数据接口
interface BurnData {
  totalBurned: number;
  currentAuctionAmount: number;
  week: number;
}

export const useBurnData = () => {

  const endpoints = getNetworkEndpoints(Network.Mainnet);
  const auctionApi = new IndexerGrpcAuctionApi(endpoints.indexer);
  const bankApi = new ChainGrpcBankApi(endpoints.grpc)

  const [data, setData] = useState<BurnData>({
    totalBurned: 0,
    currentAuctionAmount: 0,
    week: 0,
  });
  const [loading, setLoading] = useState(true);
  const [_loading, _setLoading] = useState(true);

  const fetchData = useCallback(async () => {
    try{
      if(!_loading) _setLoading(true)
      const burnt = await auctionApi.fetchInjBurnt()
      const _data = await fetchAndFormatAuctionData(bankApi);
      
      const parsedAuction = Number(_data?.totalAccumulatedAmount ?? 0);
      const parsedWeek = Number(_data?.auctionRound ?? 0);
      // console.log(`Amount: ${parsedAuction}`)

      setData({
        totalBurned: burnt, 
        currentAuctionAmount: Number.isFinite(parsedAuction) ? parsedAuction : 0, 
        week: Number.isFinite(parsedWeek) ? parsedWeek : 0, 
      });
    } catch (error){
      console.error(error)
    } finally {
      setLoading(false)
      _setLoading(false)
    }
  },[]);

  useEffect(() => {
    fetchData();

    const timer = setInterval(()=>{
      fetchData();
    }, 30000);

    return () => clearInterval(timer)
  }, [fetchData]);

  return { data, loading };
};
