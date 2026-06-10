function Stats({ tickets }) {
  const totalNew = tickets.filter((ticket) => ticket.status === 'Nouveau').length;
  const totalInProgress = tickets.filter((ticket) => ticket.status === 'En cours').length;
  const totalResolved = tickets.filter((ticket) => ticket.status === 'Résolu').length;

  return (
    <section className="stats">
      <div className="stat-card">
        <strong>{totalNew}</strong>
        <span>Nouveau</span>
      </div>

      <div className="stat-card">
        <strong>{totalInProgress}</strong>
        <span>En cours</span>
      </div>

      <div className="stat-card">
        <strong>{totalResolved}</strong>
        <span>Résolu</span>
      </div>
    </section>
  );
}

export default Stats;