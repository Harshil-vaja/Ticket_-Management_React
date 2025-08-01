import React from 'react';
import '../Pages/pages-style.css';

const TicketCard = ({ ticket }) => {
  return (
    <div className="ticket-card">
      <h4>{ticket.customer}</h4>
      <p>{ticket.title}</p>
    </div>
  );
};

export default TicketCard;
