"use client";
import { useState } from "react";

export default function RegisterPage() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [shake, setShake] = useState(false);
  const [passwordStrength, setPasswordStrength] = useState(0);

  const handleRegister = async (e) => {
    e.preventDefault();
    setIsLoading(true);

    try {
      const res = await fetch("/api/auth/register", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ name, email, password }),
      });

      if (res.ok) {
        // Success animation before redirect
        document.querySelector('form').style.transform = 'scale(0.95)';
        document.querySelector('form').style.opacity = '0.8';
        setTimeout(() => {
          window.location.href = "/";
        }, 400);
      } else {
        const data = await res.json();
        // Shake animation for error
        setShake(true);
        setTimeout(() => setShake(false), 600);
        alert(data.message || "Registration failed");
      }
    } catch (error) {
      setShake(true);
      setTimeout(() => setShake(false), 600);
      alert("Registration failed. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  const checkPasswordStrength = (password) => {
    let strength = 0;
    if (password.length >= 8) strength += 1;
    if (/[A-Z]/.test(password)) strength += 1;
    if (/[0-9]/.test(password)) strength += 1;
    if (/[^A-Za-z0-9]/.test(password)) strength += 1;
    setPasswordStrength(strength);
  };

  const getPasswordStrengthColor = () => {
    switch (passwordStrength) {
      case 1: return 'bg-red-400';
      case 2: return 'bg-yellow-400';
      case 3: return 'bg-blue-400';
      case 4: return 'bg-green-400';
      default: return 'bg-gray-200';
    }
  };

  return (
    <div className="mt-[90px] min-h-screen flex items-center justify-center bg-gradient-to-br from-sky-50 via-white to-pink-50 py-12 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
      {/* Animated background elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -left-32 w-80 h-80 bg-sky-200 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-float"></div>
        <div className="absolute -bottom-40 -right-32 w-80 h-80 bg-pink-200 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-float animation-delay-2000"></div>
        <div className="absolute top-1/3 right-1/4 w-60 h-60 bg-purple-200 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-float animation-delay-4000"></div>
      </div>

      <style jsx global>{`
        @keyframes float {
          0%, 100% { transform: translateY(0px) rotate(0deg); }
          50% { transform: translateY(-20px) rotate(180deg); }
        }
        
        @keyframes shake {
          0%, 100% { transform: translateX(0); }
          25% { transform: translateX(-8px); }
          75% { transform: translateX(8px); }
        }
        
        @keyframes slideIn {
          from {
            opacity: 0;
            transform: translateY(40px) scale(0.95);
          }
          to {
            opacity: 1;
            transform: translateY(0) scale(1);
          }
        }
        
        @keyframes inputFocus {
          0% { transform: scale(1); box-shadow: 0 0 0 0 rgba(14, 165, 233, 0.4); }
          50% { transform: scale(1.02); box-shadow: 0 0 0 4px rgba(14, 165, 233, 0.2); }
          100% { transform: scale(1); box-shadow: 0 0 0 0 rgba(14, 165, 233, 0); }
        }
        
        @keyframes progressBar {
          from { width: 0%; }
          to { width: var(--target-width); }
        }
        
        .animate-float {
          animation: float 6s ease-in-out infinite;
        }
        
        .animate-shake {
          animation: shake 0.6s ease-in-out;
        }
        
        .animate-slideIn {
          animation: slideIn 0.7s ease-out forwards;
        }
        
        .animate-inputFocus {
          animation: inputFocus 0.4s ease-out;
        }
        
        .animate-progress {
          animation: progressBar 0.8s ease-out forwards;
        }
        
        .animation-delay-2000 {
          animation-delay: 2s;
        }
        
        .animation-delay-4000 {
          animation-delay: 4s;
        }
        
        .gradient-text {
          background: linear-gradient(135deg, #0ea5e9, #ec4899);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
        }
        
        .form-group {
          position: relative;
        }
        
        .floating-label {
          position: absolute;
          top: 50%;
          left: 16px;
          transform: translateY(-50%);
          color: #6b7280;
          transition: all 0.2s ease;
          pointer-events: none;
          background: white;
          padding: 0 4px;
        }
        
        .input-field:focus + .floating-label,
        .input-field:not(:placeholder-shown) + .floating-label {
          top: 0;
          font-size: 0.75rem;
          color: #0ea5e9;
        }
      `}</style>

      <form
        onSubmit={handleRegister}
        className={`bg-white/80 backdrop-blur-sm p-8 rounded-2xl shadow-2xl w-full max-w-md space-y-6 border border-white/20 animate-slideIn ${
          shake ? 'animate-shake' : ''
        }`}
      >
        {/* Header */}
        <div className="text-center space-y-2">
          <h1 className="text-3xl font-bold gradient-text">
            Join Our Creative Community
          </h1>
          <p className="text-gray-600 text-sm">
            Create your Custom Resin Arts account
          </p>
        </div>

        {/* Name Input */}
        <div className="form-group space-y-2">
          <input
            id="name"
            type="text"
            placeholder=" "
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
            className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-sky-500 focus:border-transparent transition-all duration-200 hover:border-gray-400 input-field"
            onFocus={(e) => {
              e.target.classList.add('animate-inputFocus');
              setTimeout(() => e.target.classList.remove('animate-inputFocus'), 400);
            }}
          />
          <label htmlFor="name" className="floating-label">
            Full Name
          </label>
        </div>

        {/* Email Input */}
        <div className="form-group space-y-2">
          <input
            id="email"
            type="email"
            placeholder=" "
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-sky-500 focus:border-transparent transition-all duration-200 hover:border-gray-400 input-field"
            onFocus={(e) => {
              e.target.classList.add('animate-inputFocus');
              setTimeout(() => e.target.classList.remove('animate-inputFocus'), 400);
            }}
          />
          <label htmlFor="email" className="floating-label">
            Email Address
          </label>
        </div>

        {/* Password Input */}
        <div className="form-group space-y-3">
          <input
            id="password"
            type="password"
            placeholder=" "
            value={password}
            onChange={(e) => {
              setPassword(e.target.value);
              checkPasswordStrength(e.target.value);
            }}
            required
            className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-sky-500 focus:border-transparent transition-all duration-200 hover:border-gray-400 input-field"
            onFocus={(e) => {
              e.target.classList.add('animate-inputFocus');
              setTimeout(() => e.target.classList.remove('animate-inputFocus'), 400);
            }}
          />
          <label htmlFor="password" className="floating-label">
            Password
          </label>

          {/* Password Strength Indicator */}
          {password && (
            <div className="space-y-2 animate-slideIn">
              <div className="flex space-x-1">
                {[1, 2, 3, 4].map((level) => (
                  <div
                    key={level}
                    className={`h-1 flex-1 rounded-full transition-all duration-500 ${
                      level <= passwordStrength ? getPasswordStrengthColor() : 'bg-gray-200'
                    }`}
                    style={{
                      animation: level <= passwordStrength ? 'progressBar 0.8s ease-out' : 'none'
                    }}
                  />
                ))}
              </div>
              <p className="text-xs text-gray-500">
                {passwordStrength === 0 && "Enter a password"}
                {passwordStrength === 1 && "Weak password"}
                {passwordStrength === 2 && "Fair password"}
                {passwordStrength === 3 && "Good password"}
                {passwordStrength === 4 && "Strong password"}
              </p>
            </div>
          )}
        </div>

        {/* Register Button */}
        <button
          type="submit"
          disabled={isLoading}
          className="w-full bg-gradient-to-r from-sky-500 to-pink-500 text-white py-3 px-4 rounded-xl font-semibold shadow-lg hover:shadow-xl transform hover:scale-[1.02] transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none relative overflow-hidden group"
        >
          <span className="relative z-10">
            {isLoading ? (
              <div className="flex items-center justify-center space-x-2">
                <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                <span>Creating Account...</span>
              </div>
            ) : (
              "Create Account"
            )}
          </span>
          <div className="absolute inset-0 bg-gradient-to-r from-pink-500 to-sky-500 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
        </button>

        {/* Additional Links */}
        <div className="text-center space-y-3 pt-4">
          <div className="text-xs text-gray-500">
            Already have an account?{" "}
            <a
              href="/login"
              className="text-sky-500 hover:text-sky-600 font-medium transition-colors duration-200"
            >
              Sign in
            </a>
          </div>
        </div>

        {/* Terms and Conditions */}
        <div className="text-center">
          <p className="text-xs text-gray-400">
            By creating an account, you agree to our{" "}
            <a href="#" className="text-gray-500 hover:text-gray-600 underline">
              Terms & Conditions
            </a>
          </p>
        </div>

        {/* Decorative elements */}
        <div className="flex justify-center space-x-2 pt-4">
          {[1, 2, 3, 4, 5].map((dot) => (
            <div
              key={dot}
              className="w-1.5 h-1.5 bg-gradient-to-r from-sky-400 to-pink-400 rounded-full opacity-60"
              style={{
                animation: `pulse 1.5s infinite ${dot * 0.2}s`
              }}
            ></div>
          ))}
        </div>
      </form>
    </div>
  );
}