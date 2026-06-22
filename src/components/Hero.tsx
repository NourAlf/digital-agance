import React from 'react';
import { Container, Row, Col, Button } from 'react-bootstrap';
import heroImg from '../assets/images/hero_illustration_1782040190323.jpg';

const Hero: React.FC = () => {
  return (
    <section id="home" className="py-5 overflow-hidden">
      <Container>
        <Row className="align-items-center text-center text-lg-start">
          <Col lg={6} className="mb-5 mb-lg-0">
            <h1 className="display-4 fw-bold mb-4" style={{ lineHeight: '1.2' }}>
              Building Digital <br className="d-none d-lg-block" /> Products, Brands & <br className="d-none d-lg-block" /> Experience
            </h1>
            <p className="lead text-muted mb-5 px-sm-5 px-lg-0 pe-lg-5">
              Digital Agency is your online team management tool that easy and prompt.
            </p>
            <Button className="btn-primary-agency px-5 border-0 shadow-sm">
              CONTACT US
            </Button>
          </Col>
          <Col lg={6}>
            <div className="position-relative">
              <img 
                src={heroImg} 
                alt="Digital Agency Team" 
                className="img-fluid"
                referrerPolicy="no-referrer"
              />
            </div>
          </Col>
        </Row>
      </Container>
    </section>
  );
};

export default Hero;
