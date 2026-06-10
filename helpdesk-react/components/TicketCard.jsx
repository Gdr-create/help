function TicketCard({ ticket, onSelectTicket }) {
  return (
    <article className="ticket-card" onClick={() => onSelectTicket(ticket)}>
      <div className="ticket-card-header">
        <h3>{ticket.title}</h3>
        <span className={`priority priority-${ticket.priority.toLowerCase()}`}>
          {ticket.priority}
        </span>
      </div>

      <p>{ticket.description}</p>

      <div className="ticket-card-footer">
        <span>{ticket.category}</span>
        <span>{ticket.status}</span>
      </div>
    </article>
  );
}

export default TicketCard;