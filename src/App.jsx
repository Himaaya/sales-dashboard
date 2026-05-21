import { useState, useEffect } from "react";

export default function App() {
  const [showModal, setShowModal] = useState(false);
  const [salesData, setSalesData] = useState([]);
  const [search, setSearch] = useState("");

  const [name, setName] = useState("");
  const [target, setTarget] = useState("");
  const [achieved, setAchieved] = useState("");
  const [error, setError] = useState("");

  const [editId, setEditId] = useState(null);
  const [isLoaded, setIsLoaded] = useState(false);

  
  useEffect(() => {
    const data = localStorage.getItem("salesData");
    if (data) {
      setSalesData(JSON.parse(data));
    }
    setIsLoaded(true);
  }, []);

  
  useEffect(() => {
    if (isLoaded) {
      localStorage.setItem("salesData", JSON.stringify(salesData));
    }
  }, [salesData, isLoaded]);

  
  const handleSubmit = () => {
    if (!name || !target || !achieved) {
      setError("All fields required");
      return;
    }

    const percentage = ((achieved / target) * 100).toFixed(1);

    if (editId) {
      setSalesData((prev) =>
        prev.map((item) =>
          item.id === editId
            ? { ...item, name, target, achieved, percentage }
            : item
        )
      );
      setEditId(null);
    } else {
      setSalesData((prev) => [
        ...prev,
        {
          id: Date.now(),
          name,
          target,
          achieved,
          percentage,
        },
      ]);
    }

    setName("");
    setTarget("");
    setAchieved("");
    setError("");
    setShowModal(false);
  };

  const handleDelete = (id) => {
    setSalesData((prev) => prev.filter((item) => item.id !== id));
  };

  const handleEdit = (item) => {
    setName(item.name);
    setTarget(item.target);
    setAchieved(item.achieved);
    setEditId(item.id);
    setShowModal(true);
  };

  const filteredData = salesData.filter((item) =>
    item.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="container">
      <h1 className="title">📊 Sales Dashboard</h1>

      <div className="top-bar">
        <input
          type="text"
          placeholder="🔍 Search..."
          className="search"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <button className="add-btn" onClick={() => setShowModal(true)}>
          + Add Data
        </button>
      </div>

      {/* CARDS */}
      <div className="card-container">
        {filteredData.map((item) => (
          <div className="card" key={item.id}>
            <h3 className="card-title">{item.name}</h3>

            <p>🎯 ₹{item.target}</p>
            <p>✅ ₹{item.achieved}</p>

            <div className="progress-bar">
              <div
                className="progress"
                style={{ width: `${item.percentage}%` }}
              ></div>
            </div>

            <p className="percent">{item.percentage}%</p>

            <div className="actions">
              <button
                className="btn edit-btn"
                onClick={() => handleEdit(item)}
              >
                ✏ Edit
              </button>

              <button
                className="btn delete-btn"
                onClick={() => handleDelete(item.id)}
              >
                🗑 Delete
              </button>
            </div>
          </div>
        ))}
      </div>

      {}
      {showModal && (
        <div className="modal">
          <div className="modal-box">
            <h2>{editId ? "Edit Data" : "Add Data"}</h2>

            {error && <p className="error">{error}</p>}

            <input
              type="text"
              placeholder="Name"
              value={name}
              onChange={(e) => setName(e.target.value)}
            />

            <input
              type="number"
              placeholder="Target"
              value={target}
              onChange={(e) => setTarget(e.target.value)}
            />

            <input
              type="number"
              placeholder="Achieved"
              value={achieved}
              onChange={(e) => setAchieved(e.target.value)}
            />

            <div className="modal-btns">
              <button className="submit-btn" onClick={handleSubmit}>
                {editId ? "Update" : "Submit"}
              </button>

              <button
                className="cancel-btn"
                onClick={() => setShowModal(false)}
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}