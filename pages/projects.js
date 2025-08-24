// pages/projects.js
import { useState, useEffect } from "react";

export default function Projects() {
  const [projects, setProjects] = useState([]);
  const [name, setName] = useState("");
  const [clientNames, setClientNames] = useState({});
  const [taskSelections, setTaskSelections] = useState({}); // track selected clients for tasks

  // Load from localStorage on first render
  useEffect(() => {
    const stored = localStorage.getItem("projects");
    if (stored) setProjects(JSON.parse(stored));
  }, []);

  // Save to localStorage whenever projects change
  useEffect(() => {
    localStorage.setItem("projects", JSON.stringify(projects));
  }, [projects]);

  // Add Project
  const addProject = () => {
    if (!name.trim()) return;
    setProjects([...projects, { name, clients: [], tasks: [] }]);
    setName("");
  };

  // Handle client input
  const handleClientInput = (index, value) => {
    setClientNames({ ...clientNames, [index]: value });
  };

  // Add Client
  const addClient = (index) => {
    const newClient = clientNames[index]?.trim();
    if (!newClient) return;

    const updated = [...projects];
    updated[index].clients.push(newClient);

    setProjects(updated);
    setClientNames({ ...clientNames, [index]: "" });
  };

  // Handle task selection (client1 or client2)
  const handleTaskSelection = (pIndex, clientKey, value) => {
    setTaskSelections({
      ...taskSelections,
      [pIndex]: { ...taskSelections[pIndex], [clientKey]: value },
    });
  };

  // Add Task
  const addTask = (index) => {
    const selection = taskSelections[index];
    if (!selection?.client1 || !selection?.client2 || selection.client1 === selection.client2) return;

    const updated = [...projects];
    updated[index].tasks.push({
      client1: selection.client1,
      client2: selection.client2,
    });

    setProjects(updated);
    setTaskSelections({ ...taskSelections, [index]: {} });
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-purple-50 to-purple-100 py-10 px-6">
      <h1 className="text-4xl font-extrabold text-center text-purple-700 mb-10">
        💼 Project Manager
      </h1>

      {/* Add Project */}
      <div className="max-w-xl mx-auto bg-white shadow-lg rounded-2xl p-6 border border-purple-200">
        <h2 className="text-2xl font-semibold text-purple-700 mb-4">➕ Add Project</h2>
        <div className="flex gap-4">
          <input
            type="text"
            placeholder="Project Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="flex-1 px-4 py-2 border-2 border-purple-300 rounded-xl focus:ring-2 focus:ring-purple-500 outline-none"
          />
          <button
            onClick={addProject}
            className="bg-purple-600 hover:bg-purple-700 text-white px-6 py-2 rounded-xl shadow-md transition"
          >
            Add
          </button>
        </div>
      </div>

      {/* Project Cards */}
      <div className="max-w-5xl mx-auto mt-12 grid grid-cols-1 md:grid-cols-2 gap-8">
        {projects.length === 0 ? (
          <p className="text-center text-gray-600 text-lg col-span-2">
            No projects yet. Start by adding one above 👆
          </p>
        ) : (
          projects.map((p, index) => (
            <div
              key={index}
              className="bg-white rounded-2xl shadow-xl p-6 border border-purple-200 hover:shadow-2xl transition"
            >
              <h3 className="text-xl font-bold text-purple-700 mb-3">{p.name}</h3>

              {/* Clients */}
              <h4 className="text-lg font-semibold text-purple-600 mb-2">Clients</h4>
              <ul className="mb-4">
                {p.clients.length === 0 ? (
                  <p className="text-gray-500 italic">No clients yet.</p>
                ) : (
                  p.clients.map((client, i) => (
                    <li
                      key={i}
                      className="px-3 py-1 bg-purple-100 text-purple-700 rounded-lg mb-2"
                    >
                      {client}
                    </li>
                  ))
                )}
              </ul>
              <div className="flex gap-2 mb-6">
                <input
                  type="text"
                  placeholder="Client Name"
                  value={clientNames[index] || ""}
                  onChange={(e) => handleClientInput(index, e.target.value)}
                  className="flex-1 px-3 py-2 border-2 border-purple-300 rounded-xl focus:ring-2 focus:ring-purple-500 outline-none"
                />
                <button
                  onClick={() => addClient(index)}
                  className="bg-purple-500 hover:bg-purple-600 text-white px-4 py-2 rounded-xl transition"
                >
                  ➕
                </button>
              </div>

              {/* Tasks */}
              <h4 className="text-lg font-semibold text-purple-600 mb-2">Tasks</h4>
              <ul className="mb-4">
                {p.tasks.length === 0 ? (
                  <p className="text-gray-500 italic">No tasks yet.</p>
                ) : (
                  p.tasks.map((t, i) => (
                    <li
                      key={i}
                      className="px-3 py-1 bg-purple-200 text-purple-800 rounded-lg mb-2"
                    >
                      {t.client1} 🔗 {t.client2}
                    </li>
                  ))
                )}
              </ul>

              {/* Add Task */}
              {p.clients.length >= 2 && (
                <div className="flex gap-2">
                  <select
                    value={taskSelections[index]?.client1 || ""}
                    onChange={(e) => handleTaskSelection(index, "client1", e.target.value)}
                    className="flex-1 px-3 py-2 border-2 border-purple-300 rounded-xl"
                  >
                    <option value="">Select Client 1</option>
                    {p.clients.map((client, i) => (
                      <option key={i} value={client}>
                        {client}
                      </option>
                    ))}
                  </select>
                  <select
                    value={taskSelections[index]?.client2 || ""}
                    onChange={(e) => handleTaskSelection(index, "client2", e.target.value)}
                    className="flex-1 px-3 py-2 border-2 border-purple-300 rounded-xl"
                  >
                    <option value="">Select Client 2</option>
                    {p.clients.map((client, i) => (
                      <option key={i} value={client}>
                        {client}
                      </option>
                    ))}
                  </select>
                  <button
                    onClick={() => addTask(index)}
                    className="bg-purple-600 hover:bg-purple-700 text-white px-4 py-2 rounded-xl transition"
                  >
                    ➕ Task
                  </button>
                </div>
              )}
            </div>
          ))
        )}
      </div>
    </div>
  );
}
