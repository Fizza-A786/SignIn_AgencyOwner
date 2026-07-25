import React, { useState } from 'react';
import logo from './assets/logo.png';
import agencyOwnerImage from './assets/agency owner.png';

export default function App() {
  const [selectedRole, setSelectedRole] = useState('affiliate');
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [agreeTerms, setAgreeTerms] = useState(false);

  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    companyName: '',
    password: '',
    confirmPassword: '',
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.id]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (formData.password !== formData.confirmPassword) {
      alert('Passwords do not match!');
      return;
    }
    if (!agreeTerms) {
      alert('Please agree to the Terms of Service and Privacy Policy.');
      return;
    }
    alert(`Account created successfully for ${formData.fullName} as ${selectedRole}!`);
  };

  const roles = [
    {
      id: 'agency_owner',
      label: 'Agency Owner',
      icon: (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M9 13V16H15V13H22V20C22 20.5523 21.5523 21 21 21H3C2.44772 21 2 20.5523 2 20V13H9ZM11 11H13V14H11V11ZM7 5V2C7 1.44772 7.44772 1 8 1H16C16.5523 1 17 1.44772 17 2V5H21C21.5523 5 22 5.44772 22 6V11H15V9H9V11H2V6C2 5.44772 2.44772 5 3 5H7ZM9 3V5H15V3H9Z" fill="currentColor"/>
        </svg>
      )
    },
    {
      id: 'client',
      label: 'Client',
      icon: (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M4 22C4 17.5817 7.58172 14 12 14C16.4183 14 20 17.5817 20 22H4ZM12 13C8.685 13 6 10.315 6 7C6 3.685 8.685 1 12 1C15.315 1 18 3.685 18 7C18 10.315 15.315 13 12 13Z" fill="currentColor"/>
        </svg>
      )
    },
    {
      id: 'affiliate',
      label: 'Affiliate',
      icon: (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M14.415 3.3076C16.4893 2.57156 18.7252 2.46161 20.1318 3.86815C21.5384 5.2748 21.4284 7.51059 20.6924 9.58495C20.4144 10.3683 20.0299 11.1802 19.5527 12C20.0299 12.8198 20.4144 13.6317 20.6924 14.415C21.4284 16.4894 21.5384 18.7252 20.1318 20.1318C18.7252 21.5384 16.4894 21.4284 14.415 20.6924C13.6317 20.4144 12.8197 20.0299 12 19.5527C11.1802 20.03 10.3683 20.4144 9.58493 20.6924C7.51057 21.4284 5.27478 21.5384 3.86813 20.1318C2.46165 18.7253 2.57163 16.4903 3.30758 14.416C3.58557 13.6326 3.96902 12.8198 4.44626 12C3.96903 11.1802 3.58557 10.3674 3.30758 9.58397C2.57161 7.50968 2.46156 5.27473 3.86813 3.86815C5.27471 2.4616 7.50967 2.57164 9.58395 3.3076C10.3673 3.58559 11.1802 3.96905 12 4.44627C12.8196 3.96917 13.6318 3.58555 14.415 3.3076ZM5.70309 13.8838C5.50076 14.2955 5.32989 14.6973 5.19235 15.085C4.52106 16.977 4.73633 18.1718 5.28219 18.7178C5.82812 19.2636 7.02313 19.4797 8.91501 18.8086C9.30245 18.6711 9.70367 18.4981 10.1152 18.2959C9.31265 17.6913 8.51856 17.0039 7.7568 16.2422C6.99493 15.4803 6.30776 14.6865 5.70309 13.8838ZM18.2959 13.8838C17.6911 14.6865 17.0041 15.4812 16.2422 16.2432C15.4804 17.0049 14.6863 17.6913 13.8838 18.2959C14.2955 18.4982 14.6973 18.6701 15.0849 18.8076C16.9769 19.4788 18.1718 19.2637 18.7177 18.7178C19.2636 18.1719 19.4788 16.9769 18.8076 15.085C18.67 14.6973 18.4982 14.2955 18.2959 13.8838ZM12 9.99999C10.8954 9.99999 9.99997 10.8954 9.99997 12C9.99997 13.1046 10.8954 14 12 14C13.1045 14 14 13.1045 14 12C14 10.8954 13.1045 10 12 9.99999ZM8.91501 5.19237C7.02285 4.52104 5.82814 4.7363 5.28219 5.28221C4.73627 5.82815 4.52101 7.02285 5.19235 8.91503C5.3298 9.30238 5.50093 9.70379 5.70309 10.1152C6.30776 9.31256 6.99592 8.51966 7.75778 7.7578C8.51966 6.99593 9.31252 6.30778 10.1152 5.70311C9.70378 5.50096 9.30235 5.32982 8.91501 5.19237ZM18.7177 5.28221C18.1718 4.73636 16.9769 4.52116 15.0849 5.19237C14.6974 5.32988 14.2954 5.50082 13.8838 5.70311C14.6865 6.30778 15.4802 6.99495 16.2422 7.75682C17.0039 8.51858 17.6913 9.31266 18.2959 10.1152C18.498 9.70392 18.6702 9.30325 18.8076 8.916C19.4789 7.02383 19.2637 5.82817 18.7177 5.28221Z" fill="currentColor"/>
        </svg>
      )
    },
    {
      id: 'seller',
      label: 'Seller',
      icon: (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M22.0049 8H13.0049C12.4526 8 12.0049 8.44771 12.0049 9V15C12.0049 15.5523 12.4526 16 13.0049 16H22.0049V20C22.0049 20.5523 21.5572 21 21.0049 21H3.00488C2.4526 21 2.00488 20.5523 2.00488 20V4C2.00488 3.44771 2.4526 3 3.00488 3H21.0049C21.5572 3 22.0049 3.44771 22.0049 4V8ZM15.0049 11H18.0049V13H15.0049V11Z" fill="currentColor"/>
        </svg>
      )
    },
    {
      id: 'buyer',
      label: 'Buyer',
      icon: (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M4.00436 6.41662L0.761719 3.17398L2.17593 1.75977L5.41857 5.00241H20.6603C21.2126 5.00241 21.6603 5.45013 21.6603 6.00241C21.6603 6.09973 21.6461 6.19654 21.6182 6.28976L19.2182 14.2898C19.0913 14.7128 18.7019 15.0025 18.2603 15.0025H6.00436V17.0025H17.0044V19.0025H5.00436C4.45207 19.0025 4.00436 18.5547 4.00436 18.0025V6.41662ZM5.50436 23.0025C4.67593 23.0025 4.00436 22.3309 4.00436 21.5025C4.00436 20.674 4.67593 20.0025 5.50436 20.0025C6.33279 20.0025 7.00436 20.674 7.00436 21.5025C7.00436 22.3309 6.33279 23.0025 5.50436 23.0025ZM17.5044 23.0025C16.6759 23.0025 16.0044 22.3309 16.0044 21.5025C16.0044 20.674 16.6759 20.0025 17.5044 20.0025C18.3328 20.0025 19.0044 20.674 19.0044 21.5025C19.0044 22.3309 18.3328 23.0025 17.5044 23.0025Z" fill="currentColor"/>
        </svg>
      )
    }
  ];

  return (
    <div className="flex w-full min-h-screen select-none font-roboto bg-[#FFFFFF]">
      {/* Left Panel: Registration Form and Logo */}
      <div className="w-full md:w-[45%] md:shrink-0 flex flex-col items-center p-4 md:p-6 bg-[#f4f6f8]">
        {/* Frame 2147228972 Wrapper */}
        <div className="flex flex-col items-center gap-[28px] w-[440px] max-w-full my-auto py-8">
          {/* Logo 2 */}
          <img 
            src={logo} 
            alt="DaitchPro Logo" 
            className="w-[231px] h-[41px] object-contain brightness-0 mt-4"
          />

          {/* Registration Card */}
          <div 
            className="box-border flex flex-col items-start p-[30px] gap-[16px] w-[440px] max-w-[440px] rounded-[32px] border border-white/40 backdrop-blur-[8px] relative shadow-[0px_25px_50px_-12px_rgba(0,0,0,0.25)]"
            style={{ 
              background: '#F3F9F5',
            }}
          >
            {/* Header */}
            <div className="flex flex-col items-start p-0 gap-[6px] w-full">
              <h1 className="w-full text-[28px] font-extrabold leading-[32px] text-center text-[#2B3433]">
                Get Started Free
              </h1>
              <p className="w-full text-[13px] leading-[18px] text-center text-[#484848]">
                Create your DaitchPro account and start automating.
              </p>
            </div>

            {/* Role Selection (Frame 2147228981) */}
            <div className="flex flex-col justify-center items-start p-0 gap-[12px] w-full">
              {/* Row 1 (Frame 2147228978) */}
              <div className="flex flex-row justify-between items-start p-0 gap-[20px] w-full">
                {roles.slice(0, 3).map((role) => {
                  const isSelected = selectedRole === role.id;
                  return (
                    <button
                      key={role.id}
                      type="button"
                      onClick={() => setSelectedRole(role.id)}
                      className={`box-border flex flex-col justify-center items-center p-[10px_16px] gap-[10px] w-[112px] h-[68px] rounded-[20px] transition-all duration-200 select-none shadow-[0px_1px_2px_rgba(0,0,0,0.05)] cursor-pointer hover:scale-[1.03] active:scale-[0.97] ${isSelected ? 'text-white' : 'text-[#484848]'}`}
                      style={
                        isSelected
                          ? {
                              background: 'radial-gradient(59.41% 515.38% at 40.59% 15.83%, rgba(175, 217, 177, 0.89) 0%, rgba(60, 153, 91, 0.89) 100%)',
                              boxShadow: '0 4px 12px rgba(60, 153, 91, 0.2)'
                            }
                          : {
                              background: 'rgba(84, 132, 115, 0.06)',
                              border: '0.2px solid #548473'
                            }
                      }
                    >
                      <div className="w-[22px] h-[22px] flex items-center justify-center transition-transform duration-200 group-hover:scale-110">
                        {role.icon}
                      </div>
                      <span className={`w-full text-[11px] font-bold leading-[14px] text-center truncate ${isSelected ? 'text-white' : 'text-[#484848]'}`}>
                        {role.label}
                      </span>
                    </button>
                  );
                })}
              </div>

              {/* Row 2 (Frame 2147228979) */}
              <div className="flex flex-row items-start p-0 gap-[20px]">
                {roles.slice(3).map((role) => {
                  const isSelected = selectedRole === role.id;
                  return (
                    <button
                      key={role.id}
                      type="button"
                      onClick={() => setSelectedRole(role.id)}
                      className={`box-border flex flex-col justify-center items-center p-[10px_16px] gap-[10px] w-[112px] h-[68px] rounded-[20px] transition-all duration-200 select-none shadow-[0px_1px_2px_rgba(0,0,0,0.05)] cursor-pointer hover:scale-[1.03] active:scale-[0.97] ${isSelected ? 'text-white' : 'text-[#484848]'}`}
                      style={
                        isSelected
                          ? {
                              background: 'radial-gradient(59.41% 515.38% at 40.59% 15.83%, rgba(175, 217, 177, 0.89) 0%, rgba(60, 153, 91, 0.89) 100%)',
                              boxShadow: '0 4px 12px rgba(60, 153, 91, 0.2)'
                            }
                          : {
                              background: 'rgba(84, 132, 115, 0.06)',
                              border: '0.2px solid #548473'
                            }
                      }
                    >
                      <div className="w-[22px] h-[22px] flex items-center justify-center transition-transform duration-200 group-hover:scale-110">
                        {role.icon}
                      </div>
                      <span className={`w-full text-[11px] font-bold leading-[14px] text-center truncate ${isSelected ? 'text-white' : 'text-[#484848]'}`}>
                        {role.label}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Google Continue (Component 3) */}
            <button
              type="button"
              className="box-border flex flex-row justify-center items-center p-[8px_12px] gap-[10px] w-full h-[38px] bg-white border border-[#F3F9F5] shadow-[0px_1px_2px_rgba(0,0,0,0.05)] rounded-[12px] cursor-pointer hover:bg-slate-50 hover:scale-[1.01] hover:shadow-[0_4px_10px_rgba(0,0,0,0.06)] active:scale-[0.99] transition-all duration-200"
            >
              <svg width="18" height="18" viewBox="0 0 24 24">
                <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
                <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
                <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z"/>
                <path fill="#EB4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z"/>
              </svg>
              <span className="text-[13px] font-medium leading-[18px] text-[#484848]">
                Continue with Google
              </span>
            </button>

            {/* Divider */}
            <div className="flex flex-row items-center p-0 w-full h-[12px]">
              <div className="flex-grow border-t border-[rgba(72,72,72,0.3)]"></div>
              <span className="flex-shrink-0 px-4 text-[9px] font-bold leading-[12px] tracking-[0.5px] uppercase text-[rgba(72,72,72,0.6)]">
                Or sign up with email
              </span>
              <div className="flex-grow border-t border-[rgba(72,72,72,0.3)]"></div>
            </div>

            {/* Registration Form */}
            <form onSubmit={handleSubmit} className="flex flex-col items-start p-0 gap-[10px] w-full">
              <div className="flex flex-col items-start p-0 gap-[8px] w-full">
                
                {/* Full name input */}
                <input 
                  type="text" 
                  id="fullName"
                  value={formData.fullName}
                  onChange={handleChange}
                  placeholder="Full name"
                  required
                  className="box-border flex flex-row items-start p-[8px_12px] w-full h-[35px] bg-white border border-[rgba(95,150,126,0.62)] rounded-[10px] outline-none text-[13px] leading-[16px] text-slate-800 placeholder-[rgba(72,72,72,0.5)] transition-all duration-200 hover:border-[#3C995B]/70 focus:border-[#3C995B] focus:shadow-[0_0_8px_rgba(60,153,91,0.15)]"
                />

                {/* Email address input */}
                <input 
                  type="email" 
                  id="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="Email Address"
                  required
                  className="box-border flex flex-row items-start p-[8px_12px] w-full h-[35px] bg-white border border-[rgba(95,150,126,0.62)] rounded-[10px] outline-none text-[13px] leading-[16px] text-slate-800 placeholder-[rgba(72,72,72,0.5)] transition-all duration-200 hover:border-[#3C995B]/70 focus:border-[#3C995B] focus:shadow-[0_0_8px_rgba(60,153,91,0.15)]"
                />

                {/* Company Name input */}
                <input 
                  type="text" 
                  id="companyName"
                  value={formData.companyName}
                  onChange={handleChange}
                  placeholder="Company Name"
                  required
                  className="box-border flex flex-row items-start p-[8px_12px] w-full h-[35px] bg-white border border-[rgba(95,150,126,0.62)] rounded-[10px] outline-none text-[13px] leading-[16px] text-slate-800 placeholder-[rgba(72,72,72,0.5)] transition-all duration-200 hover:border-[#3C995B]/70 focus:border-[#3C995B] focus:shadow-[0_0_8px_rgba(60,153,91,0.15)]"
                />

                {/* Password input */}
                <div className="relative w-full">
                  <input 
                    type={showPassword ? "text" : "password"} 
                    id="password"
                    value={formData.password}
                    onChange={handleChange}
                    placeholder="Password"
                    required
                    className="box-border flex flex-row items-start p-[8px_12px] pr-[40px] w-full h-[35px] bg-white border border-[rgba(95,150,126,0.62)] rounded-[10px] outline-none text-[13px] leading-[16px] text-slate-800 placeholder-[rgba(72,72,72,0.5)] transition-all duration-200 hover:border-[#3C995B]/70 focus:border-[#3C995B] focus:shadow-[0_0_8px_rgba(60,153,91,0.15)]"
                  />
                  <button 
                    type="button" 
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-[12px] top-[9px] w-[16px] height-[16px] flex items-center justify-center text-[#484848] transition-colors duration-200 hover:text-[#3C995B]"
                  >
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      {showPassword ? (
                        <>
                          <path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24"></path>
                          <line x1="1" y1="1" x2="23" y2="23"></line>
                        </>
                      ) : (
                        <>
                          <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"></path>
                          <circle cx="12" cy="12" r="3"></circle>
                        </>
                      )}
                    </svg>
                  </button>
                </div>

                {/* Confirm Password input */}
                <div className="relative w-full">
                  <input 
                    type={showConfirmPassword ? "text" : "password"} 
                    id="confirmPassword"
                    value={formData.confirmPassword}
                    onChange={handleChange}
                    placeholder="Confirm Password"
                    required
                    className="box-border flex flex-row items-start p-[8px_12px] pr-[40px] w-full h-[35px] bg-white border border-[rgba(95,150,126,0.62)] rounded-[10px] outline-none text-[13px] leading-[16px] text-slate-800 placeholder-[rgba(72,72,72,0.5)] transition-all duration-200 hover:border-[#3C995B]/70 focus:border-[#3C995B] focus:shadow-[0_0_8px_rgba(60,153,91,0.15)]"
                  />
                  <button 
                    type="button" 
                    onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                    className="absolute right-[12px] top-[9px] w-[16px] height-[16px] flex items-center justify-center text-[#484848] transition-colors duration-200 hover:text-[#3C995B]"
                  >
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      {showConfirmPassword ? (
                        <>
                          <path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24"></path>
                          <line x1="1" y1="1" x2="23" y2="23"></line>
                        </>
                      ) : (
                        <>
                          <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"></path>
                          <circle cx="12" cy="12" r="3"></circle>
                        </>
                      )}
                    </svg>
                  </button>
                </div>

                {/* Terms of Service checkbox */}
                <label className="flex flex-row items-center p-[6px_0px] gap-[8px] w-full h-[30px] cursor-pointer select-none group" htmlFor="agreeTerms">
                  <div className="w-[18px] h-[18px] relative">
                    <input 
                      type="checkbox" 
                      id="agreeTerms" 
                      checked={agreeTerms}
                      onChange={() => setAgreeTerms(!agreeTerms)}
                      className="peer hidden" 
                    />
                    <span className="box-border absolute inset-0 border border-[rgba(95,150,126,0.62)] rounded-[4px] bg-white peer-checked:bg-[#3C995B] peer-checked:border-[#3C995B] transition-all after:content-[''] after:absolute after:hidden after:left-[5px] after:top-[1px] after:w-[4px] after:h-[8px] after:border-white after:border-r-2 after:border-b-2 after:rotate-45 peer-checked:after:block group-hover:border-[#3C995B]/70"></span>
                  </div>
                  <span className="text-[12px] leading-[16px] text-[#121627] transition-colors duration-200 group-hover:text-[#3C995B]">
                    Terms of Service and Privacy Policy
                  </span>
                </label>

              </div>

              {/* Submit Button */}
              <button 
                type="submit" 
                className="box-border flex flex-col justify-center items-center w-full h-[40px] border border-white shadow-[0px_0px_20px_rgba(0,0,0,0.1)] backdrop-blur-[20px] rounded-[12px] cursor-pointer transition-all duration-200 hover:scale-[1.01] hover:shadow-[0_4px_12px_rgba(60,153,91,0.25)] hover:opacity-95 active:scale-[0.98] mt-1"
                style={{
                  background: 'radial-gradient(59.41% 515.38% at 40.59% 15.83%, rgba(175, 217, 177, 0.89) 0%, rgba(60, 153, 91, 0.89) 100%)'
                }}
              >
                <span className="text-[15px] font-semibold text-[#000000]">
                  Create account
                </span>
              </button>
            </form>

            {/* Login Navigation Link */}
            <div className="flex flex-row justify-center items-start p-0 w-full">
              <span className="text-[12px] leading-[16px] text-[#484848]">
                Already have an account?{' '}
                <a href="#" className="underline font-medium text-[#3C995B] hover:text-[#2d7345]">
                  Sign in
                </a>
              </span>
            </div>

          </div>
        </div>
      </div>

      {/* Right Panel: Office Image (agency owner.png) */}
      <div className="hidden md:block md:flex-1 min-h-screen relative overflow-hidden">
        <img 
          src={agencyOwnerImage} 
          alt="DaitchPro Workspace" 
          className="w-full h-full object-contain"
        />
      </div>
    </div>
  );
}
