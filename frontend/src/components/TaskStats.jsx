const TaskStats = ({ stats }) => {
    const statusStats = stats.byStatus || [];
    const priorityStats = stats.byPriority || [];

    const getStatusCount = (status) => {
        const stat = statusStats.find((s) => s._id === status);
        return stat ? stat.count : 0;
    };

    const getPriorityCount = (priority) => {
        const stat = priorityStats.find((s) => s._id === priority);
        return stat ? stat.count : 0;
    };

    const statCards = [
        {
            title: 'Total Tasks',
            value: stats.total || 0,
            icon: (
                <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
                </svg>
            ),
            color: 'primary',
        },
        {
            title: 'Pending',
            value: getStatusCount('pending'),
            icon: (
                <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
            ),
            color: 'yellow',
        },
        {
            title: 'In Progress',
            value: getStatusCount('in-progress'),
            icon: (
                <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
            ),
            color: 'blue',
        },
        {
            title: 'Completed',
            value: getStatusCount('completed'),
            icon: (
                <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
            ),
            color: 'green',
        },
    ];

    const getColorClasses = (color) => {
        const colors = {
            primary: 'from-primary-500 to-primary-600 text-primary-100',
            yellow: 'from-yellow-500 to-yellow-600 text-yellow-100',
            blue: 'from-blue-500 to-blue-600 text-blue-100',
            green: 'from-green-500 to-green-600 text-green-100',
        };
        return colors[color] || colors.primary;
    };

    return (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8 animate-slide-up">
            {statCards.map((card, index) => (
                <div
                    key={index}
                    className="glass-card p-6 hover:scale-105 transition-transform duration-300"
                >
                    <div className="flex items-center justify-between">
                        <div>
                            <p className="text-sm font-medium mb-1" style={{ color: 'rgb(var(--text-tertiary))' }}>{card.title}</p>
                            <p className="text-3xl font-bold" style={{ color: 'rgb(var(--text-primary))' }}>{card.value}</p>
                        </div>
                        <div className={`p-3 rounded-xl bg-gradient-to-br ${getColorClasses(card.color)}`}>
                            {card.icon}
                        </div>
                    </div>
                </div>
            ))}
        </div>
    );
};

export default TaskStats;
