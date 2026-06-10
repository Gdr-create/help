function TicketFilters({ search, statusFilter, onSearchChange, onStatusChange }) {
  return (
    <section className="ticket-filters">
      <input
        type="text"
        placeholder="Rechercher un ticket..."
        value={search}
        onChange={(event) => onSearchChange(event.target.value)}
      />

      <select
        value={statusFilter}
        onChange={(event) => onStatusChange(event.target.value)}
      >
        <option value="Tous">Tous les statuts</option>
        <option value="Nouveau">Nouveau</option>
        <option value="En cours">En cours</option>
        <option value="Résolu">Résolu</option>
      </select>
    </section>
  );
}

export default TicketFilters;