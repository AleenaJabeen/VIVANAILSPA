import { PieChart, Pie, Cell, Legend } from 'recharts';

const data = [
  { name: 'Comes', value: 80 },
  { name: 'Expenses', value: 50 },
];

const COLORS = ['#B6163A', '#F99A43'];

export default function FinancialChart() {
  // Custom legend: black icons + black text
  const renderLegend = () => (
    <ul style={{ listStyle: 'none', margin: 0, padding: 10 }}>
      {data.map((item,index) => (
        <li
          key={item.name}
          style={{ display: 'flex', alignItems: 'center', marginBottom: 6 }}
        >
          <span
            style={{
              display: 'flex',
              gap:4,
              justifyContent: 'center',
              width: "14px",
              height: "14px",
              borderRadius: '50%',
              backgroundColor: COLORS[index], // Black circle
              marginRight: 8,
              paddingTop: 4
            }}
          />
          <span
            style={{
              fontSize: '12px',
              fontWeight: 400,
              fontFamily: 'Inter, sans-serif',
              color: '#000000', // Black text
            }}
          >
            {item.name}
          </span>
        </li>
      ))}
    </ul>
  );

  return (
    <div className="max-w-[324px] flex flex-col items-center">
      <h2 className="text-base font-[Inter] text-center font-semibold text-[#505050] mb-4">
        Comes & Expenses
      </h2>
      <PieChart width={290} height={230}>
        <Pie
          data={data}
          cx={95}
          cy={110}
          innerRadius={55}
          outerRadius={90}
          dataKey="value"
          startAngle={15}  // Ensures no gap
          endAngle={-360}  // Ensures no gap
          isAnimationActive={false}
        >
          {data.map((entry, index) => (
            <Cell key={`cell-${index}`} fill={COLORS[index]} />
          ))}
        </Pie>
        <Legend
          layout="vertical"
          verticalAlign="middle"
          align="right"
          content={renderLegend}
        />
      </PieChart>
    </div>
  );
}
