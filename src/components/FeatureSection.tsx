import React from 'react';
import { Container, Row, Col } from 'react-bootstrap';
import brandingImg from '../assets/images/branding_illustration_1782040206717.jpg';
import developmentImg from '../assets/images/development_illustration_1782040224906.jpg';

const FeatureSection: React.FC = () => {
  return (
    <Container className="py-5">
      {/* Branding & Design */}
      <Row className="align-items-center py-5 text-center text-lg-start">
        <Col lg={6} className="mb-4 mb-lg-0 order-2 order-lg-1">
          <img 
            src={brandingImg} 
            alt="Branding and Design" 
            className="img-fluid"
            referrerPolicy="no-referrer"
          />
        </Col>
        <Col lg={{ span: 5, offset: 1 }} className="order-1 order-lg-2 mb-4 mb-lg-0">
          <h2 className="fw-bold mb-4">Branding & Design <br /> System</h2>
          <p className="text-muted mb-4 pe-lg-4">
            Commonly used in the graphic, print & publishing industries for previewing visual layout and mockups.
          </p>
          <a href="#more" className="text-dark fw-bold text-decoration-none d-flex align-items-center justify-content-center justify-content-lg-start">
            LEARN MORE <span className="ms-2">→</span>
          </a>
        </Col>
      </Row>

      {/* Custom & Plugin Development */}
      <Row className="align-items-center py-5 text-center text-lg-start">
        <Col lg={5} className="order-1">
          <h2 className="fw-bold mb-4">Custom & Plugin <br /> Development</h2>
          <p className="text-muted mb-4 pe-lg-4">
            Commonly used in the graphic, print & publishing industries for previewing visual layout and mockups.
          </p>
          <a href="#more" className="text-dark fw-bold text-decoration-none d-flex align-items-center justify-content-center justify-content-lg-start">
            LEARN MORE <span className="ms-2">→</span>
          </a>
        </Col>
        <Col lg={{ span: 6, offset: 1 }} className="mb-4 mb-lg-0 order-2">
          <img 
            src={developmentImg} 
            alt="Custom and Plugin Development" 
            className="img-fluid"
            referrerPolicy="no-referrer"
          />
        </Col>
      </Row>
    </Container>
  );
};

export default FeatureSection;
