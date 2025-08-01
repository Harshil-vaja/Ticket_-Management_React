import React, { createContext, useContext, useState, useEffect } from 'react';

const TicketContext = createContext();

export const useTicketContext = () => useContext(TicketContext);

export const TicketProvider = ({ children }) => {
  const [user, setUser] = useState(localStorage.getItem('user') || '');
  const [tickets, setTickets] = useState(
    JSON.parse(localStorage.getItem('tickets')) || []
  );

  // store tickets data in localstorage.
  useEffect(() => {
    localStorage.setItem('tickets', JSON.stringify(tickets));
  }, [tickets]);

  // store user data in localstorage.
  useEffect(() => {
    if (user) localStorage.setItem('user', user);
  }, [user]);

  // remove user data and tickes data in localstorage(logout function).
  const logout = () => {
    localStorage.clear();
    setUser('');
    setTickets([]);
  };

  // add new tickes and privious tickes add in list formate function.
  const addTicket = (ticket) => {
    setTickets((prev) => [...prev, ticket]);
  };

  // update tickets function.
  const updateTickets = (updated) => setTickets(updated);

  return (
    // use locally all parameter in this system(wrap method).
    <TicketContext.Provider
      value={{ user, setUser, logout, tickets, addTicket, updateTickets }}
    >
      {children}
    </TicketContext.Provider>
  );
};
