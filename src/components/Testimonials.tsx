import { useState, useEffect } from 'react';
import { Container, Row, Col } from 'react-bootstrap';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

const testimonials = [
  {
    id: 1,
    name: "Andrew Rathore",
    content: "Lorem Ipsum Dolor Sit Amet, Consectetur Adipiscing Elit. Nunc Ullamcorper Scelerisque Mi, In Malesuada Felis Malesuada Vel. Lorem Ipsum Dolor Sit Amet, Consectetur Adipiscing Elit.",
    avatar: "https://img.freepik.com/free-vector/young-man-with-glasses-avatar_23-2148184401.jpg"
  },
  {
    id: 2,
    name: "Vera Duncan",
    content: "Lorem Ipsum Dolor Sit Amet, Consectetur Adipiscing Elit. Nunc Ullamcorper Scelerisque Mi, In Malesuada Felis Malesuada Vel. Lorem Ipsum Dolor Sit Amet, Consectetur Adipiscing Elit.",
    avatar: "https://img.freepik.com/free-vector/young-woman-avatar-character_23-2148100062.jpg"
  },
  {
    id: 3,
    name: "Mark Smith",
    content: "Lorem Ipsum Dolor Sit Amet, Consectetur Adipiscing Elit. Nunc Ullamcorper Scelerisque Mi, In Malesuada Felis Malesuada Vel. Lorem Ipsum Dolor Sit Amet, Consectetur Adipiscing Elit.",
    avatar: "https://img.freepik.com/free-vector/young-man-avatar-character_23-2148100063.jpg"
  },
  {
    id: 4,
    name: "Elena Rodriguez",
    content: "Lorem Ipsum Dolor Sit Amet, Consectetur Adipiscing Elit. Nunc Ullamcorper Scelerisque Mi, In Malesuada Felis Malesuada Vel. Lorem Ipsum Dolor Sit Amet, Consectetur Adipiscing Elit.",
    avatar: "https://img.freepik.com/free-vector/young-woman-avatar-character_23-2148100140.jpg"
  },
  {
    id: 5,
    name: "David Smith",
    content: "Lorem Ipsum Dolor Sit Amet, Consectetur Adipiscing Elit. Nunc Ullamcorper Scelerisque Mi, In Malesuada Felis Malesuada Vel. Lorem Ipsum Dolor Sit Amet, Consectetur Adipiscing Elit.",
    avatar: "https://img.freepik.com/free-vector/young-man-avatar-character_23-2148100138.jpg"
  }
];

export default function Testimonials() {
  const [currentIndex, setCurrentIndex] = useState(2); // Center active card
  const [direction, setDirection] = useState(0);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth < 768);
    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const next = () => {
    setDirection(1);
    setCurrentIndex((prev) => (prev + 1) % testimonials.length);
  };

  const prev = () => {
    setDirection(-1);
    setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  const getVisibleIndices = () => {
    if (isMobile) return [currentIndex];
    
    // Desktop: Show prev, center, next
    const prevIdx = (currentIndex - 1 + testimonials.length) % testimonials.length;
    const nextIdx = (currentIndex + 1) % testimonials.length;
    return [prevIdx, currentIndex, nextIdx];
  };

  const visibleIndices = getVisibleIndices();

  // Animation variants for smooth sliding
  const variants = {
    enter: (direction: number) => ({
      x: direction > 0 ? 100 : -100,
      opacity: 0,
      scale: 0.8
    }),
    center: {
      zIndex: 1,
      x: 0,
      opacity: 1,
      scale: 1
    },
    exit: (direction: number) => ({
      zIndex: 0,
      x: direction < 0 ? 100 : -100,
      opacity: 0,
      scale: 0.8
    })
  };

  return (
    <section id="testimonials" className="py-5 bg-white overflow-hidden">
      <Container>
        <div className="text-center mb-5">
          <p className="text-muted text-uppercase mb-2 fw-medium" style={{ letterSpacing: '2px', fontSize: '13px' }}>TESTIMONIALS</p>
          <h2 className="display-6 fw-bold mb-4" style={{ color: '#272D38' }}>Read What Other Have To Say</h2>
        </div>

        <div className="position-relative">
          <Row className="justify-content-center align-items-stretch g-4">
            <AnimatePresence initial={false} custom={direction}>
              {visibleIndices.map((idx, i) => {
                const item = testimonials[idx];
                const isActive = isMobile || i === 1;

                return (
                  <Col 
                    key={`${item.id}-${idx}`}
                    xs={12}
                    md={4}
                    as={motion.div}
                    custom={direction}
                    variants={variants}
                    initial="enter"
                    animate="center"
                    exit="exit"
                    transition={{
                      x: { type: "spring", stiffness: 300, damping: 30 },
                      opacity: { duration: 0.2 }
                    }}
                    style={{ 
                      opacity: isActive ? 1 : 0.4,
                      scale: isActive ? 1 : 0.9,
                      transition: 'opacity 0.3s ease, scale 0.3s ease'
                    }}
                  >
                    <div className="testimonial-card border-0 d-flex flex-column h-100" style={{ background: '#F8F9FA' }}>
                      <div className="mb-4">
                        <img 
                          src={item.avatar} 
                          alt={item.name} 
                          className="testimonial-avatar shadow-sm border border-4 border-white"
                          referrerPolicy="no-referrer"
                          style={{ width: '130px', height: '130px', objectFit: 'cover' }}
                        />
                      </div>
                      <h5 className="fw-bold mb-3" style={{ color: '#272D38' }}>{item.name}</h5>
                      <p className="text-muted small mb-0 px-3 flex-grow-1" style={{ lineHeight: '1.7' }}>
                        {item.content}
                      </p>
                    </div>
                  </Col>
                );
              })}
            </AnimatePresence>
          </Row>

          {/* Dots Navigation */}
          <div className="d-flex align-items-center justify-content-center gap-3 mt-5">
            {isMobile ? (
              // Mobile: 5 dots
              testimonials.map((_, i) => (
                <div 
                  key={i} 
                  className={`dot border-2 ${currentIndex === i ? 'active' : ''}`} 
                  onClick={() => {
                    setDirection(i > currentIndex ? 1 : -1);
                    setCurrentIndex(i);
                  }}
                  style={{ width: '14px', height: '14px' }}
                />
              ))
            ) : (
              // Desktop: 3 dots (mapped to viewpoints 1, 2, 3 as requested)
              [1, 2, 3].map((pos) => (
                <div 
                  key={pos} 
                  className={`dot border-2 ${currentIndex === pos ? 'active' : ''}`} 
                  onClick={() => {
                    setDirection(pos > currentIndex ? 1 : -1);
                    setCurrentIndex(pos);
                  }}
                  style={{ width: '14px', height: '14px' }}
                />
              ))
            )}
          </div>

          {/* Hidden arrows for accessibility, but logic is tied to dots based on Figma dots layout */}
          <div className="d-flex justify-content-center gap-3 mt-3 d-md-none">
             <button className="slider-btn" onClick={prev}><ChevronLeft size={24} /></button>
             <button className="slider-btn" onClick={next}><ChevronRight size={24} /></button>
          </div>
        </div>
      </Container>
    </section>
  );
}