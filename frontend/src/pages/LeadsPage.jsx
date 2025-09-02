import LeadForm from '../components/LeadForm';
import LeadList from '../components/LeadList';

function LeadsPage() {
  return (
    <div className="space-y-6">
      <LeadForm />
      <LeadList />
    </div>
  );
}

export default LeadsPage;