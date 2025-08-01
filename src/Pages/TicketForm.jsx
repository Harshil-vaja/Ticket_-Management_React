import React, { useState } from 'react';
import { useTicketContext } from '../context/TicketContext';
import '../Pages/pages-style.css';

const TicketForm = () => {
  const { addTicket } = useTicketContext();

  const [ticket, setTicket] = useState({
    customer: '',
    title: '',
    status: 'Assigned',
  });

  //trim the textfield data and store setTicket.
  const handleChange = (e) => {
    const { name, value } = e.target;
    setTicket((prev) => ({ ...prev, [name]: value }));
  };

  // add new ticket in localstorage and after click the add ticket button textfield by defalt value empty using setTicket.  
  const handleSubmit = (e) => {
    e.preventDefault();
    addTicket({ ...ticket, id: Date.now().toString() });
    setTicket({ customer: '', title: '', status: 'Assigned' });
  };

  return (
    <form className="ticket-form" onSubmit={handleSubmit}>
      <input name="customer" value={ticket.customer} onChange={handleChange} placeholder="Customer Name" required />
      <input name="title" value={ticket.title} onChange={handleChange} placeholder="Ticket Title" required />
      <select name="status" value={ticket.status} onChange={handleChange}>
        <option>Assigned</option>
        <option>In Process</option>
        <option>Resolved</option>
        <option>Deployed</option>
        <option>Closed</option>
      </select>
      <button type="submit">Add Ticket</button>
    </form>
  );
};

export default TicketForm;
