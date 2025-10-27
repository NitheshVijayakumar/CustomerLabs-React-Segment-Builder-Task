import { useState } from "react";
import axios from "axios";
import "../styles/modal.scss";

const schemaOptions = [
  { label: "First Name", value: "first_name" },
  { label: "Last Name", value: "last_name" },
  { label: "Gender", value: "gender" },
  { label: "Age", value: "age" },
  { label: "Account Name", value: "account_name" },
  { label: "City", value: "city" },
  { label: "State", value: "state" },
];

function Modal({ closeModal }) {
  const [segmentName, setSegmentName] = useState("");
  const [selectedSchemas, setSelectedSchemas] = useState([]);
  const [dropdownValue, setDropdownValue] = useState("");

  const handleAddSchema = () => {
    if (dropdownValue && !selectedSchemas.includes(dropdownValue)) {
      setSelectedSchemas([...selectedSchemas, dropdownValue]);
      setDropdownValue("");
    }
  };

  const handleSave = async () => {
    if (!segmentName) {
      alert("Please enter a segment name.");
      return;
    }

    const schemaData = selectedSchemas.map((key) => {
      const found = schemaOptions.find((opt) => opt.value === key);
      return { [key]: found.label };
    });

    const payload = {
      segment_name: segmentName,
      schema: schemaData,
    };

    try {
      await axios.post("https://webhook.site/2969f728-f83d-4df3-930c-7a4fda5bc825", payload);
      alert("Segment saved successfully!");
      closeModal();
    } catch (error) {
      alert("Failed to save segment.");
      console.error(error);
    }
  };

  const availableOptions = schemaOptions.filter(
    (opt) => !selectedSchemas.includes(opt.value)
  );

  return (
    <div className="modal-overlay">
      <div className="modal-content">
        <div className="modal-header">
          <h2>Save Segment</h2>
          <button className="close-btn" onClick={closeModal}>
            ×
          </button>
        </div>

        <label>Segment Name</label>
        <input
          type="text"
          placeholder="Enter segment name"
          value={segmentName}
          onChange={(e) => setSegmentName(e.target.value)}
        />

        <label>Add Schema to Segment</label>
        <div className="dropdown-row">
          <select
            value={dropdownValue}
            onChange={(e) => setDropdownValue(e.target.value)}
          >
            <option value="">Select schema...</option>
            {availableOptions.map((opt) => (
              <option key={opt.value} value={opt.value}>
                {opt.label}
              </option>
            ))}
          </select>

          <button className="add-schema" onClick={handleAddSchema}>
            + Add
          </button>
        </div>

        <div className="blue-box">
          <h4>Added Schemas</h4>
          {selectedSchemas.length === 0 ? (
            <p className="empty-text">No schema added yet.</p>
          ) : (
            selectedSchemas.map((schema, index) => {
              const label = schemaOptions.find(
                (opt) => opt.value === schema
              )?.label;
              return (
                <span key={index} className="tag">
                  {label}
                </span>
              );
            })
          )}
        </div>

        <div className="modal-actions">
          <button onClick={closeModal} className="cancel-btn">
            Cancel
          </button>
          <button onClick={handleSave} className="save-btn">
            Save the Segment
          </button>
        </div>
      </div>
    </div>
  );
}

export default Modal;
