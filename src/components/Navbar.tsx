import { useState, useEffect } from 'react';
import { Menu, X, ChevronRight } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import injLogo from '../assets/injective-inj-logo.svg';
import './Navbar.css';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  // 监听滚动以改变导航栏背景透明度
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: '概览', href: '#' },
    { name: '燃烧机制', href: '#burn' },
    { name: '代币模型', href: '#tokenomics' },
    { name: '效用', href: '#utility' },
  ];

  return (
    <nav className={`navbar ${scrolled ? 'navbar--scrolled' : 'navbar--top'}`}>
      <div className="navbar__inner">
        {/* Logo 区域 */}
        <div className="navbar__logo">
          <img src={injLogo} alt="Injective logo" className="navbar__logo-icon" />
          <span className="navbar__logo-text">INJECTIVE</span>
        </div>

        {/* 桌面端菜单 */}
        <div className="navbar__links">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="navbar__link"
            >
              {link.name}
              <span className="navbar__link-underline"></span>
            </a>
          ))}
        </div>

        {/* 桌面端 CTA 按钮 */}
        <div className="navbar__cta">
          <a
            href="https://helixapp.com/spot/inj-usdt"
            target="_blank"
            rel="noreferrer"
            className="navbar__cta-button"
          >
            Get INJ <ChevronRight size={14} />
          </a>
        </div>

        {/* 移动端汉堡菜单按钮 */}
        <button 
          className="navbar__menu-toggle"
          onClick={() => setIsOpen(!isOpen)}
          aria-label="Toggle navigation"
        >
          {isOpen ? <X /> : <Menu />}
        </button>
      </div>

      {/* 移动端菜单展开层 */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="navbar__mobile-panel"
          >
            <div className="navbar__mobile-body">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={() => setIsOpen(false)}
                className="navbar__mobile-link"
              >
                {link.name}
              </a>
            ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

export default Navbar;
