"use client";
import { useState } from "react";

export default function EmployeeSimulator() {
  const [employees, setEmployees] = useState(33);
  const [posts, setPosts] = useState(18);
  const [viewsPerPost, setViewsPerPost] = useState(17897);

  const totalViews = employees * posts * viewsPerPost;

  return (
    <div
      style={{
        width: "100%",
        height: "457.6px",
        backgroundColor: "#F7F1EB",
        display: "flex",
        padding: "40px",
        gap: "90px",
        borderRadius: "16px",
        margin: "0 auto",
      }}
    >
      {/* LEFT SIDE */}
      <div style={{ 
      width: "100%", 
      minHeight: "400px",
      backgroundColor: "#F5F1ED",
      position: "relative",
      right:"60px",
      bottom:"60px",
      overflow: "hidden"
    }}>
      {/* Animated Capsule */}
      <img width={90} src="/CopostCapsule.jpg" alt=""  className="relative left-[445px] top-12" />

      {/* Content Section */}
      <div style={{ 
        width: "100%", 
        paddingTop: "100px",
        position: "relative",
        left: "140px", 
        top: "20px"
      }}>
        <h1
          style={{
            fontSize: "30px",
            fontWeight: "900",
            lineHeight: "0",
            textTransform: "uppercase",
            marginBottom: "0",
          }}
        >
          EMPLOYEE ADVOCACY
        </h1>
        <div style={{ marginTop: "15px" }}>
         <img width={260} src="/Simulatorimage.jpg" alt=""   className="relative right-[24px]" />
        </div>
        <p style={{ 
          marginTop: "10px", 
          fontSize: "16px", 
          maxWidth: "420px",
          color: "#666",
          lineHeight: "1.6"
        }}>
          Estimate how many total views you could reach with an employee
          advocacy strategy.
        </p>
      </div>

      {/* CSS Animations */}
      <style>{`
        @keyframes float {
          0%, 100% {
            transform: translateY(0px);
          }
          50% {
            transform: translateY(-15px);
          }
        }
        
        @keyframes rotate {
          0% {
            transform: rotate(0deg);
          }
          100% {
            transform: rotate(360deg);
          }
        }
      `}</style>
    </div>
      {/* RIGHT SIDE - SIMULATOR */}
    <div
  style={{
    width: "100%",
    backgroundColor: "#E9F0FF",
    padding: "30px",
    borderRadius: "6px",
    display: "flex",
    flexDirection: "column",
    position: 'relative',
    bottom: '4px',
    right:'40px',
    gap: "20px",
  }}
>
  {/* Employees */}
  <div>
    <label style={{ fontSize: "12px", fontWeight: "600", color: "#4A5568" }}>
      Number of employees: <span style={{ color: "#3E73FF", fontSize: "20px" }}>{employees}</span>
    </label>

    <div style={{ display: "flex", alignItems: "center", gap: "1px", marginTop: "10px" }}>
      <span style={{ fontSize: "20px" }}>😐</span>
      <span style={{ fontSize: "12px", color: "#718096", minWidth: "15px" }}>1</span>
      
      <input
        type="range"
        min="1"
        max="50"
        value={employees}
        onChange={(e) => setEmployees(Number(e.target.value))}
        style={{ 
          width: "100%",
          accentColor: "#3E73FF"
        }}
      />
      
      <span style={{ fontSize: "12px", color: "#718096", minWidth: "20px" }}>50</span>
      <span style={{ fontSize: "20px" }}>🤩</span>
    </div>
  </div>

  {/* Posts */}
  <div>
    <label style={{ fontSize: "12px", fontWeight: "600", color: "#4A5568" }}>
      Average Posts per Employee / month: <span style={{ color: "#3E73FF", fontSize: "20px" }}>{posts}</span>
    </label>
    
    <div style={{ display: "flex", alignItems: "center", gap: "1px", marginTop: "10px" }}>
      <span style={{ fontSize: "20px" }}>😐</span>
      <span style={{ fontSize: "12px", color: "#718096", minWidth: "15px" }}>1</span>
      
      <input
        type="range"
        min="1"
        max="20"
        value={posts}
        onChange={(e) => setPosts(Number(e.target.value))}
        style={{ 
          width: "100%",
          accentColor: "#3E73FF"
        }}
      />
      
      <span style={{ fontSize: "12px", color: "#718096", minWidth: "20px" }}>20</span>
      <span style={{ fontSize: "20px" }}>🤩</span>
    </div>
  </div>

  {/* Views Per Post */}
  <div>
    <label style={{ fontSize: "12px", fontWeight: "600", color: "#4A5568" }}>
      Average Views per Post: <span style={{ color: "#3E73FF", fontSize: "20px" }}>{viewsPerPost.toLocaleString()}</span>
    </label>
    
    <div style={{ display: "flex", alignItems: "center", gap: "1px", marginTop: "10px" }}>
      <span style={{ fontSize: "20px" }}>😐</span>
      <span style={{ fontSize: "12px", color: "#718096", minWidth: "20px" }}>1k</span>
      
      <input 
        type="range"
        min="1000"
        max="20000"
        value={viewsPerPost}
        onChange={(e) => setViewsPerPost(Number(e.target.value))}
        style={{ 
          width: "100%",
          accentColor: "#3E73FF"
        }}
      />
      
      <span style={{ fontSize: "12px", color: "#718096", minWidth: "25px" }}>20k</span>
      <span style={{ fontSize: "20px" }}>🤩</span>
    </div>
  </div>

  {/* Total Views */}
  <div
    style={{
      marginTop: "2px",
      backgroundColor: "#3E73FF",
      padding: "14px 28px 10px 18px",
      paddingRight:"20px",
      marginRight:"180px",
      marginBottom:"40px",
      borderRadius: "10px",
      color: "white",
      fontSize: "14px",
      fontWeight: "600",
      textAlign: "start",
    }}
  >
    Total Views per month: {totalViews.toLocaleString("en-US")}
  </div>
</div>
    </div>
  );
}
