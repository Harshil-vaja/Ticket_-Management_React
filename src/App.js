import React from 'react';
import Login from './Pages/Login';
import TicketForm from './Pages/TicketForm';
import Dashboard from './Pages/Dashboard';
import { useTicketContext } from './context/TicketContext';
import './Pages/pages-style.css';
import StatusBar from './Pages/StatusBar';
import { FiLogOut } from "react-icons/fi";

const App = () => {
  const { user, logout } = useTicketContext();

  if (!user) return <Login />;

  return (
    <div className="app-container">
      <header>
        <h1>Ticket Management System</h1>
        <button className='logout-btn' onClick={logout}><FiLogOut/></button>
      </header>
      <StatusBar />
      <TicketForm />
      <Dashboard />
    </div>
  );
};

export default App;