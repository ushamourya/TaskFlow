
import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';

function Tasks() {
    const { projectId } = useParams();
    const navigate = useNavigate();

    const token = localStorage.getItem('token');

    const [tasks, setTasks] = useState([]);
    const [title, setTitle] = useState('');
    const [description, setDescription] = useState('');
    const [priority, setPriority] = useState('medium');
    const [deadline, setDeadline] = useState('');
    const [estimatedHours, setEstimatedHours] = useState('1');
    const [message, setMessage] = useState('');

    const fetchTasks = async () => {
        try {
            const response = await fetch(
                `http://localhost:5000/api/tasks/project/${projectId}`,
                {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }
            );

            const data = await response.json();

            if (response.status === 401) {
                navigate('/login');
                return;
            }

            if (response.ok) setTasks(data.tasks);
            else setMessage(data.message || 'Failed to load tasks');
        } catch {
            setMessage('Unable to connect to server');
        }
    };

    useEffect(() => {
        if (!token) {
            navigate('/login');
            return;
        }

        fetchTasks();
    }, [projectId]);

    const addTask = async (e) => {
        e.preventDefault();

        try {
            const response = await fetch(
                `http://localhost:5000/api/tasks/project/${projectId}`,
                {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json',
                        Authorization: `Bearer ${token}`
                    },
                    body: JSON.stringify({
                        title,
                        description,
                        priority,
                        deadline: deadline || null,
                        estimated_hours: Number(estimatedHours)
                    })
                }
            );

            const data = await response.json();

            if (!response.ok) {
                setMessage(data.message || 'Failed to add task');
                return;
            }

            setTitle('');
            setDescription('');
            setDeadline('');
            setEstimatedHours('1');
            setPriority('medium');
            setMessage('Task created successfully!');

            fetchTasks();
        } catch {
            setMessage('Unable to create task');
        }
    };

    const updateStatus = async (id, status) => {
        const response = await fetch(
            `http://localhost:5000/api/tasks/${id}`,
            {
                method: 'PATCH',
                headers: {
                    'Content-Type': 'application/json',
                    Authorization: `Bearer ${token}`
                },
                body: JSON.stringify({ status })
            }
        );

        if (response.ok) fetchTasks();
        else setMessage('Failed to update task');
    };

    const deleteTask = async (id) => {
        if (!window.confirm('Delete this task?')) return;

        const response = await fetch(
            `http://localhost:5000/api/tasks/${id}`,
            {
                method: 'DELETE',
                headers: {
                    Authorization: `Bearer ${token}`
                }
            }
        );

        if (response.ok) fetchTasks();
        else setMessage('Failed to delete task');
    };

    const priorityColor = {
        low: 'text-green-400',
        medium: 'text-yellow-400',
        high: 'text-red-400'
    };

    return (
        <div className="min-h-screen bg-slate-950 text-white p-6 md:p-10">
            <div className="max-w-5xl mx-auto">

                <button
                    onClick={() => navigate('/dashboard')}
                    className="text-blue-400 mb-6"
                >
                    ← Back to Dashboard
                </button>

                <h1 className="text-3xl font-bold mb-2">
                    Project Tasks
                </h1>

                <p className="text-slate-400 mb-8">
                    Organize and track your project work.
                </p>

                <form
                    onSubmit={addTask}
                    className="bg-slate-900 p-6 rounded-xl border border-slate-800 space-y-4 mb-8"
                >
                    <h2 className="text-xl font-semibold">
                        Create New Task
                    </h2>

                    <input
                        value={title}
                        onChange={e => setTitle(e.target.value)}
                        placeholder="Task title"
                        required
                        className="w-full p-3 rounded-lg bg-slate-800 border border-slate-700"
                    />

                    <textarea
                        value={description}
                        onChange={e => setDescription(e.target.value)}
                        placeholder="Task description"
                        className="w-full p-3 rounded-lg bg-slate-800 border border-slate-700"
                    />

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                        <select
                            value={priority}
                            onChange={e => setPriority(e.target.value)}
                            className="p-3 rounded-lg bg-slate-800"
                        >
                            <option value="low">Low Priority</option>
                            <option value="medium">Medium Priority</option>
                            <option value="high">High Priority</option>
                        </select>

                        <input
                            type="date"
                            value={deadline}
                            onChange={e => setDeadline(e.target.value)}
                            className="p-3 rounded-lg bg-slate-800"
                        />

                        <input
                            type="number"
                            min="0"
                            step="0.5"
                            value={estimatedHours}
                            onChange={e => setEstimatedHours(e.target.value)}
                            placeholder="Estimated hours"
                            className="p-3 rounded-lg bg-slate-800"
                        />
                    </div>

                    <button className="bg-blue-600 px-5 py-3 rounded-lg">
                        + Add Task
                    </button>
                </form>

                {message && (
                    <p className="text-blue-400 mb-5">{message}</p>
                )}

                <div className="space-y-4">
                    {tasks.map(task => (
                        <div
                            key={task.id}
                            className="bg-slate-900 p-5 rounded-xl border border-slate-800 flex flex-col md:flex-row md:items-center justify-between gap-4"
                        >
                            <div>
                                <h3 className="font-semibold text-lg">
                                    {task.title}
                                </h3>

                                <p className="text-slate-400 text-sm mt-1">
                                    {task.description}
                                </p>

                                <div className="flex gap-4 mt-3 text-sm">
                                    <span className={priorityColor[task.priority]}>
                                        {task.priority} priority
                                    </span>

                                    <span className="text-slate-400">
                                        {task.deadline || 'No deadline'}
                                    </span>
                                </div>
                            </div>

                            <div className="flex flex-wrap items-center gap-3">
                                <select
                                    value={task.status}
                                    onChange={e => updateStatus(task.id, e.target.value)}
                                    className="bg-slate-800 p-2 rounded-lg"
                                >
                                    <option value="todo">To Do</option>
                                    <option value="in_progress">In Progress</option>
                                    <option value="completed">Completed</option>
                                </select>

                                <button
                                    onClick={() => deleteTask(task.id)}
                                    className="text-red-400"
                                >
                                    Delete
                                </button>
                            </div>
                        </div>
                    ))}

                    {tasks.length === 0 && (
                        <p className="text-slate-400">
                            No tasks yet. Create your first task!
                        </p>
                    )}
                </div>
            </div>
        </div>
    );
}

export default Tasks;
