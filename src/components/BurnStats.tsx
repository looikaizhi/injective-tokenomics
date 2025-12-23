import { Flame, TrendingUp, HelpCircle } from 'lucide-react';
import { motion } from 'framer-motion';
import CountUp from 'react-countup';
import { useBurnData } from '../hooks/useBurnData';
import './BurnStats.css';

const BurnStats = () => {
  const { data, loading } = useBurnData();

  return (
    <section id="burn" className="burn-section">
      <div className="burn-section__inner">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <div className="burn-section__header">
            <h2 className="burn-section__title">
              价值捕获引擎：
              <span className="burn-section__title-highlight">燃烧拍卖</span>
            </h2>
            <p className="burn-section__subtitle">
              INJ 的代币模型不仅仅是治理，更是整个协议价值的捕获器。每一笔在 Injective 上的交易，都在为 INJ 代币赋能。
            </p>
          </div>

          <div className="burn-grid">
            {/* 卡片 1: 总燃烧量 */}
            <div className="burn-card burn-card--orange">
              <div className="burn-card__glow"></div>
              <div className="burn-card__header">
                <Flame size={20} />
                <span>总 INJ 燃烧量</span>
              </div>
              <div className="burn-card__value">
                {loading ? "Loading..." : 
                  <CountUp end={data.totalBurned} start={undefined} 
                    preserveValue={true} separator="," duration={2.5} />}
              </div>
              <div className="burn-card__note">价值随市场波动持续增长</div>
            </div>

            {/* 卡片 2: 本周拍卖 */}
            <div className="burn-card burn-card--primary">
              <div className="burn-card__glow"></div>
              <div className="burn-card__header">
                <TrendingUp size={20} />
                <span>本期拍卖数量</span>
              </div>
              <div className="burn-card__value">
                {loading ? "..." : (
                  <>
                    <CountUp start={undefined} preserveValue={true}
                     end={data.currentAuctionAmount} separator="," duration={2} /> INJ
                  </>
                )}
              </div>
              <div className="burn-card__note">第 {data.week} 周燃烧拍卖正在进行中</div>
            </div>

            {/* 卡片 3: 静态信息 */}
            <div className="burn-card burn-card--info">
              <div className="burn-card__glow"></div>
              <div className="burn-card__header burn-card__header--info">
                <HelpCircle size={20} />
                <span>为什么燃烧？</span>
              </div>
              <div className="burn-card__note burn-card__note--info">
                Injective 每周将 60% 的交易费用进行回购并销毁，使 INJ 成为真正的通缩资产。
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default BurnStats;
