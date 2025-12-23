import { motion } from 'framer-motion';
import { Zap, Shield, Layers, ArrowRight } from 'lucide-react';
import './UtilityFeatures.css';

const features = [
  {
    icon: <Zap size={24} className="fg-blue" />,
    title: "极速交易",
    desc: "基于 Cosmos 的极速出块时间，毫秒级确认体验。",
    gradient: "from-cyan-500/20 to-blue-500/20"
  },
  {
    icon: <Shield size={24} className="fg-blue" />,
    title: "PoS 安全",
    desc: "通过质押 INJ 保护网络并赚取实时收益奖励。",
    gradient: "from-indigo-500/20 to-purple-500/20"
  },
  {
    icon: <Layers size={24} className="fg-blue" />,
    title: "互操作性",
    desc: "无缝连接以太坊和 Cosmos IBC 生态，实现资产自由跨链。",
    gradient: "from-fuchsia-500/20 to-pink-500/20"
  }
];

const UtilityFeatures = () => {
  return (
    <section className="util">
      <div className="util__glow" />

      <div className="util__inner">
        <div className="util__header">
          <h2 className="util__title">不仅仅是通缩，更是效用</h2>
          <div className="util__divider" />
        </div>

        <div className="util__grid">
          {features.map((item, i) => (
            <motion.div
              key={i}
              whileHover={{ y: -10, scale: 1.02 }}
              className="util__card-wrap"
            >
              <div className="util__card-border" />
              <div className="util__card">
                <div className={`util__icon ${item.gradient.replace('from-', 'bg-gradient-to-br from-')}`}>
                  {item.icon}
                </div>
                <h3 className="util__card-title">{item.title}</h3>
                <p className="util__card-desc">{item.desc}</p>
                <div className={`util__bar ${item.gradient.replace('from-', 'bg-gradient-to-r from-')}`} />
              </div>
            </motion.div>
          ))}
        </div>

        <div className="util__cta">
          <motion.button
            animate={{ boxShadow: ["0 0 0px rgba(255,255,255,0)", "0 0 20px rgba(255,255,255,0.2)", "0 0 0px rgba(255,255,255,0)"] }}
            transition={{ repeat: Infinity, duration: 2 }}
            className="util__cta-btn"
            onClick={() => window.open('https://injhub.com/', '_blank', 'noopener,noreferrer')}
          >
            进入 Injective Hub 参与质押
            <ArrowRight size={18} className="util__cta-icon" />
          </motion.button>
        </div>
      </div>
    </section>
  );
};

export default UtilityFeatures;
