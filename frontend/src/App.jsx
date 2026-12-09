
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';

import Register from './pages/Register';
import Login from './pages/Login';
import Dashboard from './pages/Dashboard';
import Tasks from './pages/Tasks';
import Workflow from './pages/Workflow';
import Calendar from './pages/Calendar';
import Landing from './pages/Landing';
import Settings from './pages/Settings';

import { NotificationProvider } from './components/Notifications';

function App() {
    return (
        <NotificationProvider>
            <BrowserRouter>
                <Routes>
                    <Route path="/" element={<Navigate to="/register" />} />

                    <Route path="/register" element={<Register />} />
                    <Route path="/login" element={<Login />} />

                    <Route path="/dashboard" element={<Dashboard />} />

                    <Route
                        path="/projects/:projectId/tasks"
                        element={<Tasks />}
                    />

                    <Route
                        path="/projects/:projectId/workflow"
                        element={<Workflow />}
                    />

                    <Route
                        path="/calendar"
                        element={<Calendar />}
                    />
                     <Route
                        path="/landing"
                        element={<Landing />}
                    />
                    <Route path="/settings" element={<Settings />} />
                </Routes>
            </BrowserRouter>
        </NotificationProvider>
    );
}

export default App;
