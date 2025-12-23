import { motion } from 'framer-motion';
import { socialLinks } from './Icon';
import injLogo from '../assets/injective-inj-logo.svg';
import communityLogo from '../assets/community_logo.png';
import './Footer.css';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="footer__glow" />

      <div className="footer__inner">
        <div className="footer__row">
          {/* 左侧：Logo + 品牌信息 */}
          <div className="footer__brand">
            <div className="footer__logo">
              <img src={injLogo} alt="Injective logo" className="footer__logo-img" />
              <span className="footer__logo-text">INJECTIVE</span>
            </div>
            
            <div className="footer__meta">
              © {currentYear} Injective Labs. 
              <span className="footer__meta-divider">|</span> 
              <span className="footer__meta-highlight">Built by</span>
              <img src={communityLogo} alt="Community logo" className="footer__community-inline" />
            </div>

          </div>

          {/* 右侧：社交媒体链接 */}
          <div className="footer__social">
            {socialLinks.map((social, i) => (
              <motion.a
                key={i}
                href={social.url}
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ y: -3, scale: 1.05 }}
                className="footer__social-link"
                aria-label={social.name}
              >
                <svg viewBox="0 0 24 24" fill="currentColor" className="w-6 h-6 fill-current overflow-visible">
                  <path d={social.icon} fillRule='evenodd' clipRule="evenodd"/>
                </svg>
              </motion.a>
            ))}
          </div>
        </div>

        <div className="footer__bottom">
          <p className="footer__note">
            本网页内容由繁星社基于 Injective 官方文档整理制作，旨在为社区提供代币经济学教育参考。
          </p>
          <div className="footer__links">
            <a href="https://injective.com/privacy-policy" target="_blank" rel="noreferrer">Privacy Policy</a>
            <a href="https://injective.com/terms-of-use" target="_blank" rel="noreferrer">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
