'use client';

import React, { useState, useEffect } from 'react';

const HeaderWithBanner = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);

  const slides = [
    {
      id: 2,
      title: "GLAM FEST",
      subtitle: "With Tamannaah Bhatia",
      description: "Join the biggest fashion festival of the season",
      image: "/Heroimage.jpg",
      backgroundColor: "#f8f0f0ff",
      textColor: "#ffffff",
      link: "/pages/video-call-appointment"
    },
  ];

  const validSlides = slides.filter(slide => slide.title && slide.image);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % validSlides.length);
    }, 5000);
    return () => clearInterval(interval);
  }, [validSlides.length]);

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % validSlides.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + validSlides.length) % validSlides.length);
  };

  const goToSlide = (index) => {
    setCurrentSlide(index);
  };

  const current = validSlides[currentSlide] || validSlides[0];

  if (validSlides.length === 0) {
    return (
      <div className="header-banner-container "  className="relative  bg-[#F7F3EE]">
        <div className="no-slides-message">
          <p>No slides available. Please add slide data.</p>
        </div>
        <style jsx>{`
          .no-slides-message {
            height: 300px;
            display: flex;
            align-items: center;
            justify-content: center;
            background: #f8f8f8;
            color: #666;
            font-size: 18px;
          }
        `}</style>
      </div>
    );
  }

  return (
    <div className="header-banner-container">
      {/* Top Offer Bar */}
      <div className="offer-bar">
      </div>

      {/* Main Banner Section */}
      <div 
        className="fashion-banner"
        style={{ 
          backgroundColor: current.backgroundColor,
          color: current.textColor || "#333"
        }}
      >
        <div className="banner-content">
          {/* Image section */}
          <div className="image-section">
          <img width={1200} src="/LunchEmployee.jpg" alt="" />
          </div>
        </div>
      </div>

      {/* Bottom Video Section */}
      <div className="bottom-video-section">
        <div className="video-container-wrapper">
          {/* Video Container */}
          <div className="video-card">
            <div className="video-wrapper">
              {/* YouTube Embed */}
            
            </div>
          </div>
        </div>
      </div>

      <style jsx>{`
        .header-banner-container {
          position: relative;
        }

        /* Offer Bar Styles */
        .offer-bar {
        
          color: white;
          padding: 10px 0;
          text-align: center;
          font-size: 14px;
          font-weight: 500;
        }

        /* Main Banner Styles */
        .fashion-banner {
          position: relative;
          width: 100%;
          height: 80vh;
          min-height: 600px;
          max-height: 800px;
          overflow: hidden;
        }

        .banner-content {
          display: flex;
          height: 100%;
          width: 100%;
          max-width: 1400px;
          margin: 0 auto;
        }

        .image-section {
          flex: 1;
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 40px;
        }

        .banner-image {
          width: 100%;
          height: 100%;
          max-height: 500px;
          object-fit: cover;
          border-radius: 10px;
          box-shadow: 0 8px 32px rgba(0, 0, 0, 0.1);
        }

        /* Bottom Video Section Styles */
        .bottom-video-section {
          width: 100%;
          padding: 0;
          background: #ffffff;
          display: flex;
          justify-content: center;
          align-items: center;
        }

        .video-container-wrapper {
          max-width: 100%;
          width: 100%;
        }

        .video-card {
          background: white;
          overflow: hidden;
        }

     

        .video-player {
          position: absolute;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
          border: none;
        }

        /* Responsive Design */
        @media (max-width: 1200px) {
          .fashion-banner {
            height: 70vh;
            min-height: 500px;
          }
        }

        @media (max-width: 1024px) {
          .fashion-banner {
            height: 60vh;
            min-height: 400px;
          }
          
          .banner-content {
            flex-direction: column;
          }
          
          .image-section {
            padding: 20px;
          }
          
          .banner-image {
            max-height: 300px;
          }
        }

        @media (max-width: 768px) {
          .fashion-banner {
            height: 50vh;
            min-height: 350px;
          }
        }

        @media (max-width: 480px) {
          .fashion-banner {
            height: 40vh;
            min-height: 300px;
          }
          
          .image-section {
            padding: 15px;
          }
        }
      `}</style>
    </div>
  );
};

export default HeaderWithBanner;