import React from 'react';
import { Container, Row, Col, Button } from 'react-bootstrap';
import ctaImg from '../assets/images/development_illustration_1782040224906.jpg';

const FooterCTA: React.FC = () => {
  return (
    <section className="py-5">
      <Container>
        <div 
          className="rounded-4 p-5 text-white" 
          style={{ backgroundColor: '#F0F5FF' }}
        >
          <Row className="align-items-center text-dark">
            <Col lg={6} className="text-center mb-4 mb-lg-0">
               <img 
                 src={ctaImg} 
                 alt="Next Big Thing" 
                 className="img-fluid" 
                 style={{ maxHeight: '300px' }}
                 referrerPolicy="no-referrer"
               />
            </Col>
            <Col lg={6}>
              <h2 className="fw-bold mb-4">Be a part of the <br /> next big thing</h2>
              <p className="text-muted mb-4 pe-lg-5">
                We work with Brands, Startups, to SMBs. <br /> Collaborate for maximum impact growth.
              </p>
              <Button className="btn-primary-agency border-0">
                CONTACT US
              </Button>
            </Col>
          </Row>
        </div>
      </Container>
    </section>
  );
};

export default FooterCTA;
