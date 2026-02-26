import React, { useState } from "react";

function FormComponent() {

  // Step 1: Create state
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");

  // Step 2: Handle change
  const handleNameChange = (e) => {
    setName(e.target.value);
  };

  const handleEmailChange = (e) => {
    setEmail(e.target.value);
  };

  // Step 3: Handle submit
  const handleSubmit = (e) => {
    e.preventDefault();
    alert("Form Submitted Successfully!");
    console.log("Name:", name);
    console.log("Email:", email);
  };

  return (
    <div>
      <h2>Simple Controlled Form</h2>

      <form onSubmit={handleSubmit}>
        
        <label>Name:</label>
        <input
          type="text"
          value={name}
          onChange={handleNameChange}
        />
        <br /><br />

        <label>Email:</label>
        <input
          type="email"
          value={email}
          onChange={handleEmailChange}
        />
        <br /><br />

        <button type="submit">Submit</button>

      </form>
    </div>
  );
}

export default FormComponent;