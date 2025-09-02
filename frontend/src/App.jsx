import LeadsPage from './pages/LeadsPage';

function App() {
  return (
    <div className="min-h-screen bg-gray-100">
      <header className="bg-blue-600 text-white p-4">
        <h1 className="text-2xl font-bold">Lead Management Module</h1>
      </header>
      <main className="container mx-auto p-4">
        <LeadsPage />
      </main>
    </div>
  );
}

export default App;