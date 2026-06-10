import TicketCard from './TicketCard';

function TicketList({ tickets, onSelectTicket }) {
  if (tickets.length === 0) {
    return (
      <div className="empty-message">
        <p>Aucun ticket trouvé.</p>
      </div>
    );
  }

  return (
    <section className="ticket-list">
      {tickets.map((ticket) => (
        <TicketCard
          key={ticket.id}
          ticket={ticket}
          onSelectTicket={onSelectTicket}
        />
      ))}
    </section>
  );
}

export default TicketList;