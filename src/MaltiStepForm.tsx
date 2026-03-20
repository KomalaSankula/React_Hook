import { useState } from "react";

const MultiStepForm = () => {
  const [step, setStep] = useState(1);

  const [formData, setFormData] = useState({
    name: "",
    email: "",
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const nextStep = () => setStep(step + 1);
  const prevStep = () => setStep(step - 1);

  return (
    <div style={{ margin: "20px" }}>
      <h2>Multi-Step Form</h2>

      {step === 1 && (
        <div>
          <h3>Step 1: Name</h3>
          <input
            type="text"
            name="name"
            value={formData.name}
            onChange={handleChange}
          />
          <br />
          <button onClick={nextStep}>Next</button>
        </div>
      )}

      {step === 2 && (
        <div>
          <h3>Step 2: Email</h3>
          <input
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
          />
          <br />
          <button onClick={prevStep}>Back</button>
          <button onClick={nextStep}>Next</button>
        </div>
      )}

      {step === 3 && (
        <div>
          <h3>Step 3: Review</h3>
          <p>Name: {formData.name}</p>
          <p>Email: {formData.email}</p>
          <button onClick={prevStep}>Back</button>
          <button onClick={() => alert("Form Submitted!")}>
            Submit
          </button>
        </div>
      )}
    </div>
  );
};

export default MultiStepForm;