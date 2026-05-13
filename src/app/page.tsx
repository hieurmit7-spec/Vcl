'use client';

import { useEffect, useMemo, useState } from 'react';

const TARGET_ISO = '2026-05-14T00:00:00+07:00';

function formatPart(value: number) {
  return String(Math.max(0, value)).padStart(2, '0');
}

export default function Home() {
  const targetDate = useMemo(() => new Date(TARGET_ISO), []);
  const [now, setNow] = useState(() => new Date());

  useEffect(() => {
    const timer = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  const remainingMs = targetDate.getTime() - now.getTime();
  const isExpired = remainingMs <= 0;
  const safeMs = Math.max(0, remainingMs);

  const totalSeconds = Math.floor(safeMs / 1000);
  const days = Math.floor(totalSeconds / 86400);
  const hours = Math.floor((totalSeconds % 86400) / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;

  return (
    <main className="min-h-screen bg-slate-950 text-slate-100 flex items-center justify-center p-6">
      <section className="w-full max-w-3xl rounded-2xl border border-slate-800 bg-slate-900/70 p-8 shadow-2xl">
        <p className="text-sm uppercase tracking-[0.25em] text-cyan-300 mb-3">Countdown</p>
        <h1 className="text-3xl sm:text-5xl font-bold leading-tight mb-3">Đếm ngược tới ngày Trái Đất biến mất</h1>
        <p className="text-slate-300 mb-8">
          Mốc thời gian: <span className="font-semibold text-cyan-200">ngày mai, 00:00 (UTC+7)</span>
        </p>

        {isExpired ? (
          <div className="rounded-xl border border-rose-500/40 bg-rose-500/10 p-6 text-center">
            <p className="text-2xl font-semibold text-rose-300">Đã tới thời điểm giả lập.</p>
            <p className="text-slate-300 mt-2">Countdown đã kết thúc.</p>
          </div>
        ) : (
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            <div className="rounded-xl bg-slate-800 p-5 text-center">
              <p className="text-4xl font-extrabold text-cyan-300">{formatPart(days)}</p>
              <p className="text-xs uppercase tracking-widest text-slate-400 mt-2">Ngày</p>
            </div>
            <div className="rounded-xl bg-slate-800 p-5 text-center">
              <p className="text-4xl font-extrabold text-cyan-300">{formatPart(hours)}</p>
              <p className="text-xs uppercase tracking-widest text-slate-400 mt-2">Giờ</p>
            </div>
            <div className="rounded-xl bg-slate-800 p-5 text-center">
              <p className="text-4xl font-extrabold text-cyan-300">{formatPart(minutes)}</p>
              <p className="text-xs uppercase tracking-widest text-slate-400 mt-2">Phút</p>
            </div>
            <div className="rounded-xl bg-slate-800 p-5 text-center">
              <p className="text-4xl font-extrabold text-cyan-300">{formatPart(seconds)}</p>
              <p className="text-xs uppercase tracking-widest text-slate-400 mt-2">Giây</p>
            </div>
          </div>
        )}
      </section>
    </main>
  );
}
