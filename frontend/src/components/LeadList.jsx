import { useState, useEffect } from 'react';
import { fetchLeads } from '../api/leads';
import LeadRow from './LeadRow';
import EmptyState from './EmptyState';

function LeadList() {
  const [leads, setLeads] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const loadLeads = async () => {
      try {
        const data = await fetchLeads();
        setLeads(data);
        setLoading(false);
      } catch (err) {
        setError('Failed to load leads');
        setLoading(false);
      }
    };
    loadLeads();
  }, []);

  if (loading) return <p>Loading...</p>;
  if (error) return <p className="text-red-500">{error}</p>;
  if (leads.length === 0) return <EmptyState />;

  return (
    <div className="bg-white p-6 rounded-lg shadow-md">
      <h2 className="text-xl font-semibold mb-4">Leads</h2>
      <div className="overflow-x-auto">
        <table className="w-full table-auto">
          <thead>
            <tr className="bg-gray-200">
              <th className="p-2 text-left">Name</th>
              <th className="p-2 text-left">Email</th>
              <th className="p-2 text-left">Phone</th>
              <th className="p-2 text-left">Company</th>
              <th className="p-2 text-left">Notes</th>
              <th className="p-2 text-left">Created</th>
            </tr>
          </thead>
          <tbody>
            {leads.map((lead) => (
              <LeadRow key={lead._id} lead={lead} />
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default LeadList;