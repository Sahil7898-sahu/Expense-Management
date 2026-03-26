import React from 'react';
import { CategoryTotal } from '../types';
import { PieChart, Pie, Cell, ResponsiveContainer, Legend, Tooltip } from 'recharts';
import { TrendingUp, IndianRupee } from 'lucide-react';

interface ExpenseSummaryProps {
  categoryTotals: CategoryTotal[];
}

const ExpenseSummary: React.FC<ExpenseSummaryProps> = ({ categoryTotals }) => {
  const COLORS = [
    '#10b981', '#3b82f6', '#8b5cf6', '#f59e0b',
    '#ef4444', '#ec4899', '#6366f1', '#6b7280'
  ];

  const totalAmount = categoryTotals.reduce((sum, cat) => sum + cat.total, 0);

  const chartData = categoryTotals.map(cat => ({
    name: cat._id,
    value: cat.total,
    count: cat.count
  }));

  const CustomTooltip = ({ active, payload }: any) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-white p-3 border border-gray-200 rounded-lg shadow-lg">
          <p className="font-medium text-gray-900">{payload[0].name}</p>
          <p className="text-sm text-gray-600">
            Amount: ₹{payload[0].value.toFixed(2)}
          </p>
          <p className="text-sm text-gray-600">
            Transactions: {payload[0].payload.count}
          </p>
        </div>
      );
    }
    return null;
  };

  if (categoryTotals.length === 0) {
    return (
      <div className="bg-white rounded-lg shadow p-6">
        <h2 className="text-lg font-medium text-gray-900 mb-4">Expense Summary</h2>
        <div className="text-center py-8">
          <TrendingUp className="h-12 w-12 text-gray-400 mx-auto mb-4" />
          <p className="text-gray-500">No data to display</p>
          <p className="text-gray-400 text-sm mt-2">Add expenses to see your spending breakdown</p>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-lg shadow p-6">
      <h2 className="text-lg font-medium text-gray-900 mb-4">Expense Summary</h2>
      
      <div className="mb-6">
        <div className="flex items-center justify-between mb-2">
          <span className="text-sm font-medium text-gray-600">Total Spending</span>
          <span className="text-2xl font-bold text-gray-900">₹{totalAmount.toFixed(2)}</span>
        </div>
      </div>

      <div className="h-64 mb-6">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={chartData}
              cx="50%"
              cy="50%"
              labelLine={false}
              label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
              outerRadius={80}
              fill="#8884d8"
              dataKey="value"
            >
              {chartData.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
              ))}
            </Pie>
            <Tooltip content={<CustomTooltip />} />
          </PieChart>
        </ResponsiveContainer>
      </div>

      <div className="space-y-3">
        <h3 className="text-sm font-medium text-gray-700 mb-2">Category Breakdown</h3>
        {categoryTotals.map((category, index) => (
          <div key={category._id} className="flex items-center justify-between">
            <div className="flex items-center">
              <div 
                className="w-3 h-3 rounded-full mr-3"
                style={{ backgroundColor: COLORS[index % COLORS.length] }}
              />
              <span className="text-sm text-gray-700">{category._id}</span>
            </div>
            <div className="text-right">
              <div className="text-sm font-medium text-gray-900">
                ₹{category.total.toFixed(2)}
              </div>
              <div className="text-xs text-gray-500">
                {category.count} transaction{category.count !== 1 ? 's' : ''}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ExpenseSummary;
