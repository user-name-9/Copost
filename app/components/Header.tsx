import { useState } from 'react';

const Header = () => {
  const [hoveredItem, setHoveredItem] = useState<string | null>(null);

  const menuItems = [
    { id: 'pricing', label: 'Pricing' },
    { id: 'newsletter', label: 'Newsletter' },
    { id: 'simulator', label: 'Simulator' },
    { id: 'blog', label: 'Blog' },
  ];

  return (
    <>
      {/* Grain background overlay */}
      <div 
        className="grain-overlay"
        style={{
          position: 'absolute',
          top: 0,
          left: 40,
          right: 0,
          height: '80px',
          opacity: 0.02,
          pointerEvents: 'none',
          backgroundImage: 'url(https://framerusercontent.com/images/6mcf62RlDfRfU61Yg5vb2pefpi4.png)',
          backgroundRepeat: 'repeat',
          backgroundPosition: 'left top',
          backgroundSize: '128px auto',
          borderRadius: 'inherit',
        }}
      />
      
      <header className="header-container">
        <div className="header-content">
          {/* Logo section */}
          <div className="logo-section">
            <img width={30} src="/Headerimage6.jpg" alt="" />
            <span className="logo-text">copost</span>
          </div>

          {/* Navigation menu */}
          <nav className="navigation-menu">
            {menuItems.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                className={`nav-item ${hoveredItem === item.id ? 'hovered' : ''}`}
                onMouseEnter={() => setHoveredItem(item.id)}
                onMouseLeave={() => setHoveredItem(null)}
              >
                <span className="nav-label">{item.label}</span>
              </a>
            ))}
          </nav>

          {/* User actions */}
          <div className="user-actions">
            <button className="login-btn">
              Log in
            </button>
          </div>
        </div>
      </header>

      <style jsx>{`
        .header-container {
          width: 100%;
          height: 80px;
          border-bottom: 1px solid rgba(37, 99, 235, 0.1);
          position: relative;
          overflow: hidden;
        }

        .header-content {
          max-width: 1264.67px;
          height: 100%;
          margin: 0 auto;
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 0 24px;
          position: relative;
          left: 70px;
          z-index: 1;
        }

        .logo-section {
          display: flex;
          align-items: center;
          gap: 8px;
        }

        .logo-text {
          font-size: 20px;
          font-weight: 600;
          color: #171717;
          background: linear-gradient(135deg, #141414ff, #000000ff);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
          letter-spacing: -0.5px;
          font-family: Sametype Meno, monospace;
        }

        .navigation-menu {
          display: flex;
          align-items: center;
          gap: -14px;
          position: relative;
          right: 330px;
        }

        .nav-item {
          display: flex;
          align-items: center;
          gap: 0px;
          padding: 10px 16px;
          text-decoration: none;
          color: rgba(102, 101, 101, 1);
          // color: #252424;
          font-family: sans-serif;
          font-weight: 650;
          font-size: 13px;
          letter-spacing: 0.3px;
          word-spacing:6px;
          border-radius: 8px;
          transition: all 0.3s ease;
          position: relative;
          background: transparent;
          border: none;
          cursor: pointer;
        }

        .nav-item:hover,
        .nav-item.hovered {
          color: #3B82F6;
        }

        .nav-label {
          transition: all 0.3s ease;
        }

        .user-actions {
          display: flex;
          align-items: center;
          gap: 12px;
        }

        .login-btn {
          padding: 10px 20px;
          background: transparent;
          border: none;
          border-radius: 8px;
          color: #020202ff;
          font-weight: 400;
          line-height: normal;
          font-size: 14px;
          cursor: pointer;
          position: relative;
          right: 100px;
          transition: all 0.3s ease;
        }

        .login-btn::after {
          content: '';
          position: absolute;
          bottom: 6px;
          left: 50%;
          transform: translateX(-50%);
          width: 50%;
          height: 1.5px;
          background-color: #141313ff;
          transition: all 0.3s ease;
        }

        .login-btn:hover::after {
          width: 60%;
        }

        .login-btn:hover {
          color: #000000;
        }

         /* underline tied to the text so it sits close to the baseline */
+        .login-text {
+          position: relative;
+          display: inline-block;
           bottom: 20px;
            line-height: 1;
            
+        }
+

        .grain-overlay {
          z-index: 0;
        }

        @media (max-width: 1264px) {
          .header-content {
            padding: 0 16px;
          }
          
          .navigation-menu {
            gap: 2px;
          }
          
          .nav-item {
            padding: 10px 12px;
          }
        }

        @media (max-width: 1024px) {
          .nav-label {
            display: none;
          }
          
          .nav-item {
            padding: 12px;
          }
          
          .logo-text {
            font-size: 20px;
          }
        }
      `}</style>
    </>
  );
};

export default Header;