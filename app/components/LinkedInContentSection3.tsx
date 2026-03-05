import React from 'react';

const LinkedInTeamEffort = () => {
  return (
    <div className="min-h-screen  bg-[#F7F3EE] pt-45 flex items-center justify-center p-8 ">
      <div className="max-w-6xl w-full">
        {/* Header */}
        <div className="text-center mb-20 relative">
          {/* Decorative elements */}
          <div className="absolute top-0 left-20 ">
           <img src="/redstar.jpg" alt=""  className="relative left-[-30px] top-10" />
          </div>
          
          <div className="absolute top-0 right-20 ">
           <img src="/bluestar.jpg" alt=""  className="relative left-[-30px] bottom-20"/>
          </div>

          <h1 className="text-5xl font-black mb-4">
           
            
           
             <img width={550} src="/LinkedinTeam.jpg" alt=""  className="relative left-[320px] top-[-20] " />
          </h1>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-1">
          {/* Card 1 - Low Leads */}
          <div className="text-center group">
            <div className="mb-6 flex justify-center ">
              <div className="w-50 h-22  flex items-center justify-center transform transition-all duration-500 group-hover:scale-110 group-hover:rotate-6">
              <img width={100} src="/inimage1.jpg" alt="" />
              </div>
            </div>
            <h3 className="text-2xl font-black mb-3 text-black">LOW LEADS FROM LINKEDIN</h3>
            <p className="text-gray-600 text-0xl leading-relaxed">
              Increase your volume and outreach with our platform,
              <br />
              boosting your chances of lead generation success.
            </p>
          </div>

          {/* Card 2 - Struggling with Motivation */}
          <div className="text-center group">
            <div className="mb-6 flex justify-center">
              <div className="w-25 h-22  flex items-center justify-center transform transition-all duration-500 group-hover:scale-110 group-hover:rotate-6">
               <img width={100} src="/inimage2.jpg" alt="" />
              </div>
            </div>
            <h3 className="text-2xl font-black mb-3 text-black">STRUGGLING WITH MOTIVATION</h3>
            <p className="text-gray-600 text-1xl leading-relaxed">
              Let a dedicated community manager handle account
              <br />
              management and posting for everyone.
            </p>
          </div>

          {/* Card 3 - Tough Competition */}
          <div className="text-center group">
            <div className="mb-6 mt-10 flex justify-center">
              <div className="w-25 h-22  rotate-45 flex items-center justify-center transform transition-all duration-500 group-hover:scale-110 group-hover:rotate-[51deg]">
                <img width={150} src="/inimage3.jpg" alt="" />
              </div>
            </div>
            <h3 className="text-2xl font-black mb-3 text-black">TOUGH COMPETITION</h3>
            <p className="text-gray-600 text-1xl leading-relaxed">
              Join forces with your team to stand out and succeed together
              <br />
              in competitive markets.
            </p>
          </div>

          {/* Card 4 - Concerned About Team Costs */}
          <div className="text-center group">
            <div className="mb-6 mt-10 flex justify-center">
              <div className="w-25 h-22  flex items-center justify-center transform transition-all duration-500 group-hover:scale-110 group-hover:rotate-6 overflow-hidden">
           <div
  style={{
    backgroundColor: "rgba(252, 247, 247, 0.68)",
    // display: "inline-block",
    padding: "8px",
  }}
>
  <img width={150} src="/inimage4.jpg" alt="" />
</div>

              </div>
            </div>
            <h3 className="text-2xl font-black mb-3 text-black">CONCERNED ABOUT TEAM COSTS</h3>
            <p className="text-gray-600 text-1xl leading-relaxed">
              Your team becomes a direct ROI asset by leveraging our
              <br />
              platform to streamline content creation and drive results.
            </p>
          </div>
        </div>
      </div>

      <style jsx>{`
        @keyframes float {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-15px); }
        }
        
        @keyframes float-delayed {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-12px); }
        }
        
        @keyframes wiggle {
          0%, 100% { transform: rotate(-45deg) translateX(0); }
          25% { transform: rotate(-45deg) translateX(-3px); }
          75% { transform: rotate(-45deg) translateX(3px); }
        }
        
        @keyframes spin-slow {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        
        @keyframes bounce-slow {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-20px); }
        }
        
        @keyframes pulse-slow {
          0%, 100% { opacity: 1; transform: scale(1); }
          50% { opacity: 0.8; transform: scale(0.95); }
        }
        
        .animate-float {
          animation: float 3s ease-in-out infinite;
        }
        
        .animate-float-delayed {
          animation: float-delayed 3.5s ease-in-out infinite;
        }
        
        .animate-wiggle {
          animation: wiggle 2s ease-in-out infinite;
        }
        
        .animate-spin-slow {
          animation: spin-slow 20s linear infinite;
        }
        
        .animate-bounce-slow {
          animation: bounce-slow 3s ease-in-out infinite;
        }
        
        .animate-pulse-slow {
          animation: pulse-slow 2s ease-in-out infinite;
        }
      `}</style>
    </div>
  );
};

export default LinkedInTeamEffort;