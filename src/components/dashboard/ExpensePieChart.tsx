"use client";

import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { mockExpenseBreakdown } from "@/lib/mock-data";
import { formatCurrency } from "@/lib/utils";

// ----------------------------------------------------------
// Custom tooltip
// ----------------------------------------------------------

interface CustomTooltipProps {
  active?: boolean;
  payload?: Array<{
    payload: {
      categoryName: string;
      amount: number;
      percentage: number;
    };
  }>;
}

function CustomTooltip({ active, payload }: CustomTooltipProps) {
  if (!active || !payload || !payload.length) return null;
  const item = payload[0].payload;
  return (
    <div className="bg-slate-800 border border-slate-700 rounded-xl p-3 shadow-xl text-sm">
      <p className="font-semibold text-slate-100 mb-1">{item.categoryName}</p>
      <p className="text-slate-300 tabular-nums">
        {formatCurrency(item.amount)}
      </p>
      <p className="text-slate-400 text-xs">{item.percentage.toFixed(1)}% do total</p>
    </div>
  );
}

// ----------------------------------------------------------
// ExpensePieChart
// ----------------------------------------------------------

export default function ExpensePieChart() {
  const data = mockExpenseBreakdown;
  const total = data.reduce((sum, d) => sum + d.amount, 0);

  return (
    <Card variant="glass" className="h-full">
      <CardHeader>
        <div className="flex items-center justify-between">
          <CardTitle>Despesas por categoria</CardTitle>
          <span className="text-xs text-slate-400 bg-slate-800/60 px-2 py-1 rounded-lg">
            Mai 2025
          </span>
        </div>
      </CardHeader>
      <CardContent className="pt-4">
        <div className="flex flex-col sm:flex-row items-center gap-4">
          {/* Donut chart */}
          <div className="w-full sm:w-[180px] h-[180px] flex-shrink-0">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={data}
                  cx="50%"
                  cy="50%"
                  innerRadius={58}
                  outerRadius={82}
                  paddingAngle={2}
                  dataKey="amount"
                  stroke="none"
                >
                  {data.map((entry, index) => (
                    <Cell
                      key={`cell-${index}`}
                      fill={entry.color}
                      opacity={0.9}
                    />
                  ))}
                </Pie>
                <Tooltip content={<CustomTooltip />} />
                {/* Center label */}
                <text
                  x="50%"
                  y="50%"
                  textAnchor="middle"
                  dominantBaseline="central"
                >
                  <tspan
                    x="50%"
                    dy="-0.5em"
                    fill="#94a3b8"
                    fontSize="10"
                    fontWeight="500"
                  >
                    Total
                  </tspan>
                  <tspan
                    x="50%"
                    dy="1.5em"
                    fill="#f1f5f9"
                    fontSize="12"
                    fontWeight="700"
                  >
                    {formatCurrency(total)}
                  </tspan>
                </text>
              </PieChart>
            </ResponsiveContainer>
          </div>

          {/* Legend */}
          <div className="flex-1 w-full grid grid-cols-1 gap-1.5">
            {data.map((item) => (
              <div
                key={item.categoryId}
                className="flex items-center justify-between gap-2 group"
              >
                <div className="flex items-center gap-2 min-w-0">
                  <span
                    className="h-2.5 w-2.5 rounded-full flex-shrink-0"
                    style={{ backgroundColor: item.color }}
                  />
                  <span className="text-xs text-slate-400 group-hover:text-slate-200 transition-colors truncate">
                    {item.categoryName}
                  </span>
                </div>
                <div className="flex items-center gap-2 flex-shrink-0">
                  <span className="text-xs text-slate-300 tabular-nums font-medium">
                    {formatCurrency(item.amount)}
                  </span>
                  <span className="text-xs text-slate-500 tabular-nums w-10 text-right">
                    {item.percentage.toFixed(0)}%
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
