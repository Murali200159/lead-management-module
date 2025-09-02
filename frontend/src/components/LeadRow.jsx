function LeadRow({ lead }) {
  return (
    <tr className="border-b">
      <td className="p-2">{lead.name}</td>
      <td className="p-2">{lead.email}</td>
      <td className="p-2">{lead.phone || '-'}</td>
      <td className="p-2">{lead.company || '-'}</td>
      <td className="p-2">{lead.notes || '-'}</td>
      <td className="p-2">{new Date(lead.createdAt).toLocaleDateString()}</td>
    </tr>
  );
}

export default LeadRow;