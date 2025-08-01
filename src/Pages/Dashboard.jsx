import React from 'react';
import { DragDropContext, Droppable, Draggable } from 'react-beautiful-dnd';
import TicketCard from './TicketCard';
import { useTicketContext } from '../context/TicketContext';
import '../Pages/pages-style.css';

const statuses = ['Assigned', 'In Process', 'Resolved', 'Deployed', 'Closed'];

const Dashboard = () => {
  const { tickets, updateTickets } = useTicketContext();

  // called when drag operation ends.
  const onDragEnd = (result) => {
    const { destination, source, draggableId } = result;

    //can't drop inside the closed section card.
    if (!destination || destination.droppableId === 'Closed') return;

    //ticket update opration method.
    const updated = tickets.map((ticket) =>
      ticket.id === draggableId
        ? { ...ticket, status: destination.droppableId }
        : ticket
    );

    //save all updated tickets.
    updateTickets(updated);
  };

  return (
    <DragDropContext onDragEnd={onDragEnd}>
      <div className="dashboard">
        {statuses.map((status) => (
          <Droppable droppableId={status} key={status}>
            {(provided) => (
              <div className="column" ref={provided.innerRef} {...provided.droppableProps}>
                <h3>{status}</h3>
                {tickets
                  .filter((t) => t.status === status)
                  .map((ticket, index) => (
                    <Draggable key={ticket.id} draggableId={ticket.id} index={index}>
                      {(provided) => (
                        <div
                          ref={provided.innerRef}
                          {...provided.draggableProps}
                          {...provided.dragHandleProps}
                        >
                          <TicketCard ticket={ticket} />
                        </div>
                      )}
                    </Draggable>
                  ))}
                {provided.placeholder}
              </div>
            )}
          </Droppable>
        ))}
      </div>
    </DragDropContext>
  );
};

export default Dashboard;
