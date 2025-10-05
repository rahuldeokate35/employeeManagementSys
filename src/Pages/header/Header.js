import Navbar from "react-bootstrap/Navbar";
import Container from "react-bootstrap/Container";
import Nav from "react-bootstrap/Nav";
import { Link } from "react-router-dom";     // ✅ Correct import
import "./Header.css";

const Header = () => {
  return (
    <>
      <Navbar bg="primary" variant="dark" expand="lg">
        <Container>
          {/* Brand */}
          <Navbar.Brand as={Link} to="/">
            <strong>Employee Management System</strong>
          </Navbar.Brand>

          {/* Nav Links */}
          <Nav className="ml-auto">
            <Nav.Link as={Link} to="/" className="nav-link">
              Employee
            </Nav.Link>
            <Nav.Link as={Link} to="/user" className="nav-link">
              User
            </Nav.Link>
            <Nav.Link as={Link} to="/emp" className="nav-link">
              Post Employees
            </Nav.Link>
          </Nav>
        </Container>
      </Navbar>
    </>
  );
};

export default Header;
