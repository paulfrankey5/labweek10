import React, { useState } from "react";
import "./App.css";

export default function App() {
  const [form, setForm] = useState({
    email: "",
    name: "",
    address1: "",
    address2: "",
    city: "",
    province: "",
    postalCode: "",
    agree: false,
  });
  const [submitted, setSubmitted] = useState(null);

  const provinces = [
    "Alberta",
    "British Columbia",
    "Manitoba",
    "New Brunswick",
    "Newfoundland and Labrador",
    "Nova Scotia",
    "Ontario",
    "Prince Edward Island",
    "Quebec",
    "Saskatchewan",
  ];

  const onChange = (e) => {
    const { name, value, checked, type } = e.target;
    setForm((prev) => ({ ...prev, [name]: type === "checkbox" ? checked : value }));
  };

  const onSubmit = (e) => {
    e.preventDefault();
    if (!form.agree) {
      alert("Agree Terms & Conditions");
      return;
    }
    setSubmitted(form);
  };

  return (
    <div className="page">
      <h2>Data Entry Form</h2>

      <form className="card" onSubmit={onSubmit}>
        <div className="row">
          <input
            type="email"
            name="email"
            placeholder="Enter email"
            value={form.email}
            onChange={onChange}
            required
          />
          <input
            type="text"
            name="name"
            placeholder="Full Name"
            value={form.name}
            onChange={onChange}
            required
          />
        </div>

        <input
          type="text"
          name="address1"
          placeholder="Address 1"
          value={form.address1}
          onChange={onChange}
        />

        <input
          type="text"
          name="address2"
          placeholder="Address 2"
          value={form.address2}
          onChange={onChange}
        />

        <div className="row">
          <input
            type="text"
            name="city"
            placeholder="City"
            value={form.city}
            onChange={onChange}
          />
          <select
            name="province"
            value={form.province}
            onChange={onChange}
            required
          >
            <option value="">Choose...</option>
            {provinces.map((p) => (
              <option key={p} value={p}>
                {p}
              </option>
            ))}
          </select>
          <input
            type="text"
            name="postalCode"
            placeholder="Postal Code"
            value={form.postalCode}
            onChange={onChange}
          />
        </div>

        <label className="agree">
          <input
            type="checkbox"
            name="agree"
            checked={form.agree}
            onChange={onChange}
          />
          &nbsp;Agree Terms & Condition?
        </label>

        <button type="submit" className="btn">Submit</button>
      </form>

      {submitted && (
        <div className="result">
          <p><span>Email:</span> {submitted.email}</p>
          <p><span>Full Name:</span> {submitted.name}</p>
          <p><span>Address:</span> {submitted.address1}</p>
          <p><span>City:</span> {submitted.city}</p>
          <p><span>Province:</span> {submitted.province}</p>
          <p><span>Postal Code:</span> {submitted.postalCode}</p>
        </div>
      )}
    </div>
  );
}
