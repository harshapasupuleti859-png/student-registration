import { useState } from "react";

function RegistrationForm({ onSubmit }) {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    course: "",
    phone: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit(formData);
  };

  return (
    <form onSubmit={handleSubmit}>
      <h2>Student Registration</h2>

      <input name="name" placeholder="Name" value={formData.name} onChange={handleChange} />
      <input name="email" placeholder="Email" value={formData.email} onChange={handleChange} />

      <select name="course" value={formData.course} onChange={handleChange}>
        <option value="">Select Course</option>
        <option value="BCA">BCA</option>
        <option value="MCA">MCA</option>
      </select>

      <input name="phone" placeholder="Phone" value={formData.phone} onChange={handleChange} />

      <button type="submit">Register</button>
    </form>
  );
}

export default RegistrationForm;
