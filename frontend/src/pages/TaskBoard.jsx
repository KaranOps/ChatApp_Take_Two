import { useState, useEffect, useRef } from 'react';
import api from '../api';
import { useAuth } from '../context/AuthContext';
import { Plus, Clock } from 'lucide-react';

export default function TaskBoard() {
    const [tasks, setTasks] = useState([]);
    const [projects, setProjects] = useState([]);
    const { user } = useAuth();
    const [newTaskTitle, setNewTaskTitle] = useState('');
    const [selectedProject, setSelectedProject] = useState('');
    const ws = useRef(null);

    const fetchTasks = async () => {
        try {
            const response = await api.get('/tasks');
            setTasks(response.data);
        } catch (error) {
            console.error("Error fetching tasks", error);
        }
    };

    const fetchProjects = async () => {
        try {
            const response = await api.get('/projects');
            setProjects(response.data);
            if (response.data.length > 0) {
                setSelectedProject(response.data[0].id);
            }
        } catch (error) {
            console.error("Error fetching projects", error);
        }
    }

    useEffect(() => {
        fetchProjects();
        fetchTasks();

        // WebSocket Connection
        if (user?.org_id) {
            ws.current = new WebSocket(`ws://localhost:8000/ws/${user.org_id}`);

            ws.current.onopen = () => {
                console.log("Connected to WebSocket");
            };

            ws.current.onmessage = (event) => {
                console.log("New message:", event.data);
                // Simplistic approach: refetch all tasks on any update
                // In prod, you'd update local state optimistically or based on message payload
                fetchTasks();
            };

            ws.current.onclose = () => {
                console.log("Disconnected form WebSocket");
            };

            return () => {
                if (ws.current) {
                    ws.current.close();
                }
            };
        }
    }, [user]);

    const handleCreateTask = async (e) => {
        e.preventDefault();
        if (!newTaskTitle || !selectedProject) return;

        try {
            await api.post('/tasks', {
                title: newTaskTitle,
                project_id: selectedProject,
            });
            setNewTaskTitle('');
            // No need to manually refetch if WS is working, but specific UI feedback might be good
            // fetchTasks(); 
        } catch (error) {
            console.error("Error creating task", error);
        }
    };

    const createProject = async () => {
        const name = prompt("Enter project name:");
        if (name) {
            await api.post('/projects', { name });
            fetchProjects();
        }
    }

    return (
        <div className="p-8">
            <div className="flex items-center justify-between mb-8">
                <h1 className="text-2xl font-bold text-slate-800">Tasks</h1>
                <button onClick={createProject} className="px-4 py-2 text-sm font-medium text-indigo-600 bg-indigo-50 hover:bg-indigo-100 rounded-md">
                    + New Project
                </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                <div className="bg-white p-6 rounded-lg shadow-sm border border-slate-200">
                    <div className="text-sm font-medium text-slate-500 mb-1">Total Tasks</div>
                    <div className="text-3xl font-bold text-slate-800">{tasks.length}</div>
                </div>
                <div className="bg-white p-6 rounded-lg shadow-sm border border-slate-200">
                    <div className="text-sm font-medium text-slate-500 mb-1">Active Projects</div>
                    <div className="text-3xl font-bold text-slate-800">{projects.length}</div>
                </div>
            </div>

            <div className="bg-white rounded-lg shadow border border-slate-200">
                <div className="p-4 border-b border-slate-200 bg-slate-50 flex items-center justify-between">
                    <h2 className="font-semibold text-slate-700">All Tasks</h2>

                    <form onSubmit={handleCreateTask} className="flex items-center space-x-2">
                        <select
                            value={selectedProject}
                            onChange={e => setSelectedProject(e.target.value)}
                            className="text-sm border-slate-300 rounded-md shadow-sm focus:border-indigo-500 focus:ring-indigo-500"
                        >
                            <option value="" disabled>Select Project</option>
                            {projects.map(p => <option key={p.id} value={p.id}>{p.name}</option>)}
                        </select>
                        <input
                            type="text"
                            placeholder="New task title..."
                            value={newTaskTitle}
                            onChange={(e) => setNewTaskTitle(e.target.value)}
                            className="text-sm border-slate-300 rounded-md shadow-sm focus:border-indigo-500 focus:ring-indigo-500 w-64"
                        />
                        <button type="submit" className="p-2 bg-indigo-600 text-white rounded-md hover:bg-indigo-700">
                            <Plus size={16} />
                        </button>
                    </form>
                </div>
                <ul className="divide-y divide-slate-200">
                    {tasks.length === 0 && (
                        <li className="p-8 text-center text-slate-500">No tasks found. Create a project and add a task!</li>
                    )}
                    {tasks.map((task) => (
                        <li key={task.id} className="p-4 hover:bg-slate-50 transition-colors flex items-center justify-between group">
                            <div className="flex items-center space-x-3">
                                <div className={`w-3 h-3 rounded-full ${task.status === 'done' ? 'bg-green-500' : 'bg-orange-400'}`}></div>
                                <span className="text-slate-700 font-medium">{task.title}</span>
                                <span className="text-xs px-2 py-1 bg-slate-100 text-slate-500 rounded-full">{task.status}</span>
                            </div>
                            <div className="flex items-center space-x-4 text-sm text-slate-500">
                                <span className="flex items-center"><Clock size={14} className="mr-1" /> Today</span>
                            </div>
                        </li>
                    ))}
                </ul>
            </div>
        </div>
    );
}
