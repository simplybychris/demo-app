import { StatCards } from '../components/dashboard/StatCards';
import { MonthlyBarChart } from '../components/charts/MonthlyBarChart';
import { BudgetRing } from '../components/charts/BudgetRing';
import { CategoryCarousel } from '../components/dashboard/CategoryCarousel';
import { Sidebar } from '../components/layout/Sidebar';
import { useStats } from '../hooks/useStats';
import { useBudget } from '../hooks/useBudget';
import { useCategories } from '../hooks/useCategories';

export function DashboardView() {
  const stats = useStats();
  const budget = useBudget(stats.month);
  const { categories } = useCategories();

  return (
    <div className="flex gap-6 p-8 max-w-[1400px] mx-auto">
      {/* Main content */}
      <div className="flex-1 min-w-0 space-y-6">
        <StatCards today={stats.today} week={stats.week} month={stats.month} />
        <div className="grid grid-cols-5 gap-4">
          <div className="col-span-3">
            <MonthlyBarChart data={stats.monthlyHistory} />
          </div>
          <div className="col-span-2">
            <BudgetRing
              spent={budget.spent}
              limit={budget.limit}
              isWarning={budget.isWarning}
            />
          </div>
        </div>
        <CategoryCarousel categories={categories} spending={stats.categorySpending} />
      </div>

      {/* Sidebar */}
      <div className="w-[320px] shrink-0">
        <Sidebar
          recentReceipts={stats.recentReceipts}
          categories={categories}
          daysWithReceipts={stats.daysWithReceipts}
        />
      </div>
    </div>
  );
}
