import { useState } from "react";
import "./PostUser.css";
import Form from "react-bootstrap/Form";
import Button from "react-bootstrap/Button";
import { useNavigate } from "react-router-dom";

const PostUser = () => {
  const [formData, setFormData] = useState({
    id: "",
    name: "",
    email: "",
    phno: "",
    designtion: ""
  });

  const handleInputChange = (event) => {
    const { name, value } = event.target;
    setFormData({
      ...formData,
      [name]: value,
    });
  };

    const navigate = useNavigate();
  const handleSubmit = async (event) => {
    event.preventDefault();
    console.log("Form Submitted:", formData);
    try {
      const response = await fetch("http://localhost:9595/emp", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const data = await response.json();
      console.log("Employee Created", data);
      alert("Employee created successfully!");
      navigate("/"); // redirect after success
    } catch (error) {
      console.error("Error Creating Employee:", error);
      alert("Error Creating Employee: " + error.message);
    }
  };

  return (
    <div className="center-form">
      <h1>Post New Employee</h1>
      <Form onSubmit={handleSubmit}>
        <Form.Group controlId="formId">
          <Form.Control
            type="number"
            name="id"
            placeholder="Enter ID"
            value={formData.id}
            onChange={handleInputChange}
          />
        </Form.Group>

        <Form.Group controlId="formName">
          <Form.Control
            type="text"
            name="name"
            placeholder="Enter Name"
            value={formData.name}
            onChange={handleInputChange}
          />
        </Form.Group>

        <Form.Group controlId="formEmail">
          <Form.Control
            type="email"
            name="email"
            placeholder="Enter Email"
            value={formData.email}
            onChange={handleInputChange}
          />
        </Form.Group>

        <Form.Group controlId="formDesignation">
          <Form.Control
            type="text"
            name="designtion"
            placeholder="Enter Designation"
            value={formData.designtion}
            onChange={handleInputChange}
          />
        </Form.Group>

        <Form.Group controlId="formPhno">
          <Form.Control
            type="text"
            name="phno"
            placeholder="Enter Contact Number"
            value={formData.phno}
            onChange={handleInputChange}
          />
        </Form.Group>

        <Button variant="primary" type="submit" className="w-100 mt-3">
          Submit
        </Button>
      </Form>
    </div>
  );
};

export default PostUser;
