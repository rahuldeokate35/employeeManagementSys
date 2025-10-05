import { useEffect, useState } from "react";
import Container from "react-bootstrap/Container";
import Col from "react-bootstrap/Col";
import Row from "react-bootstrap/Row";
import Table from "react-bootstrap/Table";
import Button from "react-bootstrap/Button";
import { Navigate, useNavigate } from "react-router-dom";


const Dashboard = () => {
  const [employees, setEmployees] = useState([]);

   const navigate=useNavigate();

  useEffect(() => {
    const FetchEmployees = async () => {
      try {
        const response = await fetch("http://localhost:9595/showAllEmp");
        const data = await response.json();
        setEmployees(Array.isArray(data) ? data : []);
      } catch (error) {
        console.error("Error fetching Employee", error.message);
        alert("Something went wrong");
      }
    };

    FetchEmployees();
  }, []);

  const handleDelete = async (id) => {
    try {
      const response = await fetch(`http://localhost:9595/delete/${id}`, {
        method: "DELETE",
      });

      if (response.ok) {
        alert("Employee deleted successfully!");
        setEmployees((prev) => prev.filter((emp) => emp.id !== id));
      } else {
        alert("Failed to delete employee");
      }
    } catch (error) {
      alert(error.message);
    }
  };
  const handleUpdate =(id)=>{
    navigate('/update/${id}')
  }


  return (
    <>
      <Container className="mt-5">
        <Row>
          <Col>
            <h1 className="text-center mb-4">Employees</h1>
            <Table striped bordered hover>
              <thead>
                <tr>
                  <th>Id</th>
                  <th>Name</th>
                  <th>Email</th>
                  <th>Designation</th>
                  <th>PhNo</th>
                  <th>Action</th>
                </tr>
              </thead>
              <tbody>
                {employees.length > 0 ? (
                  employees.map((emp) => (
                    <tr key={emp.id}>
                      <td>{emp.id}</td>
                      <td>{emp.name}</td>
                      <td>{emp.email}</td>
                      <td>{emp.designation}</td>
                      <td>{emp.phno}</td>
                      <td>
                        <Button
                          variant="outline-secondary"
                          size="sm"
                          className="me-2"
                          onClick={()=>handleUpdate(emp.id)}
                        >
                          Update
                        </Button>
                         
                        <Button
                          variant="outline-danger"
                          size="sm"
                          onClick={() => {
                            if (
                              window.confirm(
                                `Are you sure you want to delete ${emp.name}?`
                              )
                            ) {
                              handleDelete(emp.id);
                            }
                          }}
                        >
                          Delete
                        </Button>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan="6" className="text-center">
                      No employees found
                    </td>
                  </tr>
                )}
              </tbody>
            </Table>
          </Col>
        </Row>
      </Container>
    </>
  );
};

export default Dashboard;
