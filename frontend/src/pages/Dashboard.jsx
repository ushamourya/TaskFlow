
import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {NotificationBell, useNotifications} from '../components/Notifications.jsx';
// ==========================================
// DASHBOARD COMPONENT
// ==========================================

function Dashboard() {
    const { notify } = useNotifications();

    const navigate = useNavigate();

    const user = JSON.parse(
        localStorage.getItem('user') || '{}'
    );

    const token = localStorage.getItem('token');

    // STATES
    const [projects, setProjects] = useState([]);
    const [title, setTitle] = useState('');
    const [description, setDescription] = useState('');
    const [showForm, setShowForm] = useState(false);
    const [message, setMessage] = useState('');
    const [loading, setLoading] = useState(true);
    const [sidebarOpen, setSidebarOpen] = useState(false);

    // ==========================================
    // FETCH PROJECTS
    // ==========================================

    const fetchProjects = async () => {
        try {
            const response = await fetch(
                'http://localhost:5000/api/projects',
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
                    data.message || 'Failed to load projects'
                );
            }

            setProjects(data.projects || []);

        } catch (error) {
    setMessage(error.message || 'Unable to load projects');
    notify(
        error.message || 'Unable to load projects',
        'error'
    );
}finally {
            setLoading(false);
        }
    };

    // ==========================================
    // INITIAL FETCH
    // ==========================================

    useEffect(() => {
        if (!token) {
            navigate('/login');
            return;
        }

        fetchProjects();
    }, []);

    // ==========================================
    // CREATE PROJECT
    // ==========================================

    const createProject = async (e) => {
        e.preventDefault();

        try {
            const response = await fetch(
                'http://localhost:5000/api/projects',
                {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json',
                        Authorization: `Bearer ${token}`
                    },
                    body: JSON.stringify({
                        title,
                        description
                    })
                }
            );

            const data = await response.json();

            if (!response.ok) {
                setMessage(
                    data.message || 'Failed to create project'
                );
                return;
            }

            setTitle('');
            setDescription('');
            setShowForm(false);

           setMessage('Project created successfully!');
notify('Your new project has been created successfully!', 'success');

            await fetchProjects();

        } catch (error) {
            setMessage('Something went wrong');
            notify('Unable to create project. Please try again.', 'error');
        }
    };

    // ==========================================
    // LOGOUT
    // ==========================================

    const logout = () => {
        localStorage.removeItem('token');
        localStorage.removeItem('user');
        navigate('/login');
    };

    // ==========================================
    // STATISTICS
    // ==========================================

    const totalTasks = projects.reduce(
        (sum, project) =>
            sum + Number(project.total_tasks || 0),
        0
    );

    const completedTasks = projects.reduce(
        (sum, project) =>
            sum + Number(project.completed_tasks || 0),
        0
    );

    const pendingTasks = totalTasks - completedTasks;

    const productivity = totalTasks
        ? Math.round((completedTasks / totalTasks) * 100)
        : 0;

    // ==========================================
    // SIDEBAR + MAIN LAYOUT
    // ==========================================

    return (

        <div className="min-h-screen bg-[#080D19] text-white flex">

            {/* MOBILE OVERLAY */}

            {sidebarOpen && (
                <div
                    className="fixed inset-0 bg-black/60 z-40 lg:hidden"
                    onClick={() => setSidebarOpen(false)}
                />
            )}

            {/* SIDEBAR */}

            <aside className={`
                fixed lg:sticky top-0 left-0 z-50
                w-[260px] h-screen
                bg-[#0D1525]
                border-r border-slate-800
                flex flex-col
                transition-transform duration-300
                ${sidebarOpen
                    ? 'translate-x-0'
                    : '-translate-x-full lg:translate-x-0'}
            `}>

                {/* LOGO */}

                <div className="h-24 px-7 flex items-center gap-3 border-b border-slate-800">

                    <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-purple-500 to-blue-600 flex items-center justify-center text-2xl shadow-lg shadow-purple-900/40">
                        ◈
                    </div>

                    <div>
                        <h1 className="text-2xl font-bold tracking-wide">
                            TaskFlow
                        </h1>

                        <p className="text-[10px] text-slate-500 tracking-[3px]">
                            PROJECT MANAGEMENT
                        </p>
                    </div>

                    <button
                        onClick={() => setSidebarOpen(false)}
                        className="ml-auto text-slate-400 lg:hidden"
                    >
                        ✕
                    </button>

                </div>

                {/* PROFILE */}

                <div className="p-5">

                    <div className="bg-[#172337] rounded-2xl p-4 flex items-center gap-3">

                        <div className="w-11 h-11 rounded-full bg-gradient-to-br from-purple-500 to-blue-500 flex items-center justify-center font-bold text-lg">
                            {(user.name || 'U').charAt(0).toUpperCase()}
                        </div>

                        <div className="min-w-0">
                            <h3 className="font-semibold truncate">
                                {user.name || 'User'}
                            </h3>

                            <p className="text-xs text-slate-400">
                                Workspace Member
                            </p>
                        </div>

                    </div>

                </div>

                {/* NAVIGATION */}

                <div className="px-5 mt-3">

                    <p className="text-[10px] font-bold tracking-[2px] text-slate-500 mb-4">
                        WORKSPACE
                    </p>

                    <button
                        onClick={() => {
                            setSidebarOpen(false);
                            window.scrollTo({
                                top: 0,
                                behavior: 'smooth'
                            });
                        }}
                        className="w-full flex items-center gap-4 px-4 py-3 rounded-xl bg-purple-600/15 text-purple-400 border border-purple-500/20"
                    >
                        <span className="text-xl">⌂</span>
                        <span className="font-medium">Dashboard</span>
                    </button>

                    <button
                        onClick={() => {
                            setShowForm(true);
                            setSidebarOpen(false);
                        }}
                        className="w-full flex items-center gap-4 px-4 py-3 rounded-xl text-slate-400 hover:bg-slate-800 hover:text-white transition mt-2"
                    >
                        <span className="text-xl">＋</span>
                        <span>New Project</span>
                    </button>

                </div>

                {/* SIDEBAR BOTTOM */}

                <div className="mt-auto p-5">

                    <div className="bg-gradient-to-br from-purple-900/30 to-blue-900/30 border border-purple-500/20 rounded-xl p-4 mb-5">
                        <div className="text-2xl mb-2">🚀</div>

                        <h3 className="font-semibold text-sm">
                            Stay Productive!
                        </h3>

                        <p className="text-xs text-slate-400 mt-2">
                            Organize your work and achieve your goals.
                        </p>
                    </div>

                    <button
                        onClick={() => {
                            navigate('/settings');
                            setSidebarOpen(false);
                        }}
                        className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-slate-400 hover:bg-purple-500/15 hover:text-purple-400 transition mb-3"
                    >
                        <span className="text-xl">⚙️</span>
                        <span>Profile & Settings</span>
                    </button>

                    <div className="flex items-center justify-between gap-3">
                        <NotificationBell />

                        <button
                            onClick={logout}
                            className="flex-1 bg-red-600 hover:bg-red-700 px-4 py-3 rounded-xl"
                        >
                            Logout ↗
                        </button>
                    </div>

                    <p className="text-[10px] text-slate-600 text-center mt-5">
                        TASKFLOW © 2026
                    </p>

                </div>

            </aside>

            {/* MAIN CONTENT */}


            {/* MAIN CONTENT WILL COME IN PART 2 */}

            
{/* MAIN CONTENT */}

<main className="flex-1 min-w-0 p-5 md:p-8 lg:p-10">

    {/* TOP HEADER */}

    <header className="flex justify-between items-center mb-10">

        <div className="flex items-center gap-4">

            <button
                onClick={() => setSidebarOpen(true)}
                className="lg:hidden bg-[#172337] border border-slate-700 p-3 rounded-xl"
            >
                ☰
            </button>

            <div>
                <p className="text-slate-500 text-sm">
                    Workspace / Dashboard
                </p>

                <h2 className="text-2xl font-bold mt-1">
                    Dashboard
                </h2>
            </div>

        </div>

        <div className="flex items-center gap-3">

            <div className="hidden sm:block text-right">
                <p className="text-sm font-semibold">
                    {user.name || 'User'}
                </p>

                <p className="text-xs text-slate-500">
                    Workspace Member
                </p>
            </div>

            <div className="w-11 h-11 rounded-full bg-gradient-to-br from-purple-500 to-blue-500 flex items-center justify-center font-bold text-lg">
                {(user.name || 'U').charAt(0).toUpperCase()}
            </div>

        </div>

    </header>


    {/* WELCOME BANNER */}

    <section className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-[#5425A8] via-[#4338A8] to-[#1D4ED8] p-7 md:p-10 mb-9 shadow-2xl shadow-purple-950/30">

        {/* BACKGROUND DECORATION */}

        <div className="absolute -right-10 -top-20 w-64 h-64 rounded-full bg-white/10 blur-3xl" />

        <div className="absolute right-32 bottom-[-100px] w-64 h-64 rounded-full bg-blue-300/10 blur-3xl" />

        <div className="relative z-10 max-w-2xl">

            <div className="inline-flex items-center gap-2 bg-white/15 border border-white/20 px-4 py-2 rounded-full text-xs text-purple-100 mb-5">
                <span>✦</span>
                YOUR PERSONAL WORKSPACE
            </div>

            <h1 className="text-3xl md:text-4xl font-bold leading-tight">
                Welcome back, {user.name || 'User'}!
            </h1>

            <p className="text-purple-100 mt-4 text-sm md:text-base leading-relaxed max-w-xl">
                Organize your projects, track your progress
                and achieve your goals with TaskFlow.
            </p>

            <button
                onClick={() => setShowForm(true)}
                className="mt-7 bg-white text-purple-700 hover:bg-purple-50 px-6 py-3 rounded-xl font-semibold shadow-lg transition-all hover:-translate-y-1"
            >
                + Create New Project
            </button>

<button
    onClick={() => {
        navigate('/calendar');
        setSidebarOpen(false);
    }}
    className="w-full flex items-center gap-4 px-4 py-3 rounded-xl text-slate-400 hover:bg-slate-800 hover:text-white transition mt-2"
>
    <span className="text-xl">📅</span>
    <span>Calendar</span>
</button>

        </div>

        <div className="hidden md:flex absolute right-12 top-1/2 -translate-y-1/2 text-[110px] opacity-20">
            ◈
        </div>

    </section>


    {/* STATISTICS HEADING */}

    <div className="mb-6">

        <h2 className="text-xl font-bold">
            Workspace Overview
        </h2>

        <p className="text-sm text-slate-500 mt-1">
            Your project activity at a glance
        </p>

    </div>


    {/* STATISTICS CARDS */}

    <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5 mb-9">

        {/* TOTAL PROJECTS */}

        <div className="group bg-[#111c30] border border-slate-800 rounded-2xl p-6 hover:border-purple-500/50 hover:-translate-y-1 transition-all duration-300">

            <div className="flex justify-between items-center">

                <div>
                    <p className="text-slate-400 text-sm">
                        Total Projects
                    </p>

                    <h3 className="text-3xl font-bold mt-4">
                        {projects.length}
                    </h3>
                </div>

                <div className="w-14 h-14 rounded-2xl bg-purple-500/15 text-purple-400 flex items-center justify-center text-2xl">
                    📁
                </div>

            </div>

            <p className="text-xs text-slate-500 mt-5">
                Workspace statistics
            </p>

        </div>


        {/* TOTAL TASKS */}

        <div className="group bg-[#111c30] border border-slate-800 rounded-2xl p-6 hover:border-blue-500/50 hover:-translate-y-1 transition-all duration-300">

            <div className="flex justify-between items-center">

                <div>
                    <p className="text-slate-400 text-sm">
                        Total Tasks
                    </p>

                    <h3 className="text-3xl font-bold mt-4">
                        {totalTasks}
                    </h3>
                </div>

                <div className="w-14 h-14 rounded-2xl bg-blue-500/15 text-blue-400 flex items-center justify-center text-2xl">
                    📋
                </div>

            </div>

            <p className="text-xs text-slate-500 mt-5">
                Workspace statistics
            </p>

        </div>


        {/* COMPLETED TASKS */}

        <div className="group bg-[#111c30] border border-slate-800 rounded-2xl p-6 hover:border-emerald-500/50 hover:-translate-y-1 transition-all duration-300">

            <div className="flex justify-between items-center">

                <div>
                    <p className="text-slate-400 text-sm">
                        Completed Tasks
                    </p>

                    <h3 className="text-3xl font-bold mt-4 text-emerald-400">
                        {completedTasks}
                    </h3>
                </div>

                <div className="w-14 h-14 rounded-2xl bg-emerald-500/15 text-emerald-400 flex items-center justify-center text-2xl">
                    ✓
                </div>

            </div>

            <p className="text-xs text-slate-500 mt-5">
                Successfully finished
            </p>

        </div>


        {/* PENDING TASKS */}

        <div className="group bg-[#111c30] border border-slate-800 rounded-2xl p-6 hover:border-amber-500/50 hover:-translate-y-1 transition-all duration-300">

            <div className="flex justify-between items-center">

                <div>
                    <p className="text-slate-400 text-sm">
                        Pending Tasks
                    </p>

                    <h3 className="text-3xl font-bold mt-4 text-amber-400">
                        {pendingTasks}
                    </h3>
                </div>

                <div className="w-14 h-14 rounded-2xl bg-amber-500/15 text-amber-400 flex items-center justify-center text-2xl">
                    ⏳
                </div>

            </div>

            <p className="text-xs text-slate-500 mt-5">
                Tasks awaiting completion
            </p>

        </div>

    </div>


   
{/* ==========================================
    OVERALL PRODUCTIVITY
========================================== */}

<section className="grid grid-cols-1 xl:grid-cols-3 gap-6 mb-10">

    {/* PRODUCTIVITY CARD */}

    <div className="xl:col-span-2 bg-gradient-to-br from-[#171D38] to-[#111c30] border border-purple-500/20 rounded-3xl p-7">

        <div className="flex justify-between items-center mb-7">

            <div>
                <h2 className="text-xl font-bold">
                    Overall Productivity
                </h2>

                <p className="text-slate-400 text-sm mt-2">
                    Your completed task percentage
                </p>
            </div>

            <div className="w-12 h-12 rounded-xl bg-purple-500/15 flex items-center justify-center text-2xl">
                📈
            </div>

        </div>

        <div className="flex items-end justify-between mb-4">

            <div>
                <h3 className="text-5xl font-bold text-purple-400">
                    {productivity}%
                </h3>

                <p className="text-slate-400 text-sm mt-2">
                    {completedTasks} out of {totalTasks} tasks completed
                </p>
            </div>

            <div className="text-right">
                <p className="text-emerald-400 text-sm font-semibold">
                    {completedTasks} Completed
                </p>

                <p className="text-amber-400 text-sm mt-2">
                    {pendingTasks} Pending
                </p>
            </div>

        </div>

        <div className="h-3 bg-slate-800 rounded-full overflow-hidden">

            <div
                className="h-full bg-gradient-to-r from-purple-500 via-violet-500 to-blue-500 rounded-full transition-all duration-1000"
                style={{
                    width: `${productivity}%`
                }}
            />

        </div>

        <div className="flex justify-between mt-4 text-xs text-slate-500">

            <span>0% Started</span>

            <span>100% Completed</span>

        </div>

    </div>


    {/* QUICK SUMMARY */}

    <div className="bg-[#111c30] border border-slate-800 rounded-3xl p-7">

        <h2 className="text-xl font-bold">
            Quick Summary
        </h2>

        <p className="text-slate-400 text-sm mt-2 mb-7">
            Your workspace at a glance
        </p>

        <div className="space-y-6">

            <div className="flex items-center justify-between">

                <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-purple-500/15 rounded-xl flex items-center justify-center">
                        📁
                    </div>

                    <span className="text-sm text-slate-300">
                        Active Projects
                    </span>
                </div>

                <span className="font-bold text-white">
                    {projects.length}
                </span>

            </div>

            <div className="flex items-center justify-between">

                <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-blue-500/15 rounded-xl flex items-center justify-center">
                        📋
                    </div>

                    <span className="text-sm text-slate-300">
                        Total Tasks
                    </span>
                </div>

                <span className="font-bold text-white">
                    {totalTasks}
                </span>

            </div>

            <div className="flex items-center justify-between">

                <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-emerald-500/15 rounded-xl flex items-center justify-center">
                        ✓
                    </div>

                    <span className="text-sm text-slate-300">
                        Completed
                    </span>
                </div>

                <span className="font-bold text-emerald-400">
                    {completedTasks}
                </span>

            </div>

            <div className="flex items-center justify-between">

                <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-amber-500/15 rounded-xl flex items-center justify-center">
                        ◷
                    </div>

                    <span className="text-sm text-slate-300">
                        Remaining
                    </span>
                </div>

                <span className="font-bold text-amber-400">
                    {pendingTasks}
                </span>

            </div>

        </div>

    </div>

</section>


{/* ==========================================
    PROJECT SECTION
========================================== */}

<section className="mb-10">

    {/* PROJECT HEADER */}

    <div className="flex flex-wrap justify-between items-center gap-4 mb-7">

        <div>
            <h2 className="text-2xl font-bold">
                My Projects
            </h2>

            <p className="text-slate-400 text-sm mt-2">
                Manage and track all your projects
            </p>
        </div>

        <button
            onClick={() => setShowForm(true)}
            className="bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-500 hover:to-blue-500 px-5 py-3 rounded-xl font-semibold shadow-lg shadow-purple-900/20 transition-all hover:-translate-y-1"
        >
            + New Project
        </button>

    </div>


    {/* SUCCESS / ERROR MESSAGE */}

    {message && (

        <div className="mb-6 p-4 rounded-xl bg-purple-500/10 border border-purple-500/20 text-purple-300 text-sm">
            {message}
        </div>

    )}


    {/* CREATE PROJECT FORM */}

    {showForm && (

        <form
            onSubmit={createProject}
            className="bg-[#111c30] border border-purple-500/30 rounded-2xl p-6 mb-8 space-y-5 shadow-xl"
        >

            <div className="flex justify-between items-center">

                <h3 className="text-xl font-bold">
                    Create New Project
                </h3>

                <button
                    type="button"
                    onClick={() => setShowForm(false)}
                    className="text-slate-400 hover:text-white text-xl"
                >
                    ✕
                </button>

            </div>

            <div>
                <label className="text-sm text-slate-300 block mb-2">
                    Project Title
                </label>

                <input
                    type="text"
                    placeholder="Enter project title"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    required
                    className="w-full bg-[#0B1220] border border-slate-700 rounded-xl px-4 py-3 outline-none focus:border-purple-500 transition"
                />
            </div>

            <div>
                <label className="text-sm text-slate-300 block mb-2">
                    Project Description
                </label>

                <textarea
                    placeholder="Describe your project..."
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    rows={4}
                    className="w-full bg-[#0B1220] border border-slate-700 rounded-xl px-4 py-3 outline-none focus:border-purple-500 transition resize-none"
                />
            </div>

            <div className="flex flex-wrap gap-3">

                <button
                    type="submit"
                    className="bg-purple-600 hover:bg-purple-700 px-6 py-3 rounded-xl font-semibold"
                >
                    Create Project
                </button>

                <button
                    type="button"
                    onClick={() => setShowForm(false)}
                    className="bg-slate-700 hover:bg-slate-600 px-6 py-3 rounded-xl"
                >
                    Cancel
                </button>

            </div>

        </form>

    )}


    {/* LOADING */}

    {loading ? (

        <div className="bg-[#111c30] rounded-2xl p-12 text-center border border-slate-800">
            <p className="text-slate-400">
                Loading your projects...
            </p>
        </div>

    ) : projects.length === 0 ? (

        /* EMPTY STATE */

        <div className="bg-[#111c30] border border-dashed border-slate-700 rounded-3xl p-12 text-center">

            <div className="text-6xl mb-5">
                📂
            </div>

            <h3 className="text-xl font-bold">
                No Projects Yet
            </h3>

            <p className="text-slate-400 mt-3">
                Create your first project and start organizing your work.
            </p>

            <button
                onClick={() => setShowForm(true)}
                className="mt-6 bg-purple-600 hover:bg-purple-700 px-6 py-3 rounded-xl font-semibold"
            >
                + Create Your First Project
            </button>

        </div>

    ) : (

        /* PROJECT CARDS */

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">

            {projects.map((project, index) => {

                const projectTotal = Number(project.total_tasks || 0);

                const projectCompleted = Number(
                    project.completed_tasks || 0
                );

                const progress = projectTotal
                    ? Math.round(
                        (projectCompleted / projectTotal) * 100
                    )
                    : 0;

                return (

                    <div
                        key={project.id}
                        className="group relative bg-[#111c30] border border-slate-800 rounded-3xl p-6 hover:border-purple-500/50 hover:-translate-y-2 transition-all duration-300 shadow-xl shadow-black/10"
                    >

                        {/* TOP DECORATION */}

                        <div className={`absolute top-0 left-6 right-6 h-1 rounded-b-full ${
                            index % 3 === 0
                                ? 'bg-purple-500'
                                : index % 3 === 1
                                    ? 'bg-blue-500'
                                    : 'bg-emerald-500'
                        }`} />

                        {/* PROJECT TITLE */}

                        <div className="flex justify-between items-start mt-3">

                            <div className="w-12 h-12 rounded-2xl bg-purple-500/15 flex items-center justify-center text-2xl">
                                📁
                            </div>

                            <span className={`text-xs px-3 py-1.5 rounded-full ${
                                progress === 100 && projectTotal > 0
                                    ? 'bg-emerald-500/15 text-emerald-400'
                                    : 'bg-blue-500/15 text-blue-400'
                            }`}>
                                {progress === 100 && projectTotal > 0
                                    ? 'Completed'
                                    : 'Active'}
                            </span>

                        </div>

                        <h3 className="text-xl font-bold mt-5 group-hover:text-purple-300 transition-colors">
                            {project.title}
                        </h3>

                        <p className="text-slate-400 text-sm mt-2 min-h-10 line-clamp-2">
                            {project.description || 'No description provided'}
                        </p>


                        {/* PROGRESS */}

                        <div className="mt-7">

                            <div className="flex justify-between items-center mb-3">

                                <span className="text-sm text-slate-400">
                                    Project Progress
                                </span>

                                <span className="text-sm font-bold text-purple-400">
                                    {progress}%
                                </span>

                            </div>

                            <div className="h-2.5 bg-slate-800 rounded-full overflow-hidden">

                                <div
                                    className="h-full bg-gradient-to-r from-purple-500 to-blue-500 rounded-full transition-all duration-700"
                                    style={{
                                        width: `${progress}%`
                                    }}
                                />

                            </div>

                        </div>


                        {/* TASK STATISTICS */}

                        <div className="grid grid-cols-2 gap-3 mt-6">

                            <div className="bg-[#0B1220] rounded-xl p-3">

                                <p className="text-xs text-slate-500">
                                    Total Tasks
                                </p>

                                <p className="text-xl font-bold mt-1">
                                    {projectTotal}
                                </p>

                            </div>

                            <div className="bg-[#0B1220] rounded-xl p-3">

                                <p className="text-xs text-slate-500">
                                    Completed
                                </p>

                                <p className="text-xl font-bold text-emerald-400 mt-1">
                                    {projectCompleted}
                                </p>

                            </div>

                        </div>


                        {/* ACTION BUTTONS */}

                        <button
                            onClick={() => navigate(`/projects/${project.id}/tasks`)}
                            className="mt-6 w-full bg-purple-600 hover:bg-purple-700 py-3 rounded-xl font-semibold transition"
                        >
                            Manage Tasks →
                        </button>

                        <button
                            onClick={() => navigate(`/projects/${project.id}/workflow`)}
                            className="mt-3 w-full bg-[#202B40] hover:bg-[#2C3B55] border border-slate-700 py-3 rounded-xl font-semibold transition"
                        >
                            ◈ View Workflow Diagram
                        </button>

                    </div>

                );

            })}

        </div>

    )}

</section>


{/* ==========================================
    FOOTER
========================================== */}

<footer className="border-t border-slate-800 pt-7 mt-12 flex flex-wrap justify-between items-center gap-4">

    <div>
        <h3 className="font-bold text-lg">
            ◈ TaskFlow
        </h3>

        <p className="text-xs text-slate-500 mt-1">
            Organize. Track. Achieve.
        </p>
    </div>

    <p className="text-xs text-slate-600">
        © 2026 TaskFlow. All rights reserved.
    </p>

    <button
        onClick={() => window.scrollTo({
            top: 0,
            behavior: 'smooth'
        })}
        className="text-sm text-purple-400 hover:text-purple-300"
    >
        Back to Top ↑
    </button>

</footer>

</main>


        </div>
    );
}

export default Dashboard;
