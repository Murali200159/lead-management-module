const BASE_URL = "http://localhost:5000/api/leads"; // backend URL

// Function to create a new lead
export const createLead = async (leadData) => {
  const response = await fetch(BASE_URL, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(leadData),
  });
  if (!response.ok) throw new Error("Failed to create lead");
  return response.json();
};

// Function to fetch all leads
export const fetchLeads = async () => {   // renamed from getLeads to fetchLeads
  const response = await fetch(BASE_URL);
  if (!response.ok) throw new Error("Failed to fetch leads");
  return response.json();
};
