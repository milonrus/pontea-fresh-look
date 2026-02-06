import { Navigate, Route, Routes } from 'react-router-dom';
import { Design1 } from './designs/Design1';
import { Design2 } from './designs/Design2';
import { Design3 } from './designs/Design3';
import { Design4 } from './designs/Design4';
import { Design5 } from './designs/Design5';

const routes = [
  { path: '/1', label: '01', element: <Design1 /> },
  { path: '/2', label: '02', element: <Design2 /> },
  { path: '/3', label: '03', element: <Design3 /> },
  { path: '/4', label: '04', element: <Design4 /> },
  { path: '/5', label: '05', element: <Design5 /> },
];

function DesignSwitcher() {
  return (
    <nav className="fixed bottom-5 right-5 z-50 rounded-2xl border border-white/60 bg-white/80 p-2 shadow-xl backdrop-blur">
      <ul className="flex gap-2">
        {routes.map((route) => (
          <li key={route.path}>
            <a
              href={route.path}
              className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[#00288C]/20 bg-white text-sm font-semibold text-[#00288C] transition hover:-translate-y-0.5 hover:bg-[#00288C] hover:text-white"
            >
              {route.label}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}

function NotFound() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-slate-100 p-6 text-slate-800">
      <div className="rounded-3xl border border-slate-300 bg-white p-8 text-center shadow-lg">
        <p className="text-sm uppercase tracking-[0.18em] text-slate-500">Route not found</p>
        <a href="/1" className="mt-4 inline-block rounded-full bg-[#00288C] px-5 py-2 font-semibold text-white">
          Open Design 1
        </a>
      </div>
    </main>
  );
}

function App() {
  return (
    <>
      <Routes>
        <Route path="/" element={<Navigate to="/1" replace />} />
        {routes.map((route) => (
          <Route key={route.path} path={route.path} element={route.element} />
        ))}
        <Route path="*" element={<NotFound />} />
      </Routes>
      <DesignSwitcher />
    </>
  );
}

export default App;
