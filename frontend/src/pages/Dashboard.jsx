import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { taskAPI } from '../services/api';
import TaskList from '../components/TaskList';
import TaskForm from '../components/TaskForm';
import TaskStats from '../components/TaskStats';
import Navbar from '../components/Navbar';

const Dashboard = () => {
    const { user } = useAuth();
    const [tasks, setTasks] = useState([]);
    const [stats, setStats] = useState(null);
    const [loading, setLoading] = useState(true);
    const [showTaskForm, setShowTaskForm] = useState(false);
    const [editingTask, setEditingTask] = useState(null);
    const [filters, setFilters] = useState({
        search: '',
        status: '',
        priority: '',
        page: 1,
        limit: 10,
    });

    useEffect(() => {
        fetchTasks();
        fetchStats();
    }, [filters]);

    const fetchTasks = async () => {
        try {
            setLoading(true);
            const response = await taskAPI.getTasks(filters);
            setTasks(response.data.data.tasks);
        } catch (error) {
            console.error('Error fetching tasks:', error);
        } finally {
            setLoading(false);
        }
    };

    const fetchStats = async () => {
        try {
            const response = await taskAPI.getTaskStats();
            setStats(response.data.data);
        } catch (error) {
            console.error('Error fetching stats:', error);
        }
    };

    const handleCreateTask = async (taskData) => {
        try {
            await taskAPI.createTask(taskData);
            setShowTaskForm(false);
            fetchTasks();
            fetchStats();
        } catch (error) {
            throw error;
        }
    };

    const handleUpdateTask = async (id, taskData) => {
        try {
            await taskAPI.updateTask(id, taskData);
            setEditingTask(null);
            setShowTaskForm(false);
            fetchTasks();
            fetchStats();
        } catch (error) {
            throw error;
        }
    };

    const handleDeleteTask = async (id) => {
        if (!window.confirm('Are you sure you want to delete this task?')) {
            return;
        }

        try {
            await taskAPI.deleteTask(id);
            fetchTasks();
            fetchStats();
        } catch (error) {
            console.error('Error deleting task:', error);
            alert('Failed to delete task');
        }
    };

    const handleEditTask = (task) => {
        setEditingTask(task);
        setShowTaskForm(true);
    };

    const handleCloseForm = () => {
        setShowTaskForm(false);
        setEditingTask(null);
    };

    return (
        <div className="min-h-screen">
            <Navbar />

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
                {/* Welcome Section */}
                <div className="mb-8 animate-fade-in">
                    <h1 className="text-4xl font-bold text-gradient mb-2">
                        Welcome back, {user?.name}!
                    </h1>
                    <p className="text-dark-400">
                        Here's what's happening with your tasks today
                    </p>
                </div>

                {/* Stats */}
                {stats && <TaskStats stats={stats} />}

                {/* Filters and Create Button */}
                <div className="mb-6 flex flex-col sm:flex-row gap-4 items-start sm:items-center justify-between">
                    <div className="flex flex-col sm:flex-row gap-3 flex-1">
                        {/* Search */}
                        <input
                            type="text"
                            placeholder="Search tasks..."
                            value={filters.search}
                            onChange={(e) => setFilters({ ...filters, search: e.target.value, page: 1 })}
                            className="input max-w-xs"
                        />

                        {/* Status Filter */}
                        <select
                            value={filters.status}
                            onChange={(e) => setFilters({ ...filters, status: e.target.value, page: 1 })}
                            className="input max-w-xs"
                        >
                            <option value="">All Status</option>
                            <option value="pending">Pending</option>
                            <option value="in-progress">In Progress</option>
                            <option value="completed">Completed</option>
                            <option value="cancelled">Cancelled</option>
                        </select>

                        {/* Priority Filter */}
                        <select
                            value={filters.priority}
                            onChange={(e) => setFilters({ ...filters, priority: e.target.value, page: 1 })}
                            className="input max-w-xs"
                        >
                            <option value="">All Priority</option>
                            <option value="low">Low</option>
                            <option value="medium">Medium</option>
                            <option value="high">High</option>
                            <option value="urgent">Urgent</option>
                        </select>
                    </div>

                    {/* Create Task Button */}
                    <button
                        onClick={() => setShowTaskForm(true)}
                        className="btn-primary flex items-center"
                    >
                        <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                        </svg>
                        New Task
                    </button>
                </div>

                {/* Task List */}
                <TaskList
                    tasks={tasks}
                    loading={loading}
                    onEdit={handleEditTask}
                    onDelete={handleDeleteTask}
                />

                {/* Task Form Modal */}
                {showTaskForm && (
                    <TaskForm
                        task={editingTask}
                        onSubmit={editingTask ? handleUpdateTask : handleCreateTask}
                        onClose={handleCloseForm}
                    />
                )}
            </div>
        </div>
    );
};

export default Dashboard;
