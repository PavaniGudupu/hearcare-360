
function StatCard({ title, value, description, icon: Icon, color }) {
  return (
    <article className={`stat-card stat-card-${color}`}>
      <div className="stat-card-top">
        <div>
          <p className="stat-card-title">{title}</p>
          <h2>{value}</h2>
        </div>

        <div className="stat-card-icon">
          <Icon size={22} />
        </div>
      </div>

      <p className="stat-card-description">{description}</p>
    </article>
  );
}

export default StatCard;
