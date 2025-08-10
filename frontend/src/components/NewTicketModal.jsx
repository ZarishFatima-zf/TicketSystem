import React, { useState } from 'react';

const categories = ['General', 'Technical', 'Network', 'Software', 'Hardware', 'Authentication', 'Access Request'];

export default function NewTicketModal({ open, onClose, onCreate }) {
  const [title, setTitle] = useState('');
  const [category, setCategory] = useState('General');
  const [priority, setPriority] = useState('Medium');
  const [description, setDescription] = useState('');

  const submit = async (e) => {
    e.preventDefault();
    await onCreate({ title, category, priority, description });
    setTitle(''); setDescription(''); setCategory('General'); setPriority('Medium');
  };

  if (!open) return null;
  return (
    <div className="fixed inset-0 modal-backdrop flex items-center justify-center z-50">
      <div className="bg-white rounded-lg w-[720px] p-6 relative">
        <button onClick={onClose} className="absolute right-4 top-4 text-gray-400">✕</button>
        <h2 className="text-xl font-semibold mb-4">Create New Ticket</h2>

        <form onSubmit={submit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium mb-1">Title *</label>
            <input required value={title} onChange={e => setTitle(e.target.value)} placeholder="Enter ticket title"
              className="w-full border border-gray-200 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-300"/>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium mb-1">Category</label>
              <select value={category} onChange={e => setCategory(e.target.value)}
                className="w-full border border-gray-200 rounded-md px-3 py-2">
                {categories.map(c => <option key={c} value={c}>{c}</option>)}
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium mb-1">Priority</label>
              <select value={priority} onChange={e => setPriority(e.target.value)}
                className="w-full border border-gray-200 rounded-md px-3 py-2">
                <option>Low</option>
                <option>Medium</option>
                <option>High</option>
                <option>Urgent</option>
              </select>
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium mb-1">Description</label>
            <textarea value={description} onChange={e => setDescription(e.target.value)}
              rows="4" className="w-full border border-gray-200 rounded-md px-3 py-2"></textarea>
          </div>

          <div className="flex justify-end gap-3">
            <button type="button" onClick={onClose} className="px-4 py-2 border rounded">Cancel</button>
            <button type="submit" className="px-4 py-2 bg-blue-600 text-white rounded">Create Ticket</button>
          </div>
        </form>
      </div>
    </div>
  );
}
