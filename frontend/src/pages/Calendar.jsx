
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

function Calendar() {
    const navigate = useNavigate();

    const [currentDate, setCurrentDate] = useState(new Date());

    const year = currentDate.getFullYear();
    const month = currentDate.getMonth();

    const monthName = currentDate.toLocaleString('default', {
        month: 'long'
    });

    const firstDay = new Date(year, month, 1).getDay();
    const daysInMonth = new Date(year, month + 1, 0).getDate();

    const today = new Date();

    const previousMonth = () => {
        setCurrentDate(new Date(year, month - 1, 1));
    };

    const nextMonth = () => {
        setCurrentDate(new Date(year, month + 1, 1));
    };

    const goToToday = () => {
        setCurrentDate(new Date());
    };

    return (
        <div className="min-h-screen bg-[#080D19] text-white p-5 md:p-10">

            <div className="max-w-7xl mx-auto">

                {/* HEADER */}

                <header className="flex flex-wrap justify-between items-center gap-4 mb-10">

                    <div>
                        <p className="text-purple-400 text-sm">
                            TASKFLOW / WORKSPACE
                        </p>

                        <h1 className="text-3xl font-bold mt-2">
                            My Calendar
                        </h1>

                        <p className="text-slate-400 mt-2">
                            Keep track of your schedule and deadlines.
                        </p>
                    </div>

                    <button
                        onClick={() => navigate('/dashboard')}
                        className="bg-[#172337] border border-slate-700 px-5 py-3 rounded-xl hover:bg-slate-800"
                    >
                        ← Dashboard
                    </button>

                </header>

                {/* CALENDAR CARD */}

                <section className="bg-[#111c30] border border-slate-800 rounded-3xl p-5 md:p-8">

                    {/* MONTH NAVIGATION */}

                    <div className="flex flex-wrap justify-between items-center gap-4 mb-8">

                        <div>
                            <h2 className="text-2xl font-bold">
                                {monthName} {year}
                            </h2>

                            <p className="text-slate-400 text-sm mt-1">
                                Monthly overview
                            </p>
                        </div>

                        <div className="flex gap-2">

                            <button
                                onClick={goToToday}
                                className="px-4 py-2 rounded-lg bg-purple-600 hover:bg-purple-700 text-sm"
                            >
                                Today
                            </button>

                            <button
                                onClick={previousMonth}
                                className="px-4 py-2 rounded-lg bg-[#202B40] hover:bg-slate-700"
                            >
                                ←
                            </button>

                            <button
                                onClick={nextMonth}
                                className="px-4 py-2 rounded-lg bg-[#202B40] hover:bg-slate-700"
                            >
                                →
                            </button>

                        </div>

                    </div>

                    {/* WEEKDAYS */}

                    <div className="grid grid-cols-7 gap-2 mb-3">

                        {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map(day => (
                            <div
                                key={day}
                                className="text-center text-slate-400 text-sm font-semibold py-3"
                            >
                                {day}
                            </div>
                        ))}

                    </div>

                    {/* CALENDAR DAYS */}

                    <div className="grid grid-cols-7 gap-2">

                        {Array.from({ length: firstDay }).map((_, index) => (
                            <div key={`empty-${index}`} className="min-h-20 md:min-h-28" />
                        ))}

                        {Array.from({ length: daysInMonth }, (_, index) => {

                            const day = index + 1;

                            const isToday =
                                day === today.getDate() &&
                                month === today.getMonth() &&
                                year === today.getFullYear();

                            return (
                                <div
                                    key={day}
                                    className={`min-h-20 md:min-h-28 rounded-xl border p-2 md:p-3 transition hover:border-purple-500 ${
                                        isToday
                                            ? 'bg-purple-600/15 border-purple-500'
                                            : 'bg-[#0B1220] border-slate-800'
                                    }`}
                                >

                                    <span className={`text-sm font-semibold ${
                                        isToday
                                            ? 'text-purple-400'
                                            : 'text-slate-300'
                                    }`}>
                                        {day}
                                    </span>

                                    {isToday && (
                                        <p className="text-[10px] text-purple-400 mt-2">
                                            Today
                                        </p>
                                    )}

                                </div>
                            );
                        })}

                    </div>

                </section>

                {/* UPCOMING EVENTS */}

                <section className="mt-8 bg-[#111c30] border border-slate-800 rounded-2xl p-6">

                    <h2 className="text-xl font-bold">
                        Upcoming Events
                    </h2>

                    <p className="text-slate-400 text-sm mt-2">
                        Your scheduled task deadlines will appear here.
                    </p>

                    <div className="mt-5 border border-dashed border-slate-700 rounded-xl p-8 text-center">

                        <div className="text-4xl mb-3">📅</div>

                        <p className="font-semibold">
                            No scheduled events yet
                        </p>

                        <p className="text-slate-500 text-sm mt-2">
                            Your upcoming deadlines will be displayed here.
                        </p>

                    </div>

                </section>

            </div>

        </div>
    );
}

export default Calendar;
