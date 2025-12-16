import { AttendanceButtons } from '@/components/attendance-buttons';

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-[#070b14] text-slate-50 p-6 relative overflow-hidden">
      {/* Ambient backgrounds */}
      <div className="absolute top-[-10%] left-[-10%] w-[500px] h-[500px] bg-blue-600/20 rounded-full blur-[120px] pointer-events-none mix-blend-screen" />
      <div className="absolute bottom-[-10%] right-[-10%] w-[500px] h-[500px] bg-purple-600/20 rounded-full blur-[120px] pointer-events-none mix-blend-screen" />

      <div className="z-10 w-full max-w-md flex flex-col items-center gap-8">
        <div className="text-center space-y-2">
          <h1 className="text-4xl font-extrabold tracking-tight bg-gradient-to-br from-white to-slate-400 bg-clip-text text-transparent drop-shadow-sm">
            勤怠打刻
          </h1>
          <p className="text-slate-400 text-sm font-medium tracking-wide uppercase opacity-80">Attendance System</p>
        </div>

        <div className="w-full backdrop-blur-3xl bg-white/5 border border-white/10 rounded-3xl p-6 shadow-2xl shadow-black/50 ring-1 ring-white/5">
          <AttendanceButtons />
        </div>
      </div>
    </main>
  );
}
