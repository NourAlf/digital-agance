import React from 'react';
import { Container, Row, Col } from 'react-bootstrap';

const TrustedBy: React.FC = () => {
  const companies = [
    { name: 'Spotify', color: '#1DB954' },
    { name: 'slack', color: '#4A154B' },
    { name: 'Dropbox', color: '#0061FF' },
    { name: 'zoom', color: '#2D8CFF' },
  ];

  return (
    <section className="py-5">
      <Container>
        <p className="text-center text-muted mb-4 small fw-medium">Trusted By 4,000+ Companies</p>
        <Row className="justify-content-center align-items-center opacity-75">
          {companies.map((company) => (
            <Col key={company.name} xs={6} md={3} className="text-center mb-4 mb-md-0">
              <span 
                className="fs-4 fw-bold" 
                style={{ color: company.color, letterSpacing: '-0.5px' }}
              >
                {company.name}
              </span>
            </Col>
          ))}
        </Row>
      </Container>
    </section>
  );
};

export default TrustedBy;
