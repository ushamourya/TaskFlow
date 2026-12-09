
import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';

function Settings() {
    const navigate = useNavigate();
    const token = localStorage.getItem('token');

    const [activeTab, setActiveTab] = useState('profile');
    const [user, setUser] = useState({
        name: '',
        email: '',
        id: ''
    });

    const [profileName, setProfileName] = useState('');
    const [currentPassword, setCurrentPassword] = useState('');
    const [newPassword, setNewPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');

    const [showPassword, setShowPassword] = useState(false);
    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);
    const [message, setMessage] = useState('');
    const [messageType, setMessageType] = useState('success');

    const [notifications, setNotifications] = useState(() => {
        try {
            return JSON.parse(
                localStorage.getItem('taskflow_notifications')
            ) || {
                taskUpdates: true,
                projectUpdates: true,
                deadlineReminders: true
            };
        } catch {
            return {
                taskUpdates: true,
                projectUpdates: true,
                deadlineReminders: true
            };
        }
    });

    const inputClass =
        'w-full bg-[#0B1220] border border-slate-700 rounded-xl px-4 py-3.5 text-white outline-none focus:border-purple-500 transition placeholder:text-slate-600';

    const showMessage = (text, type = 'success') => {
        setMessage(text);
        setMessageType(type);
    };

    // LOAD PROFILE

    useEffect(() => {
        if (!token) {
            navigate('/login');
            return;
        }

        fetchProfile();
    }, []);

    const fetchProfile = async () => {
        try {
            const response = await fetch(
                'http://localhost:5000/api/auth/profile',
                {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }
            );

            const data = await response.json();

            if (response.status === 401) {
                localStorage.removeItem('token');
                localStorage.removeItem('user');
                navigate('/login');
                return;
            }

            if (!response.ok) {
                throw new Error(
                    data.message || 'Unable to load profile'
                );
            }

            setUser(data.user);
            setProfileName(data.user.name);

            localStorage.setItem(
                'user',
                JSON.stringify(data.user)
            );

        } catch (error) {
            showMessage(error.message, 'error');
        } finally {
            setLoading(false);
        }
    };

    // UPDATE PROFILE

    const updateProfile = async (e) => {
        e.preventDefault();
        setSaving(true);
        setMessage('');

        try {
            const response = await fetch(
                'http://localhost:5000/api/auth/profile',
                {
                    method: 'PUT',
                    headers: {
                        'Content-Type': 'application/json',
                        Authorization: `Bearer ${token}`
                    },
                    body: JSON.stringify({
                        name: profileName
                    })
                }
            );

            const data = await response.json();

            if (!response.ok) {
                throw new Error(
                    data.message || 'Profile update failed'
                );
            }

            setUser(data.user);
            setProfileName(data.user.name);

            localStorage.setItem(
                'user',
                JSON.stringify(data.user)
            );

            showMessage('Profile updated successfully!');

        } catch (error) {
            showMessage(error.message, 'error');
        } finally {
            setSaving(false);
        }
    };


    // CHANGE PASSWORD

    const updatePassword = async (e) => {
        e.preventDefault();
        setMessage('');

        if (newPassword !== confirmPassword) {
            showMessage('New passwords do not match.', 'error');
            return;
        }

        if (newPassword.length < 8) {
            showMessage(
                'Password must contain at least 8 characters.',
                'error'
            );
            return;
        }

        setSaving(true);

        try {
            const response = await fetch(
                'http://localhost:5000/api/auth/change-password',
                {
                    method: 'PUT',
                    headers: {
                        'Content-Type': 'application/json',
                        Authorization: `Bearer ${token}`
                    },
                    body: JSON.stringify({
                        currentPassword,
                        newPassword
                    })
                }
            );

            const data = await response.json();

            if (!response.ok) {
                throw new Error(
                    data.message || 'Password update failed'
                );
            }

            showMessage('Password changed successfully!');

            setCurrentPassword('');
            setNewPassword('');
            setConfirmPassword('');

            // Sign out after password change
            localStorage.removeItem('token');
            localStorage.removeItem('user');

            navigate('/login');

        } catch (error) {
            showMessage(error.message, 'error');
        } finally {
            setSaving(false);
        }
    };


    // NOTIFICATION PREFERENCES

    const toggleNotification = (key) => {
        const updated = {
            ...notifications,
            [key]: !notifications[key]
        };

        setNotifications(updated);

        localStorage.setItem(
            'taskflow_notifications',
            JSON.stringify(updated)
        );

        showMessage('Notification preferences saved!');
    };


    // LOGOUT

    const logout = () => {
        localStorage.removeItem('token');
        localStorage.removeItem('user');
        navigate('/login');
    };


    // SETTINGS TABS

    const tabs = [
        { id: 'profile', icon: '👤', title: 'My Profile' },
        { id: 'security', icon: '🔒', title: 'Security' },
        { id: 'notifications', icon: '🔔', title: 'Notifications' },
        { id: 'account', icon: '⚙️', title: 'Account' }
    ];

    // LOADING SCREEN

    if (loading) {
        return (
            <div className="min-h-screen bg-[#080D19] flex items-center justify-center text-slate-400">
                Loading your settings...
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-[#080D19] text-white">

            {/* HEADER */}

            <header className="bg-[#0D1525] border-b border-slate-800 px-5 md:px-10 py-5">
                <div className="max-w-7xl mx-auto flex items-center justify-between">

                    <Link to="/dashboard" className="flex items-center gap-3">
                        <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-purple-500 to-blue-600 flex items-center justify-center text-2xl">
                            ◈
                        </div>

                        <div>
                            <h1 className="text-xl font-bold">TaskFlow</h1>
                            <p className="text-[9px] text-slate-500 tracking-[3px]">
                                PROJECT MANAGEMENT
                            </p>
                        </div>
                    </Link>

                    <div className="flex items-center gap-4">
                        <span className="hidden sm:block text-sm text-slate-400">
                            {user.name}
                        </span>

                        <div className="w-10 h-10 rounded-full bg-gradient-to-br from-purple-500 to-blue-500 flex items-center justify-center font-bold">
                            {(user.name || 'U').charAt(0).toUpperCase()}
                        </div>

                        <button
                            onClick={logout}
                            className="text-sm text-red-400 hover:text-red-300"
                        >
                            Logout ↗
                        </button>
                    </div>

                </div>
            </header>


            {/* MAIN CONTENT */}

            <main className="max-w-7xl mx-auto px-5 md:px-10 py-10">

                <Link
                    to="/dashboard"
                    className="text-sm text-slate-500 hover:text-purple-400"
                >
                    ← Back to Dashboard
                </Link>

                <div className="mt-7 mb-9">
                    <h2 className="text-3xl md:text-4xl font-bold">
                        Settings
                    </h2>

                    <p className="text-slate-400 mt-2">
                        Manage your profile, security and preferences.
                    </p>
                </div>


                {/* MESSAGE */}

                {message && (
                    <div className={`mb-7 p-4 rounded-xl border text-sm ${
                        messageType === 'error'
                            ? 'bg-red-500/10 border-red-500/20 text-red-400'
                            : 'bg-emerald-500/10 border-emerald-500/20 text-emerald-400'
                    }`}>
                        {message}
                    </div>
                )}


                <div className="grid grid-cols-1 lg:grid-cols-4 gap-7">

                    {/* SIDEBAR */}

                    <aside className="bg-[#111c30] border border-slate-800 rounded-2xl p-4 h-fit">

                        <p className="text-xs text-slate-500 font-bold tracking-widest px-3 py-3">
                            ACCOUNT SETTINGS
                        </p>

                        {tabs.map(tab => (
                            <button
                                key={tab.id}
                                onClick={() => {
                                    setActiveTab(tab.id);
                                    setMessage('');
                                }}
                                className={`w-full flex items-center gap-3 px-4 py-4 rounded-xl text-sm font-medium transition mb-1 ${
                                    activeTab === tab.id
                                        ? 'bg-purple-600/15 text-purple-400 border border-purple-500/20'
                                        : 'text-slate-400 hover:bg-slate-800 hover:text-white'
                                }`}
                            >
                                <span className="text-lg">
                                    {tab.icon}
                                </span>

                                {tab.title}
                            </button>
                        ))}

                    </aside>


                    {/* SETTINGS CONTENT */}

                    <section className="lg:col-span-3 bg-[#111c30] border border-slate-800 rounded-2xl p-6 md:p-9">


                        {/* PROFILE TAB */}

                        {activeTab === 'profile' && (
                            <>
                                <h3 className="text-2xl font-bold">
                                    My Profile
                                </h3>

                                <p className="text-sm text-slate-400 mt-2 mb-8">
                                    Update your personal information.
                                </p>

                                <div className="flex items-center gap-5 mb-9">

                                    <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-purple-500 to-blue-600 flex items-center justify-center text-3xl font-bold">
                                        {(user.name || 'U').charAt(0).toUpperCase()}
                                    </div>

                                    <div>
                                        <h4 className="font-bold text-lg">
                                            {user.name}
                                        </h4>

                                        <p className="text-sm text-slate-400">
                                            TaskFlow Workspace Member
                                        </p>
                                    </div>

                                </div>


                                <form
                                    onSubmit={updateProfile}
                                    className="space-y-6"
                                >

                                    <div>
                                        <label className="block text-sm text-slate-300 mb-2">
                                            Full Name
                                        </label>

                                        <input
                                            className={inputClass}
                                            value={profileName}
                                            onChange={e => setProfileName(e.target.value)}
                                            required
                                            placeholder="Enter your name"
                                        />
                                    </div>


                                    <div>
                                        <label className="block text-sm text-slate-300 mb-2">
                                            Email Address
                                        </label>

                                        <input
                                            className={`${inputClass} opacity-60 cursor-not-allowed`}
                                            value={user.email}
                                            disabled
                                        />

                                        <p className="text-xs text-slate-500 mt-2">
                                            Email address cannot be changed here.
                                        </p>
                                    </div>


                                    <button
                                        type="submit"
                                        disabled={saving}
                                        className="bg-gradient-to-r from-purple-600 to-blue-600 px-7 py-3.5 rounded-xl font-semibold disabled:opacity-50"
                                    >
                                        {saving
                                            ? 'Saving...'
                                            : 'Save Changes →'}
                                    </button>

                                </form>
                            </>
                        )}

                        {/* SECURITY TAB */}

                        {activeTab === 'security' && (
                            <>
                                <h3 className="text-2xl font-bold">
                                    Security Settings
                                </h3>

                                <p className="text-sm text-slate-400 mt-2 mb-8">
                                    Keep your account secure by updating your password.
                                </p>

                                <form
                                    onSubmit={updatePassword}
                                    className="space-y-6"
                                >

                                    <div>
                                        <label className="block text-sm text-slate-300 mb-2">
                                            Current Password
                                        </label>

                                        <input
                                            type="password"
                                            className={inputClass}
                                            value={currentPassword}
                                            onChange={e => setCurrentPassword(e.target.value)}
                                            placeholder="Enter current password"
                                            required
                                        />
                                    </div>

                                    <div>
                                        <label className="block text-sm text-slate-300 mb-2">
                                            New Password
                                        </label>

                                        <input
                                            type={showPassword ? 'text' : 'password'}
                                            className={inputClass}
                                            value={newPassword}
                                            onChange={e => setNewPassword(e.target.value)}
                                            placeholder="Enter new password"
                                            minLength={8}
                                            required
                                        />
                                    </div>

                                    <div>
                                        <label className="block text-sm text-slate-300 mb-2">
                                            Confirm New Password
                                        </label>

                                        <input
                                            type={showPassword ? 'text' : 'password'}
                                            className={inputClass}
                                            value={confirmPassword}
                                            onChange={e => setConfirmPassword(e.target.value)}
                                            placeholder="Confirm new password"
                                            minLength={8}
                                            required
                                        />
                                    </div>

                                    <label className="flex items-center gap-3 text-sm text-slate-400 cursor-pointer">
                                        <input
                                            type="checkbox"
                                            checked={showPassword}
                                            onChange={e => setShowPassword(e.target.checked)}
                                            className="accent-purple-500"
                                        />
                                        Show passwords
                                    </label>

                                    <div className="bg-purple-500/10 border border-purple-500/20 p-4 rounded-xl text-sm text-purple-300">
                                        🔒 After changing your password, you will need to sign in again.
                                    </div>

                                    <button
                                        disabled={saving}
                                        className="bg-gradient-to-r from-purple-600 to-blue-600 px-7 py-3.5 rounded-xl font-semibold disabled:opacity-50"
                                    >
                                        {saving ? 'Updating...' : 'Update Password →'}
                                    </button>

                                </form>
                            </>
                        )}


                        {/* NOTIFICATIONS TAB */}

                        {activeTab === 'notifications' && (
                            <>
                                <h3 className="text-2xl font-bold">
                                    Notification Preferences
                                </h3>

                                <p className="text-sm text-slate-400 mt-2 mb-8">
                                    Choose your notification preferences.
                                </p>

                                <div className="space-y-6">

                                    {[
                                        {
                                            id: 'taskUpdates',
                                            title: 'Task Updates',
                                            description: 'Preferences for task activity.'
                                        },
                                        {
                                            id: 'projectUpdates',
                                            title: 'Project Updates',
                                            description: 'Changes to your projects.'
                                        },
                                        {
                                            id: 'deadlineReminders',
                                            title: 'Deadline Reminders',
                                            description: 'Reminders for approaching deadlines.'
                                        }
                                    ].map(item => (
                                        <div
                                            key={item.id}
                                            className="flex justify-between items-center gap-4 border-b border-slate-800 pb-6"
                                        >
                                            <div>
                                                <h4 className="font-semibold">
                                                    {item.title}
                                                </h4>

                                                <p className="text-sm text-slate-500 mt-1">
                                                    {item.description}
                                                </p>
                                            </div>

                                            <button
                                                type="button"
                                                role="switch"
                                                aria-checked={notifications[item.id]}
                                                onClick={() => toggleNotification(item.id)}
                                                className={`w-12 h-7 rounded-full p-1 transition shrink-0 ${
                                                    notifications[item.id]
                                                        ? 'bg-purple-600'
                                                        : 'bg-slate-700'
                                                }`}
                                            >
                                                <span
                                                    className={`block w-5 h-5 bg-white rounded-full transition-transform ${
                                                        notifications[item.id]
                                                            ? 'translate-x-5'
                                                            : 'translate-x-0'
                                                    }`}
                                                />
                                            </button>
                                        </div>
                                    ))}

                                </div>

                                <p className="text-xs text-slate-500 mt-7">
                                    Preferences are currently saved in this browser.
                                </p>
                            </>
                        )}


                        {/* ACCOUNT TAB */}

                        {activeTab === 'account' && (
                            <>
                                <h3 className="text-2xl font-bold">
                                    Account Information
                                </h3>

                                <p className="text-sm text-slate-400 mt-2 mb-8">
                                    View your TaskFlow account details.
                                </p>

                                <div className="space-y-5">

                                    <div className="bg-[#0B1220] border border-slate-800 rounded-xl p-5">
                                        <p className="text-xs text-slate-500">
                                            ACCOUNT NAME
                                        </p>

                                        <p className="font-semibold mt-2">
                                            {user.name}
                                        </p>
                                    </div>

                                    <div className="bg-[#0B1220] border border-slate-800 rounded-xl p-5">
                                        <p className="text-xs text-slate-500">
                                            EMAIL ADDRESS
                                        </p>

                                        <p className="font-semibold mt-2">
                                            {user.email}
                                        </p>
                                    </div>

                                    <div className="bg-[#0B1220] border border-slate-800 rounded-xl p-5">
                                        <p className="text-xs text-slate-500">
                                            ACCOUNT ID
                                        </p>

                                        <p className="font-semibold mt-2">
                                            {user.id}
                                        </p>
                                    </div>

                                    <div className="border border-red-500/20 bg-red-500/5 rounded-xl p-5">

                                        <h4 className="text-red-400 font-bold">
                                            Sign Out
                                        </h4>

                                        <p className="text-sm text-slate-400 mt-2 mb-5">
                                            Sign out of your TaskFlow account on this browser.
                                        </p>

                                        <button
                                            onClick={logout}
                                            className="bg-red-600 hover:bg-red-700 px-6 py-3 rounded-xl text-sm font-semibold"
                                        >
                                            Logout ↗
                                        </button>

                                    </div>

                                </div>
                            </>
                        )}

                    </section>
                </div>

            </main>

        </div>
    );
}

export default Settings;
