import { Link } from 'react-router-dom';

export default function Dashboard() {
    return (
        <div className="p-8">
            <h1 className="text-3xl font-bold text-slate-800 mb-4">Welcome back!</h1>
            <p className="text-slate-600 mb-8">Here's what's happening in your organization.</p>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                <Link to="/tasks" className="block p-6 bg-white rounded-lg shadow-sm border border-slate-200 hover:border-indigo-500 transition-colors">
                    <h3 className="text-lg font-semibold text-slate-800 mb-2">My Tasks</h3>
                    <p className="text-slate-500">View and manage your assigned tasks.</p>
                </Link>
                {/* Add more widgets here */}
            </div>
        </div>
    );
}
