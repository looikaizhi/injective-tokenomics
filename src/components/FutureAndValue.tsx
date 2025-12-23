import { TrendingDown, ShieldCheck, Users, BarChart3, CheckCircle2 } from 'lucide-react';
import './FutureAndValue.css';

interface ValuePoint {
  title: string;
  desc: string;
  icon?: React.ReactNode;
}

const FutureAndValue = () => {
  const valuePoints: ValuePoint[] = [
    {
      title: "稳定性",
      desc: "通过动态调节代币供应与持续的燃烧机制，Injective 有效降低极端波动，维持生态系统的长期稳定。",
      icon: <ShieldCheck className="fv__icon fg-blue" />
    },
    {
      title: "激励对齐",
      desc: "代币激励机制鼓励长期参与和真实使用，而非短期投机行为。",
      icon: <Users className="fv__icon fg-blue" />
    },
    {
      title: "去中心化治理",
      desc: "INJ 质押者拥有协议治理投票权，推动由社区主导的去中心化决策体系。",
      icon: <BarChart3 className="fv__icon fg-blue" />
    },
    {
      title: "可持续发展",
      desc: "依托高能效的底层架构与可持续演进的代币经济设计，Injective 支撑生态的长期发展与扩展能力。",
      icon: <TrendingDown className="fv__icon fg-blue" />
    }
  ];

  return (
    <section id="utility" className="fv">
      <div className="fv__inner">
        <div className="fv__center">
          <h2 className="fv__center-title">为什么 INJ 的代币经济模型很重要</h2>
          <p className="fv__center-sub">给读者一些 “why it matters” 的背景</p>
        </div>

        <div className="fv__grid">
          {valuePoints.map((point, i) => (
            <div key={i} className="fv__card">
              <div className="fv__card-icon">{point.icon}</div>
              <h4 className="fv__card-title">{point.title}</h4>
              <p className="fv__card-desc">{point.desc}</p>
            </div>
          ))}
        </div>

        <div className="fv__hero">
          <div className="fv__glow"></div>
          <div className="fv__hero-content">
            <div className="fv__pill">Roadmap Upgrade</div>
            <h2 className="fv__title">
              升级与未来 <br/>
              <span className="fv__title-sub">(INJ 3.0 Tokenomics)</span>
            </h2>
            <p className="fv__lead">
              INJ 3.0 是 2024 年社区通过的重要升级，核心目的是加强 <span className="fv__lead-strong">deflation</span> 动力（提高燃烧比率、降低供应 bounds 等）。
            </p>
            <div className="fv__checklist">
              {["大幅提高燃烧比率参数", "优化供应动态 Bounds", "增强全链价值捕获效率"].map((text, i) => (
                <div key={i} className="fv__check-item">
                  <CheckCircle2 size={18} className="fv__check-icon" />
                  {text}
                </div>
              ))}
            </div>
          </div>

          <div className="fv__timeline">
            <h4 className="fv__timeline-title">参数变化对比</h4>
            <div className="fv__timeline-stack">
              <div className="fv__node fv__node--past">
                <div className="fv__node-dot"></div>
                <div className="fv__node-meta">Pre-3.0</div>
                <div className="fv__node-title">标准通缩模型</div>
              </div>
              <div className="fv__node fv__node--now">
                <div className="fv__node-dot fv__node-dot--now"></div>
                <div className="fv__node-meta fv__node-meta--now">Post-3.0 (Now)</div>
                <div className="fv__node-title">极致通缩 & 强化 Bounds</div>
                <div className="fv__node-tags">
                  <span className="fv__tag fv__tag--blue">燃烧 Rate ↑↑</span>
                  <span className="fv__tag fv__tag--indigo">供应 Bounds ↓↓</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FutureAndValue;
