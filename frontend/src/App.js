import { useState } from "react";
import axios from "axios";
import "./App.css";

function App() {
  const [data, setData] = useState({
    name: "",
    email: "",
    birthday: ""
  });

  const [errors, setErrors] = useState({});
  const [submittedData, setSubmittedData] = useState(null); // 👈 for popup

  const validate = () => {
    let err = {};

    if (!data.name.trim()) {
      err.name = "Name is required";
    }

    if (!data.email) {
      err.email = "Email is required";
    } else if (!/\S+@\S+\.\S+/.test(data.email)) {
      err.email = "Invalid email format";
    }

    if (!data.birthday) {
      err.birthday = "Birthday is required";
    }

    setErrors(err);
    return Object.keys(err).length === 0;
  };

  const handleChange = (e) => {
    setData({ ...data, [e.target.name]: e.target.value });
  };

  const submit = async () => {
    if (!validate()) return;

    try {
      await axios.post("http://localhost:8080/api/add", data);

      // Show popup with data
      setSubmittedData(data);

      // Reset form
      setData({ name: "", email: "", birthday: "" });
      setErrors({});
    } catch (error) {
      console.error(error);
      alert("Error while adding friend");
    }
  };

  return (
    <div className="container">
      <div className="card">
        <h2>🎂 Birthday Reminder</h2>
        <p>Add your friend's details</p>

        {/* Name */}
        <label>Name</label>
        <input
          type="text"
          name="name"
          value={data.name}
          onChange={handleChange}
          placeholder="Enter name"
        />
        {errors.name && <span className="error">{errors.name}</span>}

        {/* Email */}
        <label>Email</label>
        <input
          type="email"
          name="email"
          value={data.email}
          onChange={handleChange}
          placeholder="Enter email"
        />
        {errors.email && <span className="error">{errors.email}</span>}

        {/* Birthday */}
        <label>Birthday</label>
        <input
          type="date"
          name="birthday"
          value={data.birthday}
          onChange={handleChange}
        />
        {errors.birthday && <span className="error">{errors.birthday}</span>}

        <button onClick={submit}>Add Friend 🚀</button>
      </div>

      {/* ✅ POPUP */}
      {submittedData && (
        <div className="popup">
          <div className="popup-card">
            <h3>🎉 Friend Added Successfully!</h3>
            <p><strong>Name:</strong> {submittedData.name}</p>
            <p><strong>Email:</strong> {submittedData.email}</p>
            <p><strong>Birthday:</strong> {submittedData.birthday}</p>

            <button onClick={() => setSubmittedData(null)}>OK</button>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;