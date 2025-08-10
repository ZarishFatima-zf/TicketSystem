import React from 'react';

export default function TicketCard({ ticket, onMarkDone }) {
  return (
    <div className="card">
      <div className="flex justify-between items-start">
        <div>
          <div className="text-sm text-slate-500">{ticket.category}</div>
          <h3 className="text-lg font-semibold mt-2">{ticket.title}</h3>
        </div>
        <div className="text-right">
          <span className="small-badge">{ticket.priority}</span>
        </div>
      </div>

      <p className="text-sm text-gray-500 mt-4 italic">{ticket.description}</p>

      <div className="flex items-center justify-between mt-5 text-sm text-gray-500">
        <div className="flex items-center">
          <svg
            className="w-4 h-4 mr-1"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              d="M12 12c2 0 4 0 4-4s-2-4-4-4-4 2-4 4 2 4 4 4z"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
          <span className="text-xs text-gray-400">
            {new Date().toLocaleDateString()}
          </span>
        </div>

        <div className="flex items-center">
          {ticket.status !== 'Done' ? (
            <button
              onClick={() => onMarkDone(ticket._id)}
              className="bg-blue-600 hover:bg-blue-700 text-white text-sm px-4 py-2 rounded"
            >
              Done
            </button>
          ) : (
            <span className="text-xs text-gray-500 px-3 py-1 border rounded">
              Done
            </span>
          )}
        </div>
      </div>
    </div>
  );
}
