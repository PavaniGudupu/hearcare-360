import { CalendarDays } from 'lucide-react';

function DashboardHeader() {
    const today = new Date();

    const formattedDate = today.toLocaleDateString('en-IN', {
        weekday: 'long',
        day: 'numeric',
        month: 'long',
        year: 'numeric',
    });

    const hour = today.getHours();

    const greeting =
        hour < 12
            ? 'Good Morning'
            : hour < 17
                ? 'Good Afternoon'
                : 'Good Evening';

    return (
        <header className="dashboard-header">
            <div>
                <h1>Dashboard</h1>
                <p>{greeting}! Here's your clinic overview.</p>
            </div>

            <div className="dashboard-date">
                <CalendarDays size={18} />
                <span>{formattedDate}</span>
            </div>
        </header>
    );
}

export default DashboardHeader;
