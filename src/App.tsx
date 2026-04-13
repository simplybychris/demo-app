import { BrowserRouter, Routes, Route } from 'react-router';
import { Nav } from './components/layout/Nav';
import { DashboardView } from './views/DashboardView';
import { ReceiptsView } from './views/ReceiptsView';
import { ReceiptDetailView } from './views/ReceiptDetailView';
import { CalendarView } from './views/CalendarView';

export default function App() {
  return (
    <BrowserRouter>
      <div className="min-h-screen bg-bg dark:bg-bg-dark">
        <Nav />
        <main>
          <Routes>
            <Route path="/" element={<DashboardView />} />
            <Route path="/rachunki" element={<ReceiptsView />} />
            <Route path="/rachunki/:id" element={<ReceiptDetailView />} />
            <Route path="/kalendarz" element={<CalendarView />} />
          </Routes>
        </main>
      </div>
    </BrowserRouter>
  );
}
