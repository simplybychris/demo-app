import { useState, useMemo } from 'react';
import { addMonths, subMonths, startOfMonth, endOfMonth, format, isSameDay } from 'date-fns';
import { pl } from 'date-fns/locale';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { Card } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { CalendarGrid } from '../components/calendar/CalendarGrid';
import { DaySidebar } from '../components/calendar/DaySidebar';
import { useReceipts } from '../hooks/useReceipts';
import { useCategories } from '../hooks/useCategories';

export function CalendarView() {
  const [currentMonth, setCurrentMonth] = useState(new Date());
  const [selectedDate, setSelectedDate] = useState<Date | null>(null);
  const { categories } = useCategories();

  const monthStart = format(startOfMonth(currentMonth), 'yyyy-MM-dd');
  const monthEnd = format(endOfMonth(currentMonth), 'yyyy-MM-dd');

  const { receipts } = useReceipts({ dateFrom: monthStart, dateTo: monthEnd });

  const selectedReceipts = useMemo(() => {
    if (!selectedDate) return [];
    const dateStr = format(selectedDate, 'yyyy-MM-dd');
    return receipts.filter((r) => r.date === dateStr);
  }, [selectedDate, receipts]);

  function handleSelectDate(date: Date) {
    if (selectedDate && isSameDay(date, selectedDate)) {
      setSelectedDate(null);
    } else {
      setSelectedDate(date);
    }
  }

  const monthLabel = format(currentMonth, 'LLLL yyyy', { locale: pl });

  return (
    <div className="p-8 max-w-[1200px] mx-auto">
      <div className="flex gap-6">
        {/* Calendar */}
        <div className="flex-1">
          <Card>
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg font-bold text-text dark:text-white capitalize">
                {monthLabel}
              </h2>
              <div className="flex items-center gap-1">
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => {
                    setCurrentMonth(subMonths(currentMonth, 1));
                    setSelectedDate(null);
                  }}
                >
                  <ChevronLeft className="w-4 h-4" />
                </Button>
                <Button
                  variant="secondary"
                  size="sm"
                  onClick={() => {
                    setCurrentMonth(new Date());
                    setSelectedDate(null);
                  }}
                >
                  Dziś
                </Button>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => {
                    setCurrentMonth(addMonths(currentMonth, 1));
                    setSelectedDate(null);
                  }}
                >
                  <ChevronRight className="w-4 h-4" />
                </Button>
              </div>
            </div>
            <CalendarGrid
              currentMonth={currentMonth}
              receipts={receipts}
              categories={categories}
              selectedDate={selectedDate}
              onSelectDate={handleSelectDate}
            />
          </Card>
        </div>

        {/* Sidebar */}
        <div className="w-[320px] shrink-0">
          <DaySidebar
            selectedDate={selectedDate}
            receipts={selectedReceipts}
            categories={categories}
            allMonthReceipts={receipts}
          />
        </div>
      </div>
    </div>
  );
}
