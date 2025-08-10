import React, { useEffect, useState } from 'react';
import TicketCard from './TicketCard';
import NewTicketModal from './NewTicketModal';
import { getTickets, createTicket, markTicketDone } from '../api';

export default function Dashboard() {
  const [tickets, setTickets] = useState([]);
  const [openModal, setOpenModal] = useState(false);
  const [search, setSearch] = useState('');

  const load = async () => {
    const data = await getTickets();
    setTickets(data);
  };

  useEffect(() => { load(); }, []);

  const handleCreate = async (payload) => {
    await createTicket(payload);
    setOpenModal(false);
    await load();
  };

  const handleMarkDone = async (id) => {
    await markTicketDone(id);
    await load();
  };

  const filtered = tickets.filter(t =>
    t.title.toLowerCase().includes(search.toLowerCase()) ||
    t.description.toLowerCase().includes(search.toLowerCase())
  );

  const total = tickets.length;
  const inProgressCount = tickets.filter(t => t.status === 'In Progress').length;
  const doneCount = tickets.filter(t => t.status === 'Done').length;

  return (
    <div className="max-w-6xl mx-auto px-6 py-10">
      <h2 className="text-3xl font-bold">Ticket Dashboard</h2>
      <p className="text-gray-500 mt-2">Manage and track all tickets</p>

      <div className="grid grid-cols-3 gap-4 mt-6">
        <div className="card">
          <div className="text-2xl font-semibold">{total}</div>
          <div className="text-sm text-gray-500">Total Tickets</div>
        </div>
        <div className="card">
          <div className="text-2xl font-semibold">{inProgressCount}</div>
          <div className="text-sm text-gray-500">In Progress</div>
        </div>
        <div className="card">
          <div className="text-2xl font-semibold">{doneCount}</div>
          <div className="text-sm text-gray-500">Done</div>
        </div>
      </div>

      <div className="flex items-center gap-4 mt-6">
        <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search tickets..."
          className="flex-1 border border-gray-200 rounded-md px-4 py-2"/>
        <button onClick={() => setOpenModal(true)} className="bg-blue-600 text-white px-4 py-2 rounded">+ New Ticket</button>
      </div>

      <div className="grid grid-cols-3 gap-6 mt-6">
        {filtered.map(t => (
          <TicketCard key={t._id} ticket={t} onMarkDone={handleMarkDone}/>
        ))}
      </div>

      <NewTicketModal open={openModal} onClose={() => setOpenModal(false)} onCreate={handleCreate}/>
    </div>
  );
}
