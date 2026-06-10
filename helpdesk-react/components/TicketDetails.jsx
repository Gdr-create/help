function TicketDetails({ ticket, onClose, onChangeStatus, onDeleteTicket }) {
  if (!ticket) {
    return (
      <aside className="ticket-details empty-details">
        <p>Sélectionnez un ticket pour voir le détail.</p>
      </aside>
    );
  }

  return (
    <aside className="ticket-details">
      <button className="close-button" onClick={onClose}>
        Fermer
      </button>

      <h2>{ticket.title}</h2>

      <p>{ticket.description}</p>

      <ul>
        <li><strong>Catégorie :</strong> {ticket.category}</li>
        <li><strong>Priorité :</strong> {ticket.priority}</li>
        <li><strong>Statut :</strong> {ticket.status}</li>
        <li><strong>Auteur :</strong> {ticket.author}</li>
        <li><strong>Date :</strong> {ticket.createdAt}</li>
      </ul>

      <div className="details-actions">
        <button onClick={() => onChangeStatus(ticket.id)}>
          Changer le statut
        </button>

        <button className="delete-button" onClick={() => onDeleteTicket(ticket.id)}>
          Supprimer
        </button>
      </div>
    </aside>
  );
}

export default TicketDetails;