import { PieChart, Pie, Cell, ResponsiveContainer } from 'recharts';

const data = [
  { name: '生态发展', value: 36.33, color: '#E5E7EB' }, // 浅灰
  { name: '团队', value: 20.0, color: '#FCD34D' },                   // 黄色 (类图示)
  { name: '私募轮', value: 16.67, color: '#FBBF24' },          // 深黄
  { name: '社区发展', value: 10.0, color: '#D1D5DB' },       // 中灰
  { name: '币安Launchpad', value: 9.0, color: '#9CA3AF' },          // 深灰
  { name: '种子轮', value: 6.0, color: '#4B5563' },               // 极深灰
  { name: '顾问', value: 2.0, color: '#1F2937' },                // 黑色
];

// 自定义外部渲染标签，还原截图中的指引线效果
const renderCustomizedLabel = ( cx: number, cy: number, midAngle: number, outerRadius: number, value: number, name: string) => {
  const RADIAN = Math.PI / 180;
  const sin = Math.sin(-RADIAN * midAngle);
  const cos = Math.cos(-RADIAN * midAngle);
  const sx = cx + (outerRadius + 10) * cos;
  const sy = cy + (outerRadius + 10) * sin;
  const mx = cx + (outerRadius + 30) * cos;
  const my = cy + (outerRadius + 30) * sin;
  const ex = mx + (cos >= 0 ? 1 : -1) * 22;
  const ey = my;
  const textAnchor = cos >= 0 ? 'start' : 'end';

  return (
    <g>
      {/* 指引线 */}
      <path d={`M${sx},${sy}L${mx},${my}L${ex},${ey}`} stroke="#9CA3AF" fill="none" strokeWidth={1} />
      {/* 类别名称 */}
      <text x={ex + (cos >= 0 ? 1 : -1) * 12} y={ey} textAnchor={textAnchor} fill="#374151" fontSize="12" fontWeight="600">
        {name}
      </text>
      {/* 百分比数字 */}
      <text x={ex + (cos >= 0 ? 1 : -1) * 12} y={ey + 16} textAnchor={textAnchor} fill="#9CA3AF" fontSize="11">
        {value}%
      </text>
    </g>
  );
};

const TokenChart = () => (
  <div className="w-full h-[450px]">
    <ResponsiveContainer width="100%" height="100%">
      <PieChart>
        <Pie
          data={data}
          cx="50%"
          cy="50%"
          innerRadius={0} // 截图是实心饼图
          outerRadius={100}
          dataKey="value"
          label={(props) =>
            renderCustomizedLabel(
              props.cx,
              props.cy,
              props.midAngle ?? 0,
              props.outerRadius,
              props.value,
              props.name ?? ""
            )
          }
          labelLine={false} // 使用自定义 label 替代默认线
          stroke="none"      // 去除扇区描边，更高级
        >
          {data.map((entry, index) => (
            <Cell key={`cell-${index}`} fill={entry.color} />
          ))}
        </Pie>
      </PieChart>
    </ResponsiveContainer>
  </div>
);

export default TokenChart;
