import { ArrowRight, RefreshCcw, Flame } from 'lucide-react';
import './IntroduceCard.css';

const IntroduceCard = () => {
  const coreFeatures = [
    { title: '支付或交易 Exchange', desc: '作为链上交易费用的支付媒介' },
    { title: '安全和质押 Security & Staking', desc: '质押 INJ 保障网络安全并获得奖励' },
    { title: '治理 Governance', desc: '持有者参与链上治理投票' },
    { title: '经济层 Deflation', desc: '利用燃烧机制调整供应并与生态挂钩' },
  ];

  return (
    <section className="introduce">
      <div className="introduce__grid">
        {/* 左卡片：核心功能 */}
        <div className="introduce__card introduce__card--blue">
          <h3 className="introduce__title">
            <div className="introduce__badge introduce__badge--blue">01</div>
            核心功能与定义
          </h3>
          <div className="introduce__list">
            {coreFeatures.map((item, i) => (
              <div key={i} className="introduce__list-item">
                <div className="introduce__bullet introduce__bullet--blue" />
                <div>
                  <div className="introduce__item-title">{item.title}</div>
                  <div className="introduce__item-desc">{item.desc}</div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* 右卡片：代币经济设计核心逻辑 */}
        <div className="introduce__card introduce__card--deep">
          <h3 className="introduce__title">
            <div className="introduce__badge introduce__badge--blue">02</div>
            代币经济设计核心逻辑
          </h3>

          {/* 3.1 动态供应机制 (Dynamic Supply) */}
          <div className="introduce__block">
            <div className="introduce__block-heading">
              <RefreshCcw size={18} className="introduce__icon-spin" />
              <h4 className="introduce__block-title">动态供应反馈回路</h4>
            </div>
            
            <div className="introduce__supply-card">
              <div className="introduce__supply-grid">
                <div className="introduce__supply-item">
                  <div className="introduce__supply-meta">实际质押比率</div>
                  <div className="introduce__supply-value">Staked INJ / Total Supply</div>
                </div>
                <div className="introduce__supply-item">
                  <div className="introduce__supply-meta">目标质押比率</div>
                  <div className="introduce__supply-value introduce__supply-value--indigo">Goal Bonded % (理想值) = 0.6</div>
                </div>
              </div>

              <div className="introduce__supply-rows">
                <div className="introduce__supply-row introduce__supply-row--amber">
                  <div className="introduce__row-label">实际 &lt; 目标</div>
                  <div className="introduce__row-action introduce__row-action--amber">
                    <ArrowRight size={14} /> 提高通胀速率
                  </div>
                  <div className="introduce__row-note">激励质押，增强安全 </div>
                </div>
                <div className="introduce__supply-row introduce__supply-row--green">
                  <div className="introduce__row-label">实际 &gt; 目标</div>
                  <div className="introduce__row-action introduce__row-action--green">
                    <ArrowRight size={14} /> 降低通胀速率
                  </div>
                  <div className="introduce__row-note">避免稀释，保护持有者</div>
                </div>
              </div>
            </div>
          </div>

          {/* 3.2 燃烧系统 (Burn Auction) */}
          <div className="introduce__block introduce__block--burn">
            <div className="introduce__block-heading">
              <Flame size={18} className="introduce__icon-burn" />
              <h4 className="introduce__block-title">全自动燃烧拍卖系统</h4>
            </div>
            <p className="introduce__burn-desc">
              协议从交易手续费及生态收入中收集资产，通过
              <span className="introduce__burn-strong"> 每周期竞拍系统 </span>
              买回并永久销毁 INJ。
            </p>
            
            <div className="introduce__burn-flow">
              <div className="introduce__burn-node">
                <div className="introduce__burn-meta introduce__burn-meta--muted">生态活跃</div>
                <div className="introduce__burn-value">收入 ↑</div>
              </div>
              <ArrowRight className="introduce__burn-arrow introduce__burn-arrow--dark" size={16} />
              <div className="introduce__burn-node introduce__burn-node--orange">
                <div className="introduce__burn-meta">竞拍强度</div>
                <div className="introduce__burn-value introduce__burn-value--orange">燃烧 ↑</div>
              </div>
              <ArrowRight className="introduce__burn-arrow introduce__burn-arrow--dark" size={16} />
              <div className="introduce__burn-node introduce__burn-node--blue">
                <div className="introduce__burn-meta">代币总量</div>
                <div className="introduce__burn-value introduce__burn-value--blue">通缩 ↑</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default IntroduceCard;
