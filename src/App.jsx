import React, { useState } from 'react';
import logo from '../../assets/logo.png';
import leftSide from '../../assets/leftSide.png';

export default function App() {
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    alert('Sign In submitted successfully!');
  };

  return (
    <div className="flex w-screen h-screen overflow-hidden select-none">
      {/* Left Panel: Hero Banner (Takes ~66.6% width, hidden on smaller screens) */}
      <div 
        className="flex-[2] bg-[length:100%_100%] bg-center bg-no-repeat relative shadow-[10px_0_30px_rgba(0,0,0,0.15)] z-[2] hidden md:block"
        style={{ backgroundImage: `url(${leftSide})` }}
      >
        {/* Logo Overlay */}
        <div className="absolute top-[18%] left-1/2 -translate-x-1/2 -translate-y-1/2 z-10 flex items-center justify-center">
          <img 
            src={logo} 
            alt="DaitchPro Logo" 
            className="max-w-[240px] h-auto object-contain drop-shadow-[0_4px_15px_rgba(0,0,0,0.3)]" 
          />
        </div>
      </div>

      {/* Right Panel: Form Area (Takes ~33.3% width) */}
      <div className="flex-1 bg-[#eef1f6] flex justify-center items-center p-4 md:p-10 relative z-[1] w-full">
        {/* Card Wrapper */}
        <div className="relative w-[375px] max-w-full">
          {/* Registration Card: shadow & glassmorphism */}
          <div className="relative w-full bg-[rgba(255,255,255,0.002)] shadow-[0px_25px_50px_-12px_rgba(0,0,0,0.25)] rounded-[32px] z-0 backdrop-blur-[25px] saturate-[110%] bg-[#eef1f6]/70 border border-white/70 flex flex-col p-[24px_22px] items-center">
            
            {/* Secure Administrator Access Badge */}
            <div className="flex flex-row items-center justify-center p-0 gap-[9px] m-[0_auto_16px_auto] select-none">
              <svg className="flex-none order-0 grow-0" width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M18 8H20C20.5523 8 21 8.44772 21 9V21C21 21.5523 20.5523 22 20 22H4C3.44772 22 3 21.5523 3 21V9C3 8.44772 3.44772 8 4 8H6V7C6 3.68629 8.68629 1 12 1C15.3137 1 18 3.68629 18 7V8ZM16 8V7C16 4.79086 14.2091 3 12 3C9.79086 3 8 4.79086 8 7V8H16ZM7 11V13H9V11H7ZM7 14V16H9V14H7ZM7 17V19H9V17H7Z" fill="#3C995B"/>
                <path d="M13.6665 16.3204L17.4967 12.4902L18.086 13.0795L13.6665 17.4989L11.0149 14.8473L11.6042 14.258L13.6665 16.3204Z" fill="white"/>
              </svg>
              <span className="w-[221px] h-[20px] font-roboto font-medium text-[14px] leading-[20px] flex items-center text-center text-[#3C995B] flex-none order-1 grow-0">
                SECURE ADMINISTRATOR ACCESS
              </span>
            </div>

            {/* Header */}
            <h2 className="text-[30px] font-bold text-[#0f172a] text-center mb-2 tracking-[-0.5px]">
              Sign In
            </h2>
            <p className="text-[13.5px] font-semibold text-[#64748b] text-center mb-4">
              Access the DaitchPro monitoring Platform
            </p>

            {/* Login Form */}
            <form onSubmit={handleSubmit} className="flex flex-col items-start p-0 gap-4 w-[331px]">
              {/* Frame 2147228976 */}
              <div className="flex flex-col items-start p-0 gap-4 w-[331px] h-auto flex-none order-0 self-stretch grow-0">
                {/* Frame 2147228975 */}
                <div className="flex flex-col items-start p-0 gap-3 w-[331px] h-auto flex-none order-0 self-stretch grow-0">
                  
                  {/* Email Input Wrapper (input.w-full) */}
                  <div className="box-border flex flex-row items-center p-[10px_16px_11px] w-[331px] h-[37px] bg-white border border-[rgba(95,150,126,0.62)] rounded-[10px] flex-none order-0 self-stretch grow-0 focus-within:border-[#3C995B] focus-within:ring-2 focus-within:ring-[#3C995B]/15 transition-all">
                    <input 
                      type="email" 
                      id="email" 
                      className="border-none bg-transparent p-0 m-0 w-full h-full outline-none font-roboto font-normal text-[14px] leading-[16px] flex items-center text-[#484848] placeholder:text-[rgba(72,72,72,0.6)]" 
                      placeholder="Administrator Email" 
                      required 
                    />
                  </div>

                  {/* Password Input Container (input.w-full) */}
                  <div className="flex flex-col items-center p-0 gap-1 w-[330px] h-auto flex-none order-1 grow-0">
                    {/* Password Input Wrapper (input.w-full/Variant3) */}
                    <div className="box-border flex flex-row justify-between items-center p-[10px_16px_11px] w-[330px] h-[37px] bg-white border border-[rgba(95,150,126,0.62)] rounded-[10px] flex-none order-0 self-stretch grow-0 focus-within:border-[#3C995B] focus-within:ring-2 focus-within:ring-[#3C995B]/15 transition-all">
                      <input 
                        type={showPassword ? "text" : "password"} 
                        id="password" 
                        className="border-none bg-transparent p-0 m-0 w-full h-full outline-none font-roboto font-normal text-[14px] leading-[16px] flex items-center text-[#484848] placeholder:text-[rgba(72,72,72,0.6)]" 
                        placeholder="Password" 
                        required 
                      />
                      {/* Component 43 (eye icon toggle) */}
                      <button 
                        type="button" 
                        onClick={() => setShowPassword(!showPassword)}
                        className="bg-none border-none p-0 m-0 w-4 h-4 cursor-pointer flex items-center justify-center relative shrink-0" 
                        aria-label="Toggle password visibility"
                      >
                        <svg className="w-4 h-4" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
                          <path 
                            className={`stroke-2 transition-all ${showPassword ? 'stroke-[#3C995B]' : 'stroke-[#484848]'}`}
                            d="M1 8S3.5 3 8 3 15 8 15 8 12.5 13 8 13 1 8 1 8Z" 
                            strokeWidth="1.5" 
                            strokeLinecap="round" 
                            strokeLinejoin="round"
                          />
                          <circle 
                            className={`stroke-2 transition-all ${showPassword ? 'stroke-[#3C995B]' : 'stroke-[#484848]'}`}
                            cx="8" 
                            cy="8" 
                            r="2" 
                            strokeWidth="1.5"
                          />
                        </svg>
                      </button>
                    </div>
                  </div>
                </div>

                {/* Options Row (Frame 2147228974) */}
                <div className="flex flex-row justify-between items-end p-0 gap-[64px] w-[330px] h-[20px] flex-none order-1 self-stretch grow-0">
                  {/* Remember Password wrapper (Frame 2147228973) */}
                  <label className="flex flex-row items-center p-0 gap-[9px] w-[144px] h-[20px] cursor-pointer select-none flex-none order-0 grow-0" htmlFor="rememberMe">
                    {/* Check Box */}
                    <div className="w-5 h-5 opacity-[0.62] relative flex-none order-0 grow-0">
                      <input 
                        type="checkbox" 
                        id="rememberMe" 
                        checked={rememberMe}
                        onChange={() => setRememberMe(!rememberMe)}
                        className="peer hidden" 
                      />
                      {/* Rectangle 4570 */}
                      <span className="box-border absolute inset-0 border border-[rgba(95,150,126,0.62)] rounded-[4px] bg-white transition-all peer-checked:bg-[#3C995B] peer-checked:border-[#3C995B] after:content-[''] after:absolute after:hidden after:left-[5px] after:top-[2px] after:w-[4px] after:h-[8px] after:border-white after:border-r-2 after:border-b-2 after:rotate-45 peer-checked:after:block"></span>
                    </div>
                    <span className="w-[115px] h-[16px] font-roboto font-normal text-[12px] leading-[130%] text-[#484848] flex-none order-1 grow-0">
                      Remember Password
                    </span>
                  </label>
                  {/* Forgot Password link */}
                  <a href="#" className="w-[92px] h-[16px] font-roboto font-medium text-[12px] leading-[130%] text-[#3C995B] hover:underline flex-none order-1 grow-0">
                    Forgot Password
                  </a>
                </div>
              </div>

              {/* Button (Submit button) */}
              <button 
                type="submit" 
                className="box-border flex flex-col justify-center items-center p-[24px_32px] gap-6 w-[331px] h-[44px] bg-submit-gradient border border-white shadow-[0px_0px_30px_rgba(0,0,0,0.15)] backdrop-blur-[39.45px] rounded-xl flex-none order-1 self-stretch grow-0 cursor-pointer active:scale-[0.98] hover:opacity-[0.97] transition-all"
              >
                <span className="w-[55px] h-[21px] font-roboto font-medium text-[18px] leading-[21px] text-[#000000] flex-none order-0 grow-0 flex items-center justify-center">
                  Sign in
                </span>
              </button>
            </form>

            {/* Audit/Log Info Box */}
            <div className="box-border flex gap-3 items-center p-[10px_14px] mt-4 border border-[#484848]/15 rounded-[10px] bg-white/35 w-[331px]">
              <div className="shrink-0 text-[#484848] flex items-center justify-center">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path>
                  <polyline points="9 11 11 13 15 9"></polyline>
                </svg>
              </div>
              <p className="font-roboto text-[11.5px] leading-[140%] text-[#484848] m-0">
                "All administrator access and monitoring activity is securely logged and audited."
              </p>
            </div>

          </div>
        </div>
      </div>
    </div>
  );
}
