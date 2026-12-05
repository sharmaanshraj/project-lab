import React, { useMemo, useState } from 'react';
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
} from 'recharts';
import { TableBill } from '../types';

interface RevenueChartSectionProps {
  bills: TableBill[];
  onOpenBills: () => void;
}

interface DailyTrendItem {
  date: string;
  displayDate: string;
  dayOfWeek: string;
  revenue: number;
  checksCount: number;
  averageCheck: number;
  isToday: boolean;
}

export const RevenueChartSection: React.FC<RevenueChartSectionProps> = ({
  bills,
  onOpenBills,
}) => {
  const [selectedRange, setSelectedRange] = useState<'7d' | 'all'>('7d');

  // Compute daily revenue trends strictly from settled bills
  const chartData = useMemo(() => {
    const settledBills = bills.filter((b) => b.status === 'Settled');

    // Aggregate by date
    const dateMap: { [dateStr: string]: { total: number; count: number } } = {};

    settledBills.forEach((b) => {
      const dateKey = b.date;
      if (!dateMap[dateKey]) {
        dateMap[dateKey] = { total: 0, count: 0 };
      }
      dateMap[dateKey].total += b.total;
      dateMap[dateKey].count += 1;
    });

    // Ensure past 7 days exist even if 0 revenue
    const today = new Date('2026-11-12T12:00:00Z');
    const daysToShow = selectedRange === '7d' ? 7 : 10;
    const result: DailyTrendItem[] = [];

    for (let i = daysToShow - 1; i >= 0; i--) {
      const d = new Date(today);
      d.setDate(d.getDate() - i);
      const isoDate = d.toISOString().split('T')[0];
      const entry = dateMap[isoDate] || { total: 0, count: 0 };

      const monthName = d.toLocaleDateString('en-US', { month: 'short' });
      const dayNum = String(d.getDate()).padStart(2, '0');
      const dayOfWeek = d.toLocaleDateString('en-US', { weekday: 'short' });
      const isToday = isoDate === '2026-11-12';

      result.push({
        date: isoDate,
        displayDate: isToday ? `${monthName} ${dayNum} (Today)` : `${monthName} ${dayNum}`,
        dayOfWeek,
        revenue: Math.round(entry.total),
        checksCount: entry.count,
        averageCheck: entry.count > 0 ? Math.round(entry.total / entry.count) : 0,
        isToday,
      });
    }

    return result;
  }, [bills, selectedRange]);

  // Aggregate stats
  const totalSettledRevenue = useMemo(() => {
    return chartData.reduce((acc, curr) => acc + curr.revenue, 0);
  }, [chartData]);

  const totalSettledChecks = useMemo(() => {
    return chartData.reduce((acc, curr) => acc + curr.checksCount, 0);
  }, [chartData]);

  const averageCheckValue = useMemo(() => {
    return totalSettledChecks > 0 ? Math.round(totalSettledRevenue / totalSettledChecks) : 0;
  }, [totalSettledRevenue, totalSettledChecks]);

  const peakDay = useMemo(() => {
    if (chartData.length === 0) return null;
    return [...chartData].sort((a, b) => b.revenue - a.revenue)[0];
  }, [chartData]);

  // Custom minimal tooltip adhering to strict 3-color palette
  const CustomTooltip = ({ active, payload }: any) => {
    if (active && payload && payload.length) {
      const data: DailyTrendItem = payload[0].payload;
      return (
        <div className="bg-[#10121B] border border-[#555555] p-3 font-serif text-[#FFFFFF] shadow-none">
          <div className="text-[10px] uppercase tracking-[0.2em] opacity-60 border-b border-[#555555] pb-1 mb-2">
            {data.dayOfWeek} · {data.displayDate}
          </div>
          <div className="space-y-1 text-xs">
            <div className="flex items-center justify-between gap-4">
              <span className="opacity-70">Settled Revenue:</span>
              <span className="font-mono tabular-nums text-sm font-medium">
                ${data.revenue.toLocaleString()}
              </span>
            </div>
            <div className="flex items-center justify-between gap-4">
              <span className="opacity-70">Settled Checks:</span>
              <span className="font-mono tabular-nums">
                {data.checksCount} {data.checksCount === 1 ? 'Check' : 'Checks'}
              </span>
            </div>
            {data.checksCount > 0 && (
              <div className="flex items-center justify-between gap-4 pt-1 border-t border-[#555555]/50">
                <span className="opacity-70">Avg Check:</span>
                <span className="font-mono tabular-nums">
                  ${data.averageCheck.toLocaleString()}
                </span>
              </div>
            )}
          </div>
        </div>
      );
    }
    return null;
  };

  return (
    <section id="revenue-trends" className="w-full bg-[#10121B] border-b border-[#555555]">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="p-6 sm:p-10 border-b border-[#555555] flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div>
            <div className="text-[10px] uppercase tracking-[0.3em] text-[#FFFFFF] opacity-60 font-serif mb-2">
              Financial Intelligence / Sommelier & Dining Receipts
            </div>
            <h2 className="font-serif text-3xl sm:text-4xl text-[#FFFFFF] font-light tracking-tight">
              Daily Revenue Trends
            </h2>
            <p className="text-xs sm:text-sm text-[#FFFFFF] opacity-75 font-serif mt-1 max-w-xl">
              Performance breakdown derived exclusively from settled dining checks and cellar allocations across service cycles.
            </p>
          </div>

          {/* Controls: Range selector & View Bills */}
          <div className="flex flex-wrap items-center gap-3">
            <div className="flex items-center border border-[#555555]">
              <button
                onClick={() => setSelectedRange('7d')}
                className={`px-3 py-1.5 text-xs uppercase tracking-[0.15em] font-serif transition-colors cursor-pointer ${
                  selectedRange === '7d'
                    ? 'bg-[#FFFFFF] text-[#10121B]'
                    : 'bg-transparent text-[#FFFFFF] hover:opacity-100 opacity-70'
                }`}
              >
                Past 7 Days
              </button>
              <button
                onClick={() => setSelectedRange('all')}
                className={`px-3 py-1.5 text-xs uppercase tracking-[0.15em] font-serif transition-colors cursor-pointer border-l border-[#555555] ${
                  selectedRange === 'all'
                    ? 'bg-[#FFFFFF] text-[#10121B]'
                    : 'bg-transparent text-[#FFFFFF] hover:opacity-100 opacity-70'
                }`}
              >
                Past 10 Days
              </button>
            </div>

            <button
              onClick={onOpenBills}
              className="border border-[#FFFFFF] bg-transparent text-[#FFFFFF] hover:bg-[#FFFFFF] hover:text-[#10121B] px-4 py-2 text-xs uppercase tracking-[0.2em] font-serif transition-colors cursor-pointer"
            >
              Open Checks Ledger
            </button>
          </div>
        </div>

        {/* 2-Part Grid: Key Figures Strip + Recharts Bar Chart */}
        <div className="grid grid-cols-1 lg:grid-cols-12 divide-y lg:divide-y-0 lg:divide-x divide-[#555555]">
          {/* Key Figures Column */}
          <div className="lg:col-span-4 p-6 sm:p-8 flex flex-col justify-between divide-y divide-[#555555]">
            {/* Total Period Revenue */}
            <div className="pb-6">
              <span className="text-[10px] uppercase tracking-[0.25em] text-[#FFFFFF] opacity-50 font-serif block mb-1">
                Settled Service Revenue
              </span>
              <div className="font-serif text-3xl sm:text-4xl text-[#FFFFFF] tabular-nums font-light">
                ${totalSettledRevenue.toLocaleString()}
              </div>
              <span className="text-xs text-[#FFFFFF] opacity-60 font-serif mt-1 block">
                Total receipts settled across {chartData.length} service evenings
              </span>
            </div>

            {/* Average Check & Total Checks */}
            <div className="py-6 grid grid-cols-2 gap-4">
              <div>
                <span className="text-[10px] uppercase tracking-[0.2em] text-[#FFFFFF] opacity-50 font-serif block mb-1">
                  Average Check
                </span>
                <div className="font-serif text-2xl text-[#FFFFFF] tabular-nums">
                  ${averageCheckValue.toLocaleString()}
                </div>
                <span className="text-[10px] text-[#FFFFFF] opacity-50 font-serif">
                  Per settled party
                </span>
              </div>

              <div className="border-l border-[#555555] pl-4">
                <span className="text-[10px] uppercase tracking-[0.2em] text-[#FFFFFF] opacity-50 font-serif block mb-1">
                  Settled Checks
                </span>
                <div className="font-serif text-2xl text-[#FFFFFF] tabular-nums">
                  {totalSettledChecks}
                </div>
                <span className="text-[10px] text-[#FFFFFF] opacity-50 font-serif">
                  Dining parties
                </span>
              </div>
            </div>

            {/* Peak Revenue Evening */}
            <div className="pt-6">
              <span className="text-[10px] uppercase tracking-[0.2em] text-[#FFFFFF] opacity-50 font-serif block mb-1">
                Peak Service Evening
              </span>
              <div className="flex items-baseline justify-between">
                <div className="font-serif text-xl text-[#FFFFFF]">
                  {peakDay ? peakDay.displayDate : '—'}
                </div>
                <div className="font-mono text-base text-[#FFFFFF] tabular-nums">
                  ${peakDay ? peakDay.revenue.toLocaleString() : '0'}
                </div>
              </div>
              <p className="text-[11px] text-[#FFFFFF] opacity-50 font-serif mt-1">
                Settling open checks in the Orders & Bills module updates today&apos;s bar in real time.
              </p>
            </div>
          </div>

          {/* Recharts Bar Chart Column */}
          <div className="lg:col-span-8 p-6 sm:p-8 flex flex-col justify-between">
            <div className="flex items-center justify-between mb-6">
              <span className="text-[10px] uppercase tracking-[0.25em] text-[#FFFFFF] opacity-60 font-serif">
                Revenue by Date ($ USD)
              </span>
              <span className="text-[10px] uppercase tracking-[0.2em] text-[#FFFFFF] opacity-40 font-serif">
                Bar Fill: Solid White [#FFFFFF]
              </span>
            </div>

            {/* Chart Canvas */}
            <div className="w-full h-[320px]">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart
                  data={chartData}
                  margin={{ top: 15, right: 15, left: -10, bottom: 25 }}
                >
                  <CartesianGrid
                    stroke="#555555"
                    strokeDasharray="3 3"
                    vertical={false}
                    opacity={0.6}
                  />
                  <XAxis
                    dataKey="displayDate"
                    stroke="#555555"
                    tick={{ fill: '#FFFFFF', fontSize: 11, fontFamily: 'Cormorant Garamond, serif' }}
                    tickLine={{ stroke: '#555555' }}
                    interval={0}
                    angle={-20}
                    textAnchor="end"
                  />
                  <YAxis
                    stroke="#555555"
                    tick={{ fill: '#FFFFFF', fontSize: 11, fontFamily: 'Cormorant Garamond, serif' }}
                    tickLine={{ stroke: '#555555' }}
                    tickFormatter={(val) => `$${val >= 1000 ? `${(val / 1000).toFixed(1)}k` : val}`}
                  />
                  <Tooltip
                    content={<CustomTooltip />}
                    cursor={{ fill: '#555555', opacity: 0.15 }}
                  />
                  <Bar
                    dataKey="revenue"
                    fill="#FFFFFF"
                    radius={[0, 0, 0, 0]}
                    maxBarSize={48}
                  />
                </BarChart>
              </ResponsiveContainer>
            </div>

            {/* Bottom Caption Legend */}
            <div className="pt-4 border-t border-[#555555] flex flex-col sm:flex-row items-start sm:items-center justify-between text-[11px] text-[#FFFFFF] opacity-60 font-serif gap-2">
              <div>
                Each bar represents gross settled revenue (courses + cellar + 10% tax).
              </div>
              <div className="tabular-nums font-mono">
                Real-Time Floor Sync: Active
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
