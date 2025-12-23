import TokenChart from './TokenChart';
import { Clock, Calendar } from 'lucide-react';
import './DistributionSection.css';

const DistributionSection = () => {
  const vestingData = [
    { type: '种子轮', detail: '', status: 'Completed' },
    { type: '私募轮', detail: '', status: 'Completed' },
    { type: '团队与顾问', detail: '', status: 'Completed' },
    { type: '生态发展', detail: 'Community decided governance unlock', status: 'Ongoing' },
  ];

  return (
    <section id="distribution" className="distribution">
      <div className="distribution__inner">
        <div className="distribution__header">
          <h2 className="distribution__title">发行与分配</h2>
        </div>

        <div className="distribution__grid">
          <div className="distribution__chart-card">
             <h4 className="distribution__chart-title">初始份额占比</h4>
             <TokenChart />
          </div>

          <div className="distribution__list-card">
            <div className="distribution__vesting">
              <h3 className="distribution__vesting-title">
                <Clock className="text-blue-600" size={20} />
                Vesting 解锁计划
              </h3>
              <div className="distribution__vesting-list">
                {vestingData.map((item, i) => (
                  <div key={i} className="distribution__vesting-row">
                    <div>
                      <div className="distribution__vesting-type">{item.type}</div>
                      <div className="distribution__vesting-detail">{item.detail}</div>
                    </div>
                    <div className={`distribution__badge ${item.status === 'Completed' ? 'distribution__badge--done' : 'distribution__badge--ongoing'}`}>
                      {item.status}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="distribution__milestone">
               <Calendar className="distribution__milestone-icon" />
               <div className="distribution__milestone-body">
                 <div className="distribution__milestone-eyebrow">Next Milestone</div>
                 <div className="distribution__milestone-title">Final Team Unlock</div>
                 <div className="distribution__milestone-text">
                   随着 2024 年核心团队锁定份额的完全释放，INJ 将进入完全由社区和通缩机制驱动的“全流通”阶段。
                 </div>
               </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default DistributionSection;
