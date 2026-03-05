'use client';

import React, { useState, useEffect } from 'react';

const HeaderWithBanner = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isVideoPlaying, setIsVideoPlaying] = useState(false);

  const slides = [
    {
      id: 1,
      title: "WEDDING STYLES UNDER $500",
      subtitle: "Exclusive Collection",
      description: "Discover beautiful wedding outfits at amazing prices",
      image: "/newimage.jpg",
      link: "/collections/wedding-collection"
    },
    {
      id: 2,
      title: "GLAM FEST",
      subtitle: "With Tamannaah Bhatia",
      description: "Join the biggest fashion festival of the season",
      image: "/Heroimage.jpg",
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

  const current = validSlides[currentSlide] || validSlides[0];

  if (validSlides.length === 0) {
    return (
      <div className="no-slides-message">
        <p>No slides available. Please add slide data.</p>
      </div>
    );
  }

  return (
    <div className="header-banner-container" className="relative  top-8">
      {/* Bottom Section with Heading and Video */}
      <div className="bottom-section">
        {/* Top Left - Logo Card */}
        <div className="logo-card">
       
        </div>

        {/* Top Left - Blue Shape with Stripes */}
        <div className="shape-left ">
         <img width={150} height={80} src="/Herosection1.jpg" alt="" />
        </div>

        {/* Top Right - Chat Bubble */}
     

        {/* Right Side - Red Circle with Stripes */}
        <div className="shape-right">
         <img width={150} height={80} src="/HeroSection2.jpg" alt="" />
        </div>

        {/* Bottom Left - Blue Star */}
        /
        {/* Bottom Right - Red Envelope */}
     

        {/* Main Heading */}
        <div className="main-heading">
           <img width={700} src="/10XCompanys.jpg" alt="" />

          <p className="subheading"  className="relative  top-8">Start your employee advocacy program with copost.</p>
          
          {/* Three Arrows */}
          <div className="arrows-container">
          
          </div>
        </div>

   
       
        {/* LinkedIn Verified Badge */}
       <div
  style={{
    display: "flex",
    alignItems: "center",
    gap: "8px",
    fontSize: "14px",
    position:'relative',
    bottom:'10px',
    color: "#111",
  }}
>
  <svg
    width="10"
    height="10"
    viewBox="0 0 24 24"
    fill="none"
    style={{ flexShrink: 0 }}
  >
    <path
      d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"
      fill="#0A66C2"
    />
  </svg>

  <span style={{ fontWeight: 600,fontSize:'10px', color:'rgb(111, 107, 107)' }}>
    LinkedIn Verified
  </span>

  <span style={{ color: "rgb(111, 107, 107)" ,fontSize:'10px'}}>
    No card required
  </span>
</div>




        {/* Laptop/Device Frame */}
        <div className="laptop-frame" >
          <div className="screen-bezel">
            {/* Browser bar */}
            <div className="browser-bar">
              <div className="browser-dots">
                <span className="dot red"></span>
                <span className="dot yellow"></span>
                <span className="dot green"></span>
              </div>
            </div>

            {/* Screen content */}
            <div className="screen-content">
              {/* Content card */}
              <div className="content-card">
                <img 
                  src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop" 
                  alt="Nathan" 
                  className="profile-photo"
                />
                <div className="profile-name">Nathan</div>
              </div>

             <img
  src="/Announcementimage.jpg"
  alt=""
  className="relative left-92 top-60 bg-[#C5CBD8] rounded-[15px]"
/>

              <div className="publish-date">
                <span className="date-label" className="relative  text-1xl tracking-[0.2px]">Publish date</span>
                <div className="date-input">
                  <span className="cursor-blink">|</span>
                </div>
              </div>
            </div>
          </div>

          {/* Laptop base */}
          <div className="laptop-base"></div>
          <div className="laptop-stand"></div>
        </div>

        {/* Video Play Button */}
       
        
        {/* Video Modal */}
        {/* {isVideoPlaying && (
          <div className="video-modal" onClick={() => setIsVideoPlaying(false)}>
            <div className="video-modal-content" onClick={(e) => e.stopPropagation()}>
              <button className="close-btn" onClick={() => setIsVideoPlaying(false)}>
                <svg width="24" height="24" viewBox="0 0 24 24" fill="white">
                  <path d="M19 6.41L17.59 5 12 10.59 6.41 5 5 6.41 10.59 12 5 17.59 6.41 19 12 13.41 17.59 19 19 17.59 13.41 12z"/>
                </svg>
              </button>
              <video 
                controls 
                autoPlay
                className="video-player"
              >
                <source src="/demo-video.mp4" type="video/mp4" />
                Your browser does not support the video tag.
              </video>
            </div>
          </div>
        )} */}
      </div>
 

      <style jsx>{`
        .header-banner-container {
          position: relative;
          top:10px;
          background: #F8F6F4;
          min-height: 100vh;
        }

        .no-slides-message {
         width: 100%;
          height: 200px;
          display: flex;
          align-items: center;
          justify-content: center;
          background: #f8f8f8;
          color: #666;
          font-size: 18px;
        }

        /* Bottom Section */
        .bottom-section {
          position: relative;
          top:40px;
          width: 100%;
          min-height: 100vh;
          background: #F8F6F4;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          padding: 80px 40px 100px;
          overflow: hidden;
        }

        /* Decorative Elements */
       

       
        // .star-icon {
        //   position: absolute;
        //   bottom: -15px;
        //   left: 15px;
        // }

        .text-learned {
          font-size: 10px;
          font-style: italic;
          color: #333;
          margin-top: 8px;
        }

        .shape-left {
          position: absolute;
          left: 40px;
          top: 120px;
          z-index: 1;
        }

        .chat-bubble {
          position: absolute;
          right: 80px;
          top: 20px;
          z-index: 1;
        }

        .shape-right {
          position: absolute;
          right: 20px;
          top: 120px;
          z-index: 1;
        }

        .star-bottom-left {
          position: absolute;
          left: 180px;
          bottom: 180px;
          z-index: 1;
        }

        .envelope-icon {
          position: absolute;
          right: 150px;
          bottom: 200px;
          z-index: 1;
        }

        .envelope-icon svg {
          filter: drop-shadow(0 2px 4px rgba(0, 0, 0, 0.1));
        }

        /* Arrows Container */
        .arrows-container {
          display: flex;
          justify-content: center;
          gap: 60px;
          margin-top: 30px;
        }

        /* Main Heading */
        .main-heading {
          text-align: center;
          margin-bottom: 40px;
          z-index: 10;
          position: relative;
        }

        .heading-text {
          font-size: 2.5rem;
          font-weight: 900;
          color: rgb(37,36,36);
          line-height: 1.2;
          margin-bottom: 20px;
          letter-spacing: -1px;
        }

        .circle-highlight {
          display: inline-block;
          position: relative;
        }

        .circle-highlight::before {
          content: '';
          position: absolute;
          width: 110%;
          height: 110%;
          border: 4px solid #FF6B6B;
          border-radius: 50%;
          top: 50%;
          left: 50%;
          transform: translate(-50%, -50%) rotate(-5deg);
          z-index: -1;
        }

        .ribbon-highlight {
          background: linear-gradient(90deg, #FF6B6B 0%, #FF8E8E 100%);
          color: white;
          padding: 8px 30px;
          display: inline-block;
          position: relative;
          font-weight: 900;
          letter-spacing: 1px;
        }

        .ribbon-highlight::after {
          content: '';
          position: absolute;
          right: -20px;
          top: 0;
          width: 0;
          height: 0;
          border-style: solid;
          border-width: 30px 0 30px 20px;
          border-color: transparent transparent transparent #FF8E8E;
        }

        .subheading {
          font-size: 1.1rem;
          color: #666;
          font-weight: 400;
        }

        /* LinkedIn Badge - Removed */

        /* Laptop Frame */
        .laptop-frame {
          position: relative;
          
          width: 900px;
          max-width: 90%;
          z-index: 10;
          margin-top: 68px;
        }

        .screen-bezel {
          background: #1a1a1a;
          border-radius: 16px 16px 8px 8px;
          padding: 6px 6px 0 6px;
          box-shadow: 0 25px 70px rgba(0, 0, 0, 0.35);
        }

        .browser-bar {
          background: #B8BFCC;
          height: 35px;
          border-radius: 12px 12px 0 0;
          display: flex;
          align-items: center;
          padding: 0 15px;
        }

        .browser-dots {
          display: flex;
          gap: 7px;
        }

        .dot {
          width: 12px;
          height: 12px;
          border-radius: 50%;
        }

        .dot.red { background: #FF5F57; }
        .dot.yellow { background: #FEBC2E; }
        .dot.green { background: #28C840; }

        .screen-content {
          background: #C5CBD8;
          height: 400px;
          display: flex;
          align-items: flex-start;
          justify-content: center;
          padding: 60px 40px;
          gap: 100px;
        }

        .content-card {
          background: white;
          border-radius: 10px;
          padding: 20px;
          display: flex;
          flex-direction: column;
          align-items: center;
          box-shadow: 0 8px 24px rgba(0, 0, 0, 0.12);
         
        }

        .profile-photo {
          width: 120px;
          height: 120px;
          border-radius: 10px;
       
          margin-bottom: 15px;
          box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
        }

        .profile-name {
          font-size: 16px;
          font-weight: 600;
          color: #1a1a1a;
        }

        .publish-date {
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 10px;
        }

        .date-label {
          font-size: 13px;
          color: #666;
          font-weight: 500;
        }

        .date-input {
          width: 120px;
          height: 36px;
          background: white;
          border: 2px solid #ddd;
          border-radius: 6px;
          display: flex;
          align-items: center;
          padding: 0 12px;
        }

        .cursor-blink {
          animation: blink 1s infinite;
          font-size: 20px;
          color: #333;
        }

        @keyframes blink {
          0%, 49% { opacity: 1; }
          50%, 100% { opacity: 0; }
        }

        .laptop-base {
          height: 10px;
          background: linear-gradient(180deg, #2a2a2a 0%, #1a1a1a 100%);
          border-radius: 0 0 8px 8px;
          margin: 0 -8px;
        }

        .laptop-stand {
          height: 18px;
          width: 220px;
          background: linear-gradient(180deg, #1a1a1a 0%, #0a0a0a 100%);
          margin: 0 auto;
          border-radius: 0 0 24px 24px;
          position: relative;
          top: -2px;
        }

        /* Video Play Button */
        .video-play-btn {
          position: absolute;
          bottom: 120px;
          right: 150px;
          width: 70px;
          height: 70px;
          background: #2D2D2D;
          border: none;
          border-radius: 14px;
          cursor: pointer;
          display: flex;
          align-items: center;
          justify-content: center;
          box-shadow: 0 8px 24px rgba(0, 0, 0, 0.3);
          transition: all 0.3s;
          z-index: 20;
        }

        .video-play-btn:hover {
          transform: scale(1.1);
          box-shadow: 0 12px 32px rgba(0, 0, 0, 0.4);
          background: #1a1a1a;
        }

        .video-play-btn svg {
          margin-left: 4px;
        }

        /* Video Modal */
        .video-modal {
          position: fixed;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          background: rgba(0, 0, 0, 0.9);
          display: flex;
          align-items: center;
          justify-content: center;
          z-index: 9999;
          animation: fadeIn 0.3s ease;
        }

        @keyframes fadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }

        .video-modal-content {
          position: relative;
          width: 90%;
          max-width: 1200px;
          background: #000;
          border-radius: 16px;
          overflow: hidden;
          box-shadow: 0 20px 60px rgba(0, 0, 0, 0.5);
        }

        .close-btn {
          position: absolute;
          top: 20px;
          right: 20px;
          width: 40px;
          height: 40px;
          background: rgba(255, 255, 255, 0.2);
          border: none;
          border-radius: 50%;
          cursor: pointer;
          display: flex;
          align-items: center;
          justify-content: center;
          z-index: 10;
          transition: all 0.3s;
          backdrop-filter: blur(10px);
        }

        .close-btn:hover {
          background: rgba(255, 255, 255, 0.3);
          transform: scale(1.1);
        }

        .video-player {
          width: 100%;
          height: auto;
          max-height: 85vh;
          display: block;
        }

        /* Responsive Design */
        @media (max-width: 1024px) {
          .heading-text {
            font-size: 2.5rem;
          }

          .laptop-frame {
            width: 700px;
          }

          .screen-content {
            height: 350px;
            padding: 40px 30px;
            gap: 60px;
          }

          .logo-card,
          .chat-bubble,
          .shape-left,
          .shape-right,
          .star-bottom-left,
          .envelope-icon {
            display: none;
          }
        }

        @media (max-width: 768px) {
          .heading-text {
            font-size: 2rem;
          }

          .bottom-section {
            padding: 40px 20px 80px;
          }

          .laptop-frame {
            width: 100%;
          }

          .screen-content {
            height: 300px;
            flex-direction: column;
            gap: 30px;
            padding: 30px 20px;
          }

          .profile-photo {
            width: 100px;
            height: 100px;
          }

          .video-play-btn {
            width: 60px;
            height: 60px;
            bottom: 80px;
            right: 80px;
          }
        }

        @media (max-width: 480px) {
          .heading-text {
            font-size: 1.5rem;
          }

          .bottom-section {
            padding: 30px 15px 60px;
          }

          .screen-content {
            height: 250px;
          }

          .profile-photo {
            width: 80px;
            height: 80px;
          }

          .video-play-btn {
            width: 50px;
            height: 50px;
            bottom: 60px;
            right: 60px;
          }
        }
      `}</style>
    </div>
  );
};

export default HeaderWithBanner;