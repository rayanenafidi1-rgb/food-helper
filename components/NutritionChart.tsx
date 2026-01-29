
import React from 'react';
import { PieChart, Pie, Cell, ResponsiveContainer, Legend, Tooltip } from 'recharts';
import { NutritionData } from '../types';

interface Props {
  data: NutritionData;
}

const NutritionChart: React.FC<Props> = ({ data }) => {
  const chartData = [
    { name: 'Protein', value: data.protein, color: '#f87171' },
    { name: 'Carbs', value: data.carbs, color: '#60a5fa' },
    { name: 'Fat', value: data.fat, color: '#fbbf24' },
    { name: 'Fiber', value: data.fiber, color: '#34d399' },
  ].filter(item => item.value > 0);

  return (
    <div className="h-64 w-full">
      <ResponsiveContainer width="100%" height="100%">
        <PieChart>
          <Pie
            data={chartData}
            cx="50%"
            cy="50%"
            innerRadius={60}
            outerRadius={80}
            paddingAngle={5}
            dataKey="value"
          >
            {chartData.map((entry, index) => (
              <Cell key={`cell-${index}`} fill={entry.color} />
            ))}
          </Pie>
          <Tooltip 
             contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.1)' }}
          />
          <Legend verticalAlign="bottom" height={36}/>
        </PieChart>
      </ResponsiveContainer>
    </div>
  );
};

export default NutritionChart;
