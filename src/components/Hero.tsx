import { motion } from 'framer-motion';
import { ArrowRight, FileText, Flame } from 'lucide-react';
import './Hero.css';

const Hero = () => {
  const overviewStats = [
    { label: "代币名称", value: "INJ" },
    { label: "总供应量", value: "100,000,000" },
    { label: "机制特点", value: "动态供应 + 燃烧" },
    { label: "核心功能", value: "治理 / 质押 / 费用" },
  ];

  return (
    <section className="hero">
      
      {/* --- 内容层 --- */}
      <div className="hero__content">
        
        {/* 主标题 */}
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="hero__title hero__title--gradient"
        >
          INJ 代币经济模型<br />
        </motion.h1>

        {/* 徽章动画 */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="hero__badge"
        >
          <span className="hero__badge-ring">
            <span className="hero__badge-core"></span>
          </span>
          <span>INJ 3.0 Tokenomics Live</span>
        </motion.div>

        {/* 副标题 */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="hero__subtitle"
        >
          Injective 原生代币 INJ 是驱动全链生态安全、治理、价值捕获及动态 deflation 的核心经济资产。
          INJ 不仅仅是治理代币。通过革命性的燃烧拍卖机制，它捕获了整个协议生态的价值，为 Web3 金融构建了终极的通缩模型。
        </motion.p>

        {/* 按钮组 */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.8 }}
          className="hero__actions"
        >
          <a 
            href="#burn"
            className="hero__primary-btn"
          >
            <Flame size={18} className="hero__primary-fire" />
            探索燃烧机制 
            <ArrowRight size={18} className="hero__primary-icon" />
          </a>
          
          <a 
            href="https://injective.com/INJ_Tokenomics_Paper.pdf" 
            target="_blank"
            className="hero__secondary-btn"
          >
            <FileText size={18} />
            阅读白皮书
          </a>
        </motion.div>

        {/* 概览信息块 */}
        <section className="hero__overview">
          <div className="hero__overview-grid">
            {overviewStats.map((item, i) => (
              <div key={i} className="hero__overview-card">
                <div className="hero__overview-label">{item.label}</div>
                <div className="hero__overview-value">{item.value}</div>
              </div>
            ))}
          </div>
        </section>
      </div>
    </section>
  );
};

export default Hero;
