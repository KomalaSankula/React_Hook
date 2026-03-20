import { useState } from "react";

const data: any = {
  India: {
    Telangana: ["Hyderabad", "Warangal"],
    AndhraPradesh: ["Vijayawada", "Visakhapatnam"],
  },
  USA: {
    California: ["Los Angeles", "San Francisco"],
    Texas: ["Houston", "Dallas"],
  },
};

const DependentDropdown = () => {
  const [country, setCountry] = useState("");
  const [state, setState] = useState("");
  const [city, setCity] = useState("");

  return (
    <div style={{ margin: "20px" }}>
      <h2>Dependent Dropdowns</h2>

      <select
        value={country}
        onChange={(e) => {
          setCountry(e.target.value);
          setState("");
          setCity("");
        }}
      >
        <option value="">Select Country</option>
        {Object.keys(data).map((c) => (
          <option key={c} value={c}>
            {c}
          </option>
        ))}
      </select>

      <br /><br />

      <select
        value={state}
        onChange={(e) => {
          setState(e.target.value);
          setCity("");
        }}
        disabled={!country}
      >
        <option value="">Select State</option>
        {country &&
          Object.keys(data[country]).map((s) => (
            <option key={s} value={s}>
              {s}
            </option>
          ))}
      </select>

      <br /><br />

      <select
        value={city}
        onChange={(e) => setCity(e.target.value)}
        disabled={!state}
      >
        <option value="">Select City</option>
        {country &&
          state &&
          data[country][state].map((c: string) => (
            <option key={c} value={c}>
              {c}
            </option>
          ))}
      </select>

      <h3>
        Selected: {country} {state} {city}
      </h3>
    </div>
  );
};

export default DependentDropdown;