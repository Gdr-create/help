import { useState } from 'react';

function TicketForm({ onAddTicket }) {
  const [form, setForm] = useState({
    title: '',
    description: '',
    category: '',
    priority: 'Moyenne',
    author: ''
  });

  function handleChange(event) {
    const { name, value } = event.target;

    setForm({
      ...form,
      [name]: value
    });
  }

  function handleSubmit(event) {
    event.preventDefault();

    if (!form.title || !form.description || !form.author) {
      alert('Veuillez remplir le titre, la description et le nom du demandeur.');
      return;
    }

    const newTicket = {
      id: Date.now(),
      title: form.title,
      description: form.description,
      category: form.category || 'Non classé',
      priority: form.priority,
      status: 'Nouveau',
      author: form.author,
      createdAt: new Date().toISOString().split('T')[0]
    };

    onAddTicket(newTicket);

    setForm({
      title: '',
      description: '',
      category: '',
      priority: 'Moyenne',
      author: ''
    });
  }

  return (
    <form className="ticket-form" onSubmit={handleSubmit}>
      <h2>Créer un ticket</h2>

      <input
        type="text"
        name="title"
        placeholder="Titre du problème"
        value={form.title}
        onChange={handleChange}
      />

      <textarea
        name="description"
        placeholder="Description du problème"
        value={form.description}
        onChange={handleChange}
      ></textarea>

      <input
        type="text"
        name="category"
        placeholder="Catégorie"
        value={form.category}
        onChange={handleChange}
      />

      <select
        name="priority"
        value={form.priority}
        onChange={handleChange}
      >
        <option value="Basse">Basse</option>
        <option value="Moyenne">Moyenne</option>
        <option value="Haute">Haute</option>
      </select>

      <input
        type="text"
        name="author"
        placeholder="Nom du demandeur"
        value={form.author}
        onChange={handleChange}
      />

      <button type="submit">
        Ajouter le ticket
      </button>
    </form>
  );
}

export default TicketForm;