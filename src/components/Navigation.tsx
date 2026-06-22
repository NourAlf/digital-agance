import React from 'react';
import { Navbar, Nav, Container } from 'react-bootstrap';

const Navigation: React.FC = () => {
  return (
    <Navbar bg="white" expand="lg" className="py-3 sticky-top shadow-sm">
      <Container>
        <Navbar.Brand href="#home" className="fw-bold fs-4">
          DIGITAL AGENCY
        </Navbar.Brand>
        <Navbar.Toggle aria-controls="basic-navbar-nav" />
        <Navbar.Collapse id="basic-navbar-nav">
          <Nav className="ms-auto align-items-center">
            <Nav.Link href="#home" className="mx-2 text-dark">home</Nav.Link>
            <Nav.Link href="#about" className="mx-2 text-dark">about</Nav.Link>
            <Nav.Link href="#testimonials" className="mx-2 text-dark">testimonials</Nav.Link>
            <Nav.Link href="#contact" className="mx-2 text-dark">contact</Nav.Link>
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
};

export default Navigation;
