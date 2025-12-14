const TaskList = ({ tasks, loading, onEdit, onDelete }) => {
    if (loading) {
        return (
            <div className="card">
                <div className="flex items-center justify-center py-12">
                    <div className="text-center">
                        <div className="spinner w-12 h-12 border-4 mx-auto mb-4"></div>
                        <p className="text-dark-400">Loading tasks...</p>
                    </div>
                </div>
            </div>
        );
    }

    if (tasks.length === 0) {
        return (
            <div className="card">
                <div className="text-center py-12">
                    <svg className="w-16 h-16 text-dark-600 mx-auto mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
                    </svg>
                    <h3 className="text-xl font-semibold text-dark-300 mb-2">No tasks found</h3>
                    <p className="text-dark-500">Create your first task to get started!</p>
                </div>
            </div>
        );
    }

    const getStatusBadge = (status) => {
        const badges = {
            pending: 'badge-warning',
            'in-progress': 'badge-primary',
            completed: 'badge-success',
            cancelled: 'badge-secondary',
        };
        return badges[status] || 'badge-secondary';
    };

    const getPriorityBadge = (priority) => {
        const badges = {
            low: 'badge-secondary',
            medium: 'badge-primary',
            high: 'badge-warning',
            urgent: 'badge-danger',
        };
        return badges[priority] || 'badge-secondary';
    };

    const formatDate = (date) => {
        if (!date) return 'No due date';
        return new Date(date).toLocaleDateString('en-US', {
            month: 'short',
            day: 'numeric',
            year: 'numeric',
        });
    };

    return (
        <div className="card overflow-hidden">
            <div className="overflow-x-auto">
                <table className="table">
                    <thead>
                        <tr>
                            <th>Task</th>
                            <th>Status</th>
                            <th>Priority</th>
                            <th>Due Date</th>
                            <th>Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {tasks.map((task) => (
                            <tr key={task._id}>
                                <td>
                                    <div>
                                        <p className="font-medium text-white">{task.title}</p>
                                        {task.description && (
                                            <p className="text-sm text-dark-400 mt-1 line-clamp-1">
                                                {task.description}
                                            </p>
                                        )}
                                    </div>
                                </td>
                                <td>
                                    <span className={`badge ${getStatusBadge(task.status)}`}>
                                        {task.status}
                                    </span>
                                </td>
                                <td>
                                    <span className={`badge ${getPriorityBadge(task.priority)}`}>
                                        {task.priority}
                                    </span>
                                </td>
                                <td className="text-dark-300">{formatDate(task.dueDate)}</td>
                                <td>
                                    <div className="flex items-center space-x-2">
                                        <button
                                            onClick={() => onEdit(task)}
                                            className="p-2 hover:bg-white/5 rounded-lg transition-colors"
                                            title="Edit"
                                        >
                                            <svg className="w-5 h-5 text-primary-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                                            </svg>
                                        </button>
                                        <button
                                            onClick={() => onDelete(task._id)}
                                            className="p-2 hover:bg-white/5 rounded-lg transition-colors"
                                            title="Delete"
                                        >
                                            <svg className="w-5 h-5 text-red-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                                            </svg>
                                        </button>
                                    </div>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default TaskList;
