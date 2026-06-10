function Header({ totalTickets }) {
  return (
    <header className="header">
      <div>
        <h1>HelpDesk</h1>
        <p>Gestion des tickets support</p>
      </div>

      <span className="header-badge">
        {totalTickets} ticket(s)
      </span>
    </header>
  );
}

export default Header;