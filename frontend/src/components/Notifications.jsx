
import { createContext, useContext, useState } from 'react';
import { createPortal } from 'react-dom';
const NotificationContext = createContext(null);

export function NotificationProvider({ children }) {
    const [notifications, setNotifications] = useState([]);

    const notify = (message, type = 'success') => {
        const id = Date.now();

        const notification = {
            id,
            message,
            type,
            read: false,
            time: new Date()
        };

        setNotifications(prev => [notification, ...prev]);

        // Hide popup after 4 seconds, but keep history
        setTimeout(() => {
            setNotifications(prev =>
                prev.map(item =>
                    item.id === id
                        ? { ...item, hideToast: true }
                        : item
                )
            );
        }, 4000);
    };

    const markAllRead = () => {
        setNotifications(prev =>
            prev.map(item => ({ ...item, read: true }))
        );
    };

    const clearNotifications = () => {
        setNotifications([]);
    };

    const unreadCount = notifications.filter(
        item => !item.read
    ).length;

    return (
        <NotificationContext.Provider
            value={{
                notifications,
                notify,
                markAllRead,
                clearNotifications,
                unreadCount
            }}
        >
            {children}

            {/* TOAST POPUPS */}
            <div className="fixed top-5 right-5 z-[100] flex flex-col gap-3 w-[340px] max-w-[calc(100vw-40px)]">
                {notifications
                    .filter(item => !item.hideToast)
                    .slice(0, 4)
                    .map(item => (
                        <div
                            key={item.id}
                            className={`p-4 rounded-xl border shadow-2xl backdrop-blur-xl flex gap-3 items-start animate-in slide-in-from-right ${
                                item.type === 'error'
                                    ? 'bg-red-950/95 border-red-500/40'
                                    : item.type === 'warning'
                                    ? 'bg-amber-950/95 border-amber-500/40'
                                    : 'bg-emerald-950/95 border-emerald-500/40'
                            }`}
                        >
                            <span className="text-xl">
                                {item.type === 'error'
                                    ? '❌'
                                    : item.type === 'warning'
                                    ? '⚠️'
                                    : '✅'}
                            </span>

                            <div className="flex-1">
                                <p className="text-white font-semibold text-sm">
                                    {item.type === 'error'
                                        ? 'Something went wrong'
                                        : item.type === 'warning'
                                        ? 'Attention needed'
                                        : 'Success'}
                                </p>

                                <p className="text-slate-300 text-sm mt-1">
                                    {item.message}
                                </p>
                            </div>

                            <button
                                onClick={() =>
                                    setNotifications(prev =>
                                        prev.map(n =>
                                            n.id === item.id
                                                ? { ...n, hideToast: true }
                                                : n
                                        )
                                    )
                                }
                                className="text-slate-400 hover:text-white"
                            >
                                ✕
                            </button>
                        </div>
                    ))}
            </div>
        </NotificationContext.Provider>
    );
}

export function useNotifications() {
    const context = useContext(NotificationContext);

    if (!context) {
        throw new Error(
            'useNotifications must be used inside NotificationProvider'
        );
    }

    return context;
}


    
export function NotificationBell() {
    const {
        notifications,
        unreadCount,
        markAllRead,
        clearNotifications
    } = useNotifications();

    const [open, setOpen] = useState(false);

    return (
        <>
            <button
                onClick={() => setOpen(!open)}
                className="relative w-12 h-12 rounded-xl bg-[#172337] border border-slate-700 hover:border-purple-500 flex items-center justify-center text-xl transition"
            >
                🔔

                {unreadCount > 0 && (
                    <span className="absolute -top-1 -right-1 min-w-5 h-5 px-1 rounded-full bg-red-500 text-white text-xs flex items-center justify-center">
                        {unreadCount > 9 ? '9+' : unreadCount}
                    </span>
                )}
            </button>

            {open && createPortal(
                <>
                    <div
                        className="fixed inset-0 z-[9998]"
                        onClick={() => setOpen(false)}
                    />

                    <div className="fixed top-20 right-5 z-[9999] w-[360px] max-w-[calc(100vw-24px)] bg-[#111c30] border border-purple-500/30 rounded-2xl shadow-2xl overflow-hidden">

                        <div className="p-5 border-b border-slate-700 flex justify-between items-center">
                            <div>
                                <h3 className="text-white font-bold text-lg">
                                    Notifications
                                </h3>
                                <p className="text-xs text-slate-400 mt-1">
                                    {unreadCount} unread notifications
                                </p>
                            </div>

                            <button
                                onClick={() => setOpen(false)}
                                className="text-slate-400 hover:text-white text-xl"
                            >
                                ✕
                            </button>
                        </div>

                        <div className="max-h-[380px] overflow-y-auto">
                            {notifications.length === 0 ? (
                                <div className="p-10 text-center">
                                    <div className="text-4xl mb-3">🔔</div>
                                    <p className="text-white font-semibold">
                                        No notifications yet
                                    </p>
                                    <p className="text-slate-400 text-sm mt-2">
                                        Your activity updates will appear here.
                                    </p>
                                </div>
                            ) : (
                                notifications.map(item => (
                                    <div
                                        key={item.id}
                                        className={`p-4 border-b border-slate-800 flex gap-3 ${
                                            !item.read ? 'bg-purple-500/10' : ''
                                        }`}
                                    >
                                        <span>
                                            {item.type === 'error' ? '❌' :
                                             item.type === 'warning' ? '⚠️' : '✅'}
                                        </span>

                                        <div className="flex-1">
                                            <p className="text-sm text-white">
                                                {item.message}
                                            </p>
                                            <p className="text-xs text-slate-500 mt-1">
                                                {item.time.toLocaleTimeString([], {
                                                    hour: '2-digit',
                                                    minute: '2-digit'
                                                })}
                                            </p>
                                        </div>
                                    </div>
                                ))
                            )}
                        </div>

                        <div className="p-3 flex justify-between border-t border-slate-700">
                            <button
                                onClick={markAllRead}
                                className="text-sm text-purple-400 hover:text-purple-300"
                            >
                                Mark all read
                            </button>

                            <button
                                onClick={clearNotifications}
                                className="text-sm text-red-400 hover:text-red-300"
                            >
                                Clear all
                            </button>
                        </div>
                    </div>
                </>,
                document.body
            )}
        </>
    );
}

