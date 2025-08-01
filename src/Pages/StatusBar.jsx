import React from 'react';
import { useTicketContext } from '../context/TicketContext';
import '../Pages/pages-style.css';

const statuses = ['Assigned', 'In Process', 'Resolved', 'Deployed', 'Closed'];

const classMap = {
  'Assigned': 'assigned',
  'In Process': 'in-process',
  'Resolved': 'resolved',
  'Deployed': 'deployed',
  'Closed': 'closed',
};

const StatsBar = () => {

  //useContext use.
  const { tickets } = useTicketContext();

  //tickets total length count.
  const total = tickets.length;

  //tickets section wise length count.
  const byStatus = statuses.reduce((acc, status) => {
    acc[status] = tickets.filter((t) => t.status === status).length;
    return acc;
  }, {});

  return (
    <div className="stats-bar">
      <div className="stat-card total">
        <div className="label">Total Tickets</div>
        <div className="value">{total}</div>
      </div>

      {/* show all tickets in list using map. */}
      {statuses.map((status) => (
        <div className={`stat-card ${classMap[status]}`} key={status}>
          <div className="label">{status}</div>
          <div className="value">{byStatus[status]}</div>
        </div>
      ))}
    </div>
  );
};

export default StatsBar;
