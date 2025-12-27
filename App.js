import React, { useEffect, useState } from "react";
import { getAllManufacturers, getManufacturerDetails } from "./api";
import "./App.css";

function App() {
  const [manufacturers, setManufacturers] = useState([]);
  const [filtered, setFiltered] = useState([]);
  const [search, setSearch] = useState("");
  const [vehicleTypes, setVehicleTypes] = useState([]);
  const [selectedType, setSelectedType] = useState("All");
  const [modalData, setModalData] = useState(null);

  useEffect(() => {
    const fetchManufacturers = async () => {
      const data = await getAllManufacturers();

      const cleanData = data
        .filter(
          (item) =>
            item.Mfr_CommonName &&
            (item.Country || item.StateProvince) &&
            item.VehicleTypes?.length > 0
        )
        .map((item) => ({
          id: item.Mfr_ID,
          name: item.Mfr_CommonName,
          country: item.Country || item.StateProvince,
          type: item.VehicleTypes[0]?.Name,
        }));

      setManufacturers(cleanData);
      setFiltered(cleanData);

      const uniqueTypes = [
        ...new Set(cleanData.map((item) => item.type)),
      ].sort();
      setVehicleTypes(uniqueTypes);
    };

    fetchManufacturers();
  }, []);

  useEffect(() => {
    let data = manufacturers.filter((m) =>
      m.name.toLowerCase().includes(search.toLowerCase())
    );
    if (selectedType !== "All") {
      data = data.filter((m) => m.type === selectedType);
    }
    setFiltered(data);
  }, [search, selectedType, manufacturers]);

  
  const handleRowClick = async (id) => {
    const data = await getManufacturerDetails(id);
    if (data && data.length > 0) {
      const detail = data[0];
      setModalData({
        name: detail.Mfr_Name,
        head: detail.PrincipalFirstName
          ? `${detail.PrincipalFirstName} ${detail.PrincipalLastName} (${detail.PrincipalPosition})`
          : "N/A",
        address: `${detail.Address || ""} ${detail.City || ""}`,
        state: detail.StateProvince || "N/A",
      });
    }
  };

  const closeModal = () => setModalData(null);

  return (
    <div className="app">
      <h1>VEHICLE MANUFACTURERS</h1>

      <div className="filter-bar">
        <div>
          <label>Search:</label>
          <input
            type="text"
            placeholder="Search..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
        <div>
          <label>Filter by Vehicle Type:</label>
          <select
            value={selectedType}
            onChange={(e) => setSelectedType(e.target.value)}
          >
            <option value="All">All</option>
            {vehicleTypes.map((type) => (
              <option key={type} value={type}>
                {type}
              </option>
            ))}
          </select>
        </div>
      </div>

      <table>
        <thead>
          <tr>
            <th>Name</th>
            <th>Country</th>
            <th>Type</th>
          </tr>
        </thead>
        <tbody>
          {filtered.map((m) => (
            <tr key={m.id} onClick={() => handleRowClick(m.id)}>
              <td>{m.name}</td>
              <td>{m.country}</td>
              <td>{m.type}</td>
            </tr>
          ))}
        </tbody>
      </table>

{modalData && (
  <div className="modal">
    <div className="modal-content">
      <h2>{modalData.name}</h2>
      <p>
        <strong>Head:</strong> {modalData.head}
      </p>
      <p>
        <strong>Address:</strong> {modalData.address}
      </p>
      <p>
        <strong>State:</strong> {modalData.state}
      </p>
      <button onClick={closeModal}>Close</button>
    </div>
  </div>
)}

    </div>
  );
}

export default App;
