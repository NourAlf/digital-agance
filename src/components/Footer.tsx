import React from 'react';
import { Container, Row, Col } from 'react-bootstrap';

const Footer: React.FC = () => {
  return (
    <footer className="py-5 mt-5">
      <Container className="text-center text-md-start">
        <Row className="gy-5">
          <Col md={12} lg={4}>
            <h5 className="fw-bold mb-4">DIGITAL AGENCY</h5>
            <p className="text-muted small pe-lg-5">
              Building Digital Products, <br /> Brands & Experience
            </p>
          </Col>
          <Col md={4} lg={2} offset-lg={1}>
            <h6 className="fw-bold mb-4">Resources</h6>
            <ul className="list-unstyled text-muted small">
              <li className="mb-2"><a href="#" className="text-muted text-decoration-none hover:text-primary">Guides</a></li>
              <li className="mb-2"><a href="#" className="text-muted text-decoration-none hover:text-primary">Blog</a></li>
              <li className="mb-2"><a href="#" className="text-muted text-decoration-none hover:text-primary">Customer Stories</a></li>
              <li className="mb-2"><a href="#" className="text-muted text-decoration-none hover:text-primary">Glossary</a></li>
            </ul>
          </Col>
          <Col md={4} lg={2}>
            <h6 className="fw-bold mb-4">Company</h6>
            <ul className="list-unstyled text-muted small">
              <li className="mb-2"><a href="#" className="text-muted text-decoration-none hover:text-primary">About Us</a></li>
              <li className="mb-2"><a href="#" className="text-muted text-decoration-none hover:text-primary">Careers</a></li>
              <li className="mb-2"><a href="#" className="text-muted text-decoration-none hover:text-primary">Partners</a></li>
              <li className="mb-2"><a href="#" className="text-muted text-decoration-none hover:text-primary">Contact Us</a></li>
            </ul>
          </Col>
          <Col md={4} lg={2}>
            <h6 className="fw-bold mb-4">Social Media</h6>
            <ul className="list-unstyled text-muted small">
              <li className="mb-2"><a href="#" className="text-muted text-decoration-none hover:text-primary">LinkedIn</a></li>
              <li className="mb-2"><a href="#" className="text-muted text-decoration-none hover:text-primary">Facebook</a></li>
              <li className="mb-2"><a href="#" className="text-muted text-decoration-none hover:text-primary">Instagram</a></li>
              <li className="mb-2"><a href="#" className="text-muted text-decoration-none hover:text-primary">Twitter</a></li>
            </ul>
          </Col>
        </Row>
        <hr className="my-5 opacity-10" />
        <p className="text-center text-muted small mb-0 font-monospace">
          © 2026 DIGITAL AGENCY. All rights reserved.
        </p>
      </Container>
    </footer>
  );
};

export default Footer;
