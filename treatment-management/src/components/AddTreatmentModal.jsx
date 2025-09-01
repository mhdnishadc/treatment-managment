import React, { useState } from "react";
import { useDispatch } from "react-redux";
import { addTreatment } from "../features/treatments/treatmentSlice";

export default function AddTreatmentModal({ onClose }) {
  const [treatmentName, setTreatmentName] = useState("");
  const dispatch = useDispatch();

  const handleAdd = () => {
    if (treatmentName.trim()) {
      dispatch(addTreatment({ name: treatmentName })); // Let server generate ID
      setTreatmentName("");
      onClose();
    }
  };

  return (
    <div className="modal show fade" style={{ display: "block", backgroundColor: "rgba(0,0,0,0.5)" }}>
      <div className="modal-dialog modal-dialog-centered">
        <div className="modal-content shadow">
          <div className="modal-header">
            <h5 className="modal-title">Add Treatment</h5>
            <button type="button" className="btn-close" onClick={onClose}></button>
          </div>
          <div className="modal-body">
            <select
              value={treatmentName}
              onChange={(e) => setTreatmentName(e.target.value)}
              className="form-select mb-3"
            >
              <option value="">-- Select a treatment --</option>
              <option value="Root Canal">Root Canal</option>
              <option value="Teeth Cleaning">Teeth Cleaning</option>
              <option value="Braces">Braces</option>
              <option value="Tooth Extraction">Tooth Extraction</option>
            </select>
          </div>
          <div className="modal-footer">
            <button onClick={onClose} className="btn btn-secondary">Cancel</button>
            <button onClick={handleAdd} className="btn btn-primary" disabled={!treatmentName}>
              Add
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
