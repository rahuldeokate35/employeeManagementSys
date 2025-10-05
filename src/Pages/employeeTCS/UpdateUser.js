import "./UpdateUser.css"
import { useEffect, useState } from "react";
import Button from "react-bootstrap/Button";
import Form from "react-bootstrap/Form";
import { useParams } from "react-router-dom";

const UpdateUser = ()=>
{
  
  const [formData, setFormData] = useState({
      id: "",
      name: "",
      email: "",
      phno: "",
      designtion: ""
    });
  const {id}=useParams();
    const handleInputChange = (event) => {
      const { name, value } = event.target;
      setFormData({
        ...formData,
        [name]: value,
      });
    };

    useEffect(() => {
  const fetchEmployee = async () => {
    try {
      const response = await fetch(`http://localhost:9595/update/${id}`);
      if (!response.ok) {
        throw new Error(`Failed to fetch employee with ID ${id}`);
      }
      const data = await response.json();
      setFormData(data);
    } catch (error) {
      alert("Error fetching employee: " + error.message);
      console.error("Fetch error:", error);
    }
  };

  fetchEmployee();
}, [id]);


  return(
    <>
    <h1 style={{color:"red", textAlign:"center", paddingTop:"30px"}}>Update User Dashboard</h1>
     <div className="center-form">
      <Form >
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

        <Button variant="primary">
          Update Details
        </Button>
      </Form>
    </div>
    </>
  )
}
export default UpdateUser;