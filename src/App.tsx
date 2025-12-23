import Navbar from './components/Navbar';
import Hero from './components/Hero';
import BurnStats from './components/BurnStats';
import IntroduceCard from './components/IntroduceCard';
import DistributionSection from './components/DistributionSection';
import FutureAndValue from './components/FutureAndValue';
import UtilityFeatures from './components/UtilityFeatures';
import Footer from './components/Footer';

function App() {
  return (
    <div className="bg-inj-bg min-h-screen text-inj-text font-sans selection:bg-inj-primary selection:text-black">
      <Navbar />
      
      <main>
        {/* Hero 区域 */}
        <Hero />

        {/* 代币功能/设计卡片 */}
        <IntroduceCard />

        {/* 燃烧机制深度解析 */}
        <BurnStats />

        {/* 代币分配图表 */}
        <div id="tokenomics">
           <DistributionSection />
        </div>

        {/* 升级与未来 */}
        <FutureAndValue />

        {/* 开发者/治理效用 */}
        <UtilityFeatures />

      </main>

      {/* 页脚 */}
      <Footer />
    </div>
  );
}

export default App;
