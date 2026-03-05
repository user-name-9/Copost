// components/CompanyLogosMarquee.jsx or .tsx
import React, { useEffect, useRef } from 'react';

const CompanyLogosMarquee = () => {
  const marqueeRef = useRef(null);
  
  // Array of company logos from your image
  const companyLogos = [
    {  logoColor: '#e9e2e2ff', imageUrl: 'https://framerusercontent.com/images/y7ZaCxHvdPcsqoSxd5u1jkMrDo.png' },
    {  logoColor: '#00205B', imageUrl: 'https://framerusercontent.com/images/OBNBcABtlVMKRJRrGhY58xusrq8.png' },
    {  logoColor: '#1A4B9C', imageUrl: 'https://framerusercontent.com/images/rqRKPZpykj9DkydfVyYS5FsPU.png' },
    { logoColor: '#1A73E8', imageUrl: 'https://framerusercontent.com/images/X6WKlhoRmizVPJ6gqQndN5xsJJ8.png' },
    {  logoColor: '#00A859', imageUrl: 'https://framerusercontent.com/images/D8z3fevIkVg8ZX3ZiyzQOvdQ0Q.png' },
    { logoColor: '#FF6B00', imageUrl: 'https://framerusercontent.com/images/AFjXS5UlEImtmd9ZM2EtFosMFo.png' },
    { logoColor: '#8E44AD', imageUrl: 'https://framerusercontent.com/images/Iffeqj2BEOuhcfh1h7lYOqO8Zg.png' },
    { logoColor: '#2C3E50', imageUrl: 'https://framerusercontent.com/images/QKDbpOIXq0E8FvFQYgumI0w.png' },
    // Add more as needed
  ];

  // Duplicate the array for seamless infinite scrolling
  const duplicatedLogos = [...companyLogos, ...companyLogos];

  // Optional: Auto-scroll animation
  useEffect(() => {
    const marquee = marqueeRef.current;
    if (!marquee) return;

    let animationId;
    let scrollPosition = 0;
    const speed = 0.5; // Slower speed for better visibility

    const animate = () => {
      scrollPosition += speed;
      
      // Reset to start for infinite loop
      if (scrollPosition >= marquee.scrollWidth / 2) {
        scrollPosition = 0;
      }
      
      marquee.style.transform = `translateX(-${scrollPosition}px)`;
      animationId = requestAnimationFrame(animate);
    };

    animationId = requestAnimationFrame(animate);

    return () => {
      cancelAnimationFrame(animationId);
    };
  }, []);

  return (
    <div className="company-logos-section"  className="relative  bg-[#F7F3EE]">
      {/* Title section - matches the image */}
      <div 
        className="title-container"
        style={{
          textAlign: 'center',
          marginBottom: '178px',
          maxWidth: '800px',
          margin: '0 auto 48px',
        }}
      >
       
        <p 
          className="section-subtitle"
          style={{
            fontFamily:'Karla Placeholder, sans-serif',
            fontSize: '18px',
            fontWeight:'Medium',
            color: 'rgb(111,107,107)',
            margin: '0',
            lineHeight: '1.6',
            marginBottom:'100px'
          }}
                className="relative top-25"       >
         Our tools are trusted by 1000+ community managers at leading companies


        </p>
      </div>

      {/* Logos marquee section */}
      <div 
        className="logos-container"
        style={{
          width: '100%',
          maxWidth: '1686px',
          height: '120px', // Increased height for larger logos
          margin: '0 auto',
          position: 'relative',
          bottom:'-25px',
          overflow: 'hidden',
        }}
      >
        {/* Gradient masks for fade effect */}
        <div 
          className="mask-left"
          style={{
            position: 'absolute',
            left: 0,
            top: 0,
            bottom: 0,
            width: '150px',
            background: 'linear-gradient(to right, rgba(255,255,255,1) 0%, rgba(255,255,255,0) 100%)',
            zIndex: 2,
            pointerEvents: 'none',
          }}
        />
        <div 
          className="mask-right"
          style={{
            position: 'absolute',
            right: 0,
            top: 0,
            bottom: 0,
            width: '150px',
            background: 'linear-gradient(to left, rgba(255,255,255,1) 0%, rgba(255,255,255,0) 100%)',
            zIndex: 2,
            pointerEvents: 'none',
          }}
        />
        
        {/* Scrolling logos */}
        <div 
          ref={marqueeRef}
          className="logos-scroll"
          style={{
            display: 'flex',
            height: '100%',
            alignItems: 'center',
            gap: '15px', // Increased gap between logos
            position: 'relative',
            willChange: 'transform',
            width: 'max-content',
            padding: '0 20px',
          }}
        >
          {duplicatedLogos.map((company, index) => (
            <div
              key={`${company.name}-${index}`}
              className="logo-item"
              style={{
                flexShrink: 0,
                width: 'auto',
                height: '100%',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
                padding: '0 8px',
              }}
            >
              {/* Logo container with company's color as background */}
              <div
                className="logo-image-container"
                style={{
                  width: '180px', // Increased from 60px to 80px
                  height: '80px', // Increased from 60px to 80px
                  backgroundColor: company.logoColor,
                  borderRadius: '12px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  marginBottom: '12px',
                  padding: '12px',
                  boxShadow: '0 4px 12px rgba(0, 0, 0, 0.1)',
                }}
              >
                <img
                  src={company.imageUrl}
                  alt={`${company.name} logo`}
                  style={{
                    width: '100%',
                    height: '100%',
                    objectFit: 'contain',
                    borderRadius: 'inherit',
                  }}
                  onError={(e) => {
                    // Fallback if image fails to load
                    e.target.style.display = 'none';
                    e.target.parentNode.style.backgroundColor = company.logoColor;
                    e.target.parentNode.innerHTML = `<span style="color: white; font-weight: bold; font-size: 14px;">${company.name}</span>`;
                  }}
                />
              </div>
              
              {/* Company name */}
              <span
                className="company-name"
                style={{
                  fontSize: '14px',
                  fontWeight: '600',
                  color: '#333',
                  textAlign: 'center',
                  whiteSpace: 'nowrap',
                }}
              >
                {company.name}
              </span>
            </div>
          ))}
        </div>
      </div>

      <style jsx>{`
        .company-logos-section {
          width: 100%;
          padding: 80px 20px;
        //   background-color: #ffffff;
          overflow: hidden;
        }
        
        .logos-scroll {
          animation: scroll 40s linear infinite;
        }
        
        @keyframes scroll {
          0% {
            transform: translateX(0);
          }
          100% {
            transform: translateX(calc(-50% - 30px)); /* Account for increased gap */
          }
        }
        
        /* Pause animation on hover */
        .logos-container:hover .logos-scroll {
          animation-play-state: paused;
        }
        
        /* Responsive design */
        @media (max-width: 1700px) {
          .logos-container {
            max-width: 1400px;
          }
        }
        
        @media (max-width: 1024px) {
          .section-title {
            font-size: 36px !important;
          }
          
          .section-subtitle {
            font-size: 16px !important;
          }
          
          .logos-container {
            height: 100px;
          }
          
          .logo-image-container {
            width: 70px !important;
            height: 70px !important;
          }
          
          .logos-scroll {
            gap: 40px;
          }
        }
        
        @media (max-width: 768px) {
          .company-logos-section {
            padding: 60px 16px;
          }
          
          .title-container {
            margin-bottom: 40px !important;
          }
          
          .section-title {
            font-size: 28px !important;
            margin-bottom: 12px !important;
          }
          
          .section-subtitle {
            font-size: 14px !important;
            margin-bottom:40px;
          }
          
          .logos-container {
            height: 80px;
          }
          
          .logo-image-container {
            width: 60px !important;
            height: 60px !important;
            margin-bottom: 8px !important;
          }
          
          .company-name {
            font-size: 12px !important;
          }
          
          .logos-scroll {
            gap: 30px;
          }
          
          .mask-left,
          .mask-right {
            width: 60px !important;
          }
        }
        
        @media (max-width: 480px) {
          .section-title {
            font-size: 24px !important;
          }
          
          .logos-container {
            height: 70px;
          }
          
          .logo-image-container {
            width: 50px !important;
            height: 50px !important;
            padding: 8px !important;
          }
          
          .logos-scroll {
            gap: 20px;
          }
        }
      `}</style>
    </div>
  );
};

export default CompanyLogosMarquee;