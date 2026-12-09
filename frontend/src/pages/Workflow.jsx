
import {
    useEffect,
    useState,
    useMemo,
    useCallback
} from 'react';

import {
    useNavigate,
    useParams
} from 'react-router-dom';

import {
    ReactFlow,
    Background,
    Controls,
    MiniMap,
    Handle,
    Position,
    MarkerType
} from '@xyflow/react';

import '@xyflow/react/dist/style.css';

// ==========================================
// TASK NODE
// ==========================================


function WorkflowNode({ data }) {
    const colors = {
        todo: {
            border: 'border-blue-500/50',
            badge: 'bg-blue-500/20 text-blue-300',
            dot: 'bg-blue-400'
        },
        in_progress: {
            border: 'border-amber-500/50',
            badge: 'bg-amber-500/20 text-amber-300',
            dot: 'bg-amber-400'
        },
        completed: {
            border: 'border-emerald-500/50',
            badge: 'bg-emerald-500/20 text-emerald-300',
            dot: 'bg-emerald-400'
        }
    };

    const theme = colors[data.task?.status] || colors.todo;

    return (
        <div
            onClick={data.onClick}
            className={`w-[250px] rounded-2xl border ${theme.border}
            bg-[#111c30] shadow-xl shadow-black/30
            hover:-translate-y-1 hover:shadow-purple-900/30
            transition-all duration-300 cursor-pointer`}
        >
            <Handle
                type="target"
                position={Position.Top}
                className="!w-3 !h-3 !bg-purple-400 !border-2 !border-[#111c30]"
            />

            <div className="p-4">

                <div className="flex justify-between items-center mb-3">

                    <span className="text-xs text-slate-500 font-semibold">
                        TASK #{data.id}
                    </span>

                    <span className={`w-2.5 h-2.5 rounded-full ${theme.dot}`} />

                </div>

                <h3 className="text-white font-bold text-base">
                    {data.title}
                </h3>

                <p className="text-xs text-slate-400 mt-2 line-clamp-2">
                    {data.description || 'No description available'}
                </p>

                <div className="flex justify-between items-center mt-4">

                    <span className={`text-xs px-3 py-1 rounded-full ${theme.badge}`}>
                        {data.task?.status?.replace('_', ' ') || 'To Do'}
                    </span>

                    <span className="text-xs text-slate-400">
                        {data.priority || 'Normal'}
                    </span>

                </div>

                {data.deadline && (
                    <p className="text-xs text-slate-500 mt-3">
                        📅 {String(data.deadline).slice(0, 10)}
                    </p>
                )}

            </div>

            <Handle
                type="source"
                position={Position.Bottom}
                className="!w-3 !h-3 !bg-purple-400 !border-2 !border-[#111c30]"
            />
        </div>
    );
}

// ==========================================
// ROOT PROJECT NODE
// ==========================================


function RootNode({ data }) {
    return (
        <div className="min-w-[280px] px-8 py-6 rounded-2xl
            bg-gradient-to-r from-violet-700 via-purple-700 to-blue-600
            border border-purple-400/40
            shadow-2xl shadow-purple-900/40 text-center">

            <Handle
                type="source"
                position={Position.Bottom}
                className="!w-3 !h-3 !bg-purple-300"
            />

            <div className="text-3xl mb-2">◈</div>

            <h2 className="text-white text-xl font-bold">
                {data.title}
            </h2>

            <p className="text-purple-100 text-xs mt-2">
                INTERACTIVE PROJECT WORKFLOW
            </p>

        </div>
    );
}

// ==========================================
// REGISTER NODE TYPES
// ==========================================

// ==========================================
// STATUS NODE
// ==========================================

function StatusNode({ data }) {
    return (
        <div className={`min-w-[220px] px-5 py-5 rounded-2xl border shadow-xl ${data.style}`}>

            <Handle
                type="target"
                position={Position.Top}
                className="!bg-white !w-3 !h-3"
            />

            <Handle
                type="source"
                position={Position.Bottom}
                className="!bg-white !w-3 !h-3"
            />

            <div className="flex justify-between items-center">

                <div>
                    <h3 className="font-bold text-white text-base">
                        {data.title}
                    </h3>

                    <p className="text-xs text-white/60 mt-1">
                        {data.subtitle}
                    </p>
                </div>

                <span className="text-2xl">
                    {data.icon}
                </span>

            </div>

            <div className="text-4xl font-bold text-white mt-4">
                {data.count}
            </div>

            <p className="text-xs text-white/60 mt-1">
                Tasks in this stage
            </p>

        </div>
    );
}



const nodeTypes = {
    root: RootNode,
    status: StatusNode,
    task: WorkflowNode
};

// ==========================================
// MAIN WORKFLOW COMPONENT
// ==========================================

function Workflow() {

    const { projectId } = useParams();
    const navigate = useNavigate();

    const token = localStorage.getItem('token');

    // STATES
    const [tasks, setTasks] = useState([]);
    const [loading, setLoading] = useState(true);
    const [refreshing, setRefreshing] = useState(false);
    const [message, setMessage] = useState('');
    const [selectedTask, setSelectedTask] = useState(null);

    // ======================================
    // FETCH TASKS
    // ======================================

    const fetchTasks = async (refresh = false) => {

        if (refresh) {
            setRefreshing(true);
        } else {
            setLoading(true);
        }

        setMessage('');

        try {

            const response = await fetch(
                `http://localhost:5000/api/tasks/project/${projectId}`,
                {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }
            );

            if (response.status === 401) {

                localStorage.removeItem('token');
                localStorage.removeItem('user');

                navigate('/login');
                return;
            }

            const data = await response.json();

            if (!response.ok) {
                throw new Error(
                    data.message || 'Failed to load tasks'
                );
            }

            setTasks(
                Array.isArray(data.tasks)
                    ? data.tasks
                    : []
            );

        } catch (error) {

            setMessage(
                error.message || 'Unable to load tasks'
            );

        } finally {

            setLoading(false);
            setRefreshing(false);

        }
    };

    // ======================================
    // INITIAL FETCH
    // ======================================

    useEffect(() => {

        if (!token) {
            navigate('/login');
            return;
        }

        fetchTasks();

    }, [projectId, token]);

    // ======================================
    // GROUP TASKS
    // ======================================

    const todo = tasks.filter(
        task => task.status === 'todo'
    );

    const progress = tasks.filter(
        task => task.status === 'in_progress'
    );

    const completed = tasks.filter(
        task => task.status === 'completed'
    );

    // ======================================
    // STATISTICS
    // ======================================

    const totalTasks = tasks.length;

    const completion = totalTasks
        ? Math.round(
            (completed.length / totalTasks) * 100
        )
        : 0;

    // ======================================
    // TASK CLICK
    // ======================================

    const onNodeClick = useCallback(
        (event, node) => {

            if (node.data.task) {
                setSelectedTask(node.data.task);
            }

        },
        []
    );

    // ======================================
    // CREATE WORKFLOW NODES
    // ======================================

    
const nodes = useMemo(() => {
    const result = [];

    // ROOT NODE
    result.push({
        id: 'root',
        type: 'root',
        position: { x: 650, y: 0 },
        data: {
            title: `Project #${projectId}`
        },
        draggable: false
    });

    const branches = [
        {
            id: 'todo',
            title: 'To Do',
            subtitle: 'Waiting to start',
            icon: '📋',
            tasks: todo,
            x: 100,
            color: '#3B82F6',
            style: 'bg-blue-600/20 border-blue-500'
        },
        {
            id: 'progress',
            title: 'In Progress',
            subtitle: 'Currently working',
            icon: '⚡',
            tasks: progress,
            x: 650,
            color: '#F59E0B',
            style: 'bg-amber-600/20 border-amber-500'
        },
        {
            id: 'completed',
            title: 'Completed',
            subtitle: 'Successfully finished',
            icon: '✓',
            tasks: completed,
            x: 1200,
            color: '#10B981',
            style: 'bg-emerald-600/20 border-emerald-500'
        }
    ];

    branches.forEach(branch => {
        result.push({
            id: `status-${branch.id}`,
            type: 'status',
            position: {
                x: branch.x,
                y: 280
            },
            data: {
                title: branch.title,
                subtitle: branch.subtitle,
                icon: branch.icon,
                count: branch.tasks.length,
                style: branch.style
            },
            draggable: false
        });

        branch.tasks.forEach((task, index) => {
            result.push({
                id: `task-${task.id}`,
                type: 'task',
                position: {
    x: branch.x - 15,
    y: 500 + index * 240
},
                data: {
                    id: task.id,
                    title: task.title,
                    description: task.description,
                    priority: task.priority,
                    deadline: task.deadline,
                    color: branch.style,
                    task
                }
            });
        });
    });

    return result;
}, [tasks, projectId]);



    // ======================================
    // CREATE WORKFLOW CONNECTIONS
    // ======================================

    const edges = useMemo(() => {

        const result = [];

        const branches = [

            {
                id: 'todo',
                tasks: todo,
                color: '#3B82F6'
            },

            {
                id: 'progress',
                tasks: progress,
                color: '#F59E0B'
            },

            {
                id: 'completed',
                tasks: completed,
                color: '#10B981'
            }

        ];

        branches.forEach(branch => {

            // ROOT TO STATUS

            result.push({

                id: `root-${branch.id}`,

                source: 'root',

                target: `status-${branch.id}`,

                type: 'smoothstep',

                animated: true,

                style: {
                    stroke: branch.color,
                    strokeWidth: 3
                }

            });

            // STATUS TO TASK

            branch.tasks.forEach(task => {

                result.push({

                    id: `edge-${branch.id}-${task.id}`,

                    source: `status-${branch.id}`,

                    target: `task-${task.id}`,

                    type: 'smoothstep',

                    animated: true,

                    style: {
                        stroke: branch.color,
                        strokeWidth: 2
                    },

                    markerEnd: {
                        type: MarkerType.ArrowClosed,
                        color: branch.color
                    }

                });

            });

        });

        return result;

    }, [tasks]);

    // ======================================
    // PAGE UI
    // ======================================

    return (

        <div className="min-h-screen bg-[#080D19] text-white p-5 md:p-8">

            {/* HEADER */}

            <div className="flex flex-wrap justify-between items-center gap-5 mb-8">

                <div>

                    <button
                        onClick={() => navigate('/dashboard')}
                        className="text-slate-400 hover:text-white mb-4"
                    >
                        ← Back to Dashboard
                    </button>

                    <h1 className="text-3xl md:text-4xl font-bold">
                        Visual Workflow
                    </h1>

                    <p className="text-slate-400 mt-2">
                        Interactive Project Tree · Project #{projectId}
                    </p>

                </div>

                <div className="flex gap-3">

                    <button
                        onClick={() => navigate(`/projects/${projectId}/tasks`)}
                        className="bg-slate-800 border border-slate-700 px-5 py-3 rounded-xl hover:bg-slate-700"
                    >
                        Manage Tasks
                    </button>

                    <button
                        onClick={() => fetchTasks(true)}
                        disabled={refreshing || loading}
                        className="bg-gradient-to-r from-purple-600 to-blue-600 px-5 py-3 rounded-xl disabled:opacity-50"
                    >
                        {refreshing ? 'Refreshing...' : '↻ Refresh'}
                    </button>

                </div>

            </div>

            {/* ERROR MESSAGE */}

            {message && (
                <div className="bg-red-500/10 border border-red-500/30 text-red-400 p-4 rounded-xl mb-6">
                    {message}
                </div>
            )}

            {loading ? (

                <div className="h-[500px] flex items-center justify-center">
                    <p className="text-slate-400">
                        Loading workflow...
                    </p>
                </div>

            ) : (

                <>

                    {/* STATISTICS */}

                    <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-7">

                        {[
                            {
                                title: 'Total Tasks',
                                value: totalTasks,
                                color: 'text-white'
                            },
                            {
                                title: 'To Do',
                                value: todo.length,
                                color: 'text-blue-400'
                            },
                            {
                                title: 'In Progress',
                                value: progress.length,
                                color: 'text-amber-400'
                            },
                            {
                                title: 'Completed',
                                value: completed.length,
                                color: 'text-emerald-400'
                            }
                        ].map(item => (

                            <div
                                key={item.title}
                                className="bg-[#111c30] border border-slate-800 rounded-2xl p-5"
                            >

                                <p className="text-slate-400 text-sm">
                                    {item.title}
                                </p>

                                <h2 className={`text-3xl font-bold mt-3 ${item.color}`}>
                                    {item.value}
                                </h2>

                            </div>

                        ))}

                    </div>

                    {/* PROJECT PROGRESS */}

                    <div className="bg-gradient-to-r from-purple-950/50 to-blue-950/50 border border-purple-500/20 rounded-2xl p-6 mb-7">

                        <div className="flex justify-between items-center mb-4">

                            <div>
                                <h2 className="text-lg font-bold">
                                    Overall Project Progress
                                </h2>

                                <p className="text-slate-400 text-sm mt-1">
                                    Completed tasks percentage
                                </p>
                            </div>

                            <span className="text-3xl font-bold text-purple-400">
                                {completion}%
                            </span>

                        </div>

                        <div className="h-3 bg-slate-800 rounded-full overflow-hidden">

                            <div
                                className="h-full bg-gradient-to-r from-purple-500 to-blue-500 rounded-full transition-all duration-700"
                                style={{
                                    width: `${completion}%`
                                }}
                            />

                        </div>

                        <p className="text-slate-400 text-sm mt-3">
                            {completed.length} of {totalTasks} tasks completed
                        </p>

                    </div>

                    {/* DIAGRAM HEADING */}

                    <div className="mb-5">

                        <h2 className="text-2xl font-bold">
                            Project Workflow Tree
                        </h2>

                        <p className="text-slate-400 text-sm mt-1">
                            Explore and interact with your project tasks
                        </p>

                    </div>

                    {/* DIAGRAM */}

                    {totalTasks === 0 ? (

                        <div className="h-[400px] flex flex-col items-center justify-center bg-[#111c30] border border-dashed border-slate-700 rounded-2xl">

                            <div className="text-5xl mb-4">
                                📂
                            </div>

                            <h3 className="text-xl font-bold">
                                No tasks available
                            </h3>

                            <p className="text-slate-400 mt-2">
                                Create your first task to build the workflow.
                            </p>

                            <button
                                onClick={() => navigate(`/projects/${projectId}/tasks`)}
                                className="mt-5 bg-purple-600 px-6 py-3 rounded-xl"
                            >
                                + Create Task
                            </button>

                        </div>

                    ) : (

                       <div
    className="w-full rounded-2xl overflow-hidden border border-slate-700"
    style={{
        height: '850px',
        background: '#080D19'
    }}
>

                            <ReactFlow
    key={projectId}
    nodes={nodes}
    edges={edges}
    nodeTypes={nodeTypes}
    onNodeClick={onNodeClick}
fitView
fitViewOptions={{
    padding: 0.3,
    minZoom: 0.2,
    maxZoom: 0.9,
    includeHiddenNodes: true
}}
    minZoom={0.1}
    maxZoom={2}
    nodesDraggable
    nodesConnectable={false}
    elementsSelectable
    defaultEdgeOptions={{
        type: 'smoothstep'
    }}
>

                                <Background
                                    color="#475569"
                                    gap={25}
                                    size={1}
                                    variant="dots"
                                />

                                <Controls />

                                <MiniMap
                                    nodeColor={(node) => {

                                        if (node.type === 'root') {
                                            return '#8B5CF6';
                                        }

                                        if (node.id.includes('todo')) {
                                            return '#3B82F6';
                                        }

                                        if (node.id.includes('progress')) {
                                            return '#F59E0B';
                                        }

                                        if (node.id.includes('completed')) {
                                            return '#10B981';
                                        }

                                        return '#64748B';

                                    }}
                                    maskColor="rgba(8,13,25,0.7)"
                                />

                            </ReactFlow>

                        </div>

                    )}

                    {/* FOOTER */}

                    <div className="mt-8 pt-6 border-t border-slate-800 flex justify-between items-center flex-wrap gap-4">

                        <p className="text-slate-500 text-sm">
                            TaskFlow · Visual Project Management
                        </p>

                        <button
                            onClick={() => navigate('/dashboard')}
                            className="text-slate-400 hover:text-white text-sm"
                        >
                            ← Return to Dashboard
                        </button>

                    </div>

                </>

            )}

            {/* TASK DETAILS MODAL */}

            {selectedTask && (

                <div
                    className="fixed inset-0 z-50 bg-black/70 flex items-center justify-center p-4"
                    onClick={() => setSelectedTask(null)}
                >

                    <div
                        className="bg-[#111c30] border border-slate-700 rounded-2xl p-6 max-w-lg w-full shadow-2xl"
                        onClick={e => e.stopPropagation()}
                    >

                        <div className="flex justify-between items-center mb-5">

                            <h2 className="text-xl font-bold">
                                Task Details
                            </h2>

                            <button
                                onClick={() => setSelectedTask(null)}
                                className="text-slate-400 text-xl"
                            >
                                ✕
                            </button>

                        </div>

                        <h3 className="text-lg font-semibold">
                            {selectedTask.title}
                        </h3>

                        <p className="text-slate-400 mt-3">
                            {selectedTask.description || 'No description provided'}
                        </p>

                        <div className="mt-5 space-y-3 text-sm">

                            <p>
                                <span className="text-slate-400">Task ID: </span>
                                {selectedTask.id}
                            </p>

                            <p>
                                <span className="text-slate-400">Status: </span>
                                {selectedTask.status}
                            </p>

                            <p>
                                <span className="text-slate-400">Priority: </span>
                                {selectedTask.priority || 'Not specified'}
                            </p>

                            <p>
                                <span className="text-slate-400">Deadline: </span>
                                {selectedTask.deadline
                                    ? String(selectedTask.deadline).slice(0, 10)
                                    : 'Not specified'}
                            </p>

                            <p>
                                <span className="text-slate-400">Estimated Hours: </span>
                                {selectedTask.estimated_hours || 'Not specified'}
                            </p>

                        </div>

                        <button
                            onClick={() => {
                                setSelectedTask(null);
                                navigate(`/projects/${projectId}/tasks`);
                            }}
                            className="mt-6 w-full bg-purple-600 hover:bg-purple-700 py-3 rounded-xl"
                        >
                            Manage This Task
                        </button>

                    </div>

                </div>

            )}

        </div>
    );
}

export default Workflow;
