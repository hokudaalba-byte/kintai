'use client';

import { useState, useTransition } from 'react';
import { Button } from '@/components/ui/button';
import { logAttendance } from '@/app/actions';
import { Loader2, Briefcase, Coffee, Home } from 'lucide-react';

export function AttendanceButtons() {
    const [isPending, startTransition] = useTransition();
    const [message, setMessage] = useState('');

    const handleAttendance = (type: 'clock-in' | 'clock-out' | 'break-start' | 'break-end') => {
        startTransition(async () => {
            setMessage('');
            try {
                const result = await logAttendance(type);
                setMessage(result.message);
                // In a real app, use a toast here
            } catch (e) {
                setMessage('エラーが発生しました');
            }
        });
    };

    return (
        <div className="flex flex-col gap-6 w-full">
            {/* 出勤 (Blue Gradient) */}
            <Button
                onClick={() => handleAttendance('clock-in')}
                disabled={isPending}
                className="group relative h-24 w-full overflow-hidden rounded-2xl border-none bg-gradient-to-r from-cyan-500 to-blue-600 p-0 shadow-lg shadow-cyan-500/25 transition-all hover:scale-[1.02] hover:shadow-cyan-500/40 active:scale-[0.98]"
            >
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
                <div className="flex flex-col items-center gap-1 z-10">
                    {isPending ? (
                        <Loader2 className="h-8 w-8 animate-spin text-white" />
                    ) : (
                        <Briefcase className="h-8 w-8 text-white drop-shadow-md" />
                    )}
                    <span className="text-2xl font-bold text-white tracking-widest drop-shadow-md">出勤</span>
                </div>
            </Button>

            <div className="grid grid-cols-2 gap-4">
                {/* 休憩開始 (Glass) */}
                <Button
                    onClick={() => handleAttendance('break-start')}
                    disabled={isPending}
                    variant="ghost"
                    className="group h-20 flex-col gap-1 rounded-xl border border-white/10 bg-white/5 backdrop-blur-md transition-all hover:bg-white/10 hover:border-white/20 hover:scale-[1.02] active:scale-[0.98]"
                >
                    {isPending ? <Loader2 className="h-5 w-5 animate-spin text-cyan-200" /> : <Coffee className="h-5 w-5 text-cyan-200 group-hover:text-cyan-100 transition-colors" />}
                    <span className="text-sm font-medium text-slate-300 group-hover:text-white transition-colors">休憩開始</span>
                </Button>

                {/* 休憩終了 (Glass) */}
                <Button
                    onClick={() => handleAttendance('break-end')}
                    disabled={isPending}
                    variant="ghost"
                    className="group h-20 flex-col gap-1 rounded-xl border border-white/10 bg-white/5 backdrop-blur-md transition-all hover:bg-white/10 hover:border-white/20 hover:scale-[1.02] active:scale-[0.98]"
                >
                    {isPending ? <Loader2 className="h-5 w-5 animate-spin text-cyan-200" /> : <Coffee className="h-5 w-5 text-cyan-200 group-hover:text-cyan-100 transition-colors" />}
                    <span className="text-sm font-medium text-slate-300 group-hover:text-white transition-colors">休憩終了</span>
                </Button>
            </div>

            {/* 退勤 (Red Gradient) */}
            <Button
                onClick={() => handleAttendance('clock-out')}
                disabled={isPending}
                className="group relative h-24 w-full overflow-hidden rounded-2xl border-none bg-gradient-to-r from-rose-500 to-orange-600 p-0 shadow-lg shadow-rose-500/25 transition-all hover:scale-[1.02] hover:shadow-rose-500/40 active:scale-[0.98]"
            >
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
                <div className="flex flex-col items-center gap-1 z-10">
                    {isPending ? (
                        <Loader2 className="h-8 w-8 animate-spin text-white" />
                    ) : (
                        <Home className="h-8 w-8 text-white drop-shadow-md" />
                    )}
                    <span className="text-2xl font-bold text-white tracking-widest drop-shadow-md">退勤</span>
                </div>
            </Button>

            {message && (
                <div className="mt-2 animate-in fade-in slide-in-from-bottom-2 duration-300">
                    <p className="text-center text-sm font-medium text-cyan-100 bg-cyan-950/30 py-2 rounded-lg border border-cyan-500/20 backdrop-blur-sm">
                        {message}
                    </p>
                </div>
            )}
        </div>
    );
}
