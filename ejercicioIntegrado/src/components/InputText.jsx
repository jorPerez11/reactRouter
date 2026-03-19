import React from "react";
const InputText = ({ label, placeholder, value, onChange, type = "text" }) => (
  <div className="mb-3 text-start">
    <label className="form-label fw-bold">{label}</label>
    <input
      type={type}
      className="form-control"
      placeholder={placeholder}
      value={value}
      onChange={onChange}
    />
  </div>
);
export default InputText;
