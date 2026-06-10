import { useState } from 'react';
import { initialTickets } from "/data/tickets.js";
import Header from '/components/Header';
import Stats from '/components/Stats';
import TicketForm from '/components/TicketForm';
import TicketFilters from '/components/TicketFilters';
import TicketList from '/components/TicketList';
import TicketDetails from '/components/TicketDetails';
import './App.css';

function App() {
  const [tickets, setTickets] = useState(initialTickets);
  const [selectedTicket, setSelectedTicket] = useState(null);
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('Tous');

  function handleSelectTicket(ticket) {
    setSelectedTicket(ticket);
  }

  function handleCloseDetails() {
    setSelectedTicket(null);
  }

  function handleAddTicket(newTicket) {
    setTickets([newTicket, ...tickets]);
  }

  function handleChangeStatus(id) {
    const updatedTickets = tickets.map((ticket) => {
      if (ticket.id === id) {
        let newStatus;

        if (ticket.status === 'En cours') {
          newStatus = 'Résolu';
        } else {
          newStatus = 'Nouveau';
        }

        return {
          ...ticket,
          status: newStatus
        };
      }

      return ticket;
    });

    setTickets(updatedTickets);

    if (selectedTicket && selectedTicket.id === id) {
      const updatedSelectedTicket = updatedTickets.find((ticket) => ticket.id === id);
      setSelectedTicket(updatedSelectedTicket);
    }
  }

  function handleDeleteTicket(id) {
    const confirmDelete = window.confirm('Voulez-vous vraiment supprimer ce ticket ?');

    if (!confirmDelete) {
      return;
    }

    const filteredTickets = tickets.filter((ticket) => ticket.id !== id);

    setTickets(filteredTickets);
    setSelectedTicket(null);
  }

  const filteredTickets = tickets.filter((ticket) => {
    const searchValue = search.toLowerCase();

    const matchSearch =
      ticket.title.toLowerCase().includes(searchValue) ||
      ticket.description.toLowerCase().includes(searchValue) ||
      ticket.author.toLowerCase().includes(searchValue);

    const matchStatus =
      statusFilter === 'Tous' || ticket.status === statusFilter;

    return matchSearch && matchStatus;
  });

  return (
    <div className="app">
      <Header totalTickets={tickets.length} />
      <Stats tickets={tickets} />

      <main className="main-content">
        <section className="left-panel">
          <TicketForm onAddTicket={handleAddTicket} />

          <TicketFilters
            search={search}
            statusFilter={statusFilter}
            onSearchChange={setSearch}
            onStatusChange={setStatusFilter}
          />

          <TicketList
            tickets={filteredTickets}
            onSelectTicket={handleSelectTicket}
          />
        </section>

        <TicketDetails
          ticket={selectedTicket}
          onClose={handleCloseDetails}
          onChangeStatus={handleChangeStatus}
          onDeleteTicket={handleDeleteTicket}
        />
      </main>
    </div>
  );
}

export default App;