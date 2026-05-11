import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Mail, Lock, User, ArrowRight, Loader2 } from 'lucide-react';
import axios from 'axios'; // <-- Axios import kiya hai

export default function Login() {
  const [isLogin, setIsLogin] = useState(true);
  const [isLoading, setIsLoading] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
  });

  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);

    try {
      // Backend URL (Agar aapne api/axios.js banaya hai, toh usey bhi use kar sakte ho)
      const API_URL = 'http://localhost:5000/api/auth';

      if (isLogin) {
        // =============== LOGIN LOGIC ===============
        const response = await axios.post(`${API_URL}/login`, {
          email: formData.email,
          password: formData.password,
        });

        const { token, user } = response.data;

        // Token aur User Details Browser (Local Storage) mein save karo
        localStorage.setItem('token', token);
        localStorage.setItem('user', JSON.stringify(user));

        alert("Login Successful! 🎉");

        // User ke role ke hisaab se dashboard par bhejo
        if (user.role === 'teacher') {
          navigate('/teacher-dashboard'); // Apna teacher page ka route daal dena
        } else {
          navigate('/'); // Student/Home page ka route
        }

      } else {
        // =============== REGISTER LOGIC ===============
        const response = await axios.post(`${API_URL}/register`, {
          name: formData.name,
          email: formData.email,
          password: formData.password,
          role: 'student' // Default role student rakha hai. Agar teacher option chahiye toh dropdown add kar sakte ho.
        });

        alert("Account Created Successfully! Please log in.");
        
        // Registration ke baad wapas login tab par bhej do
        setIsLogin(true);
        setFormData({ name: '', email: '', password: '' });
      }

    } catch (error) {
      // Backend se aane wale errors (jaise "Invalid credentials" ya "User already exists")
      const errorMessage = error.response?.data?.message || 'Something went wrong. Please try again.';
      alert(errorMessage); 
      // Note: Agar aapka useToast hook ready hai, toh yahan alert() ki jagah toast() use kar lena!

    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-bg relative overflow-hidden p-4 font-sans">
      
      {/* Abstract Background Blobs */}
      <div className="absolute top-[-10%] left-[-10%] w-96 h-96 bg-accent/20 rounded-full blur-3xl animate-spin" style={{ animationDuration: '20s' }}></div>
      <div className="absolute bottom-[-10%] right-[-10%] w-96 h-96 bg-primary/10 rounded-full blur-3xl animate-spin" style={{ animationDuration: '25s', animationDirection: 'reverse' }}></div>

      {/* Glassmorphism Card */}
      <div className="w-full max-w-md bg-surface/70 backdrop-blur-xl rounded-3xl shadow-2xl border border-white/40 p-8 relative z-10 animate-fadeUp">
        
        {/* Header section */}
        <div className="text-center mb-8 animate-slideIn">
          <h1 className="text-3xl font-bold font-syne text-primary mb-2">
            {isLogin ? 'Welcome Back' : 'Create Account'}
          </h1>
          <p className="text-muted">
            {isLogin ? 'Enter your details to access your account' : 'Sign up to get started with our platform'}
          </p>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-5">
          
          {/* Name Input - Only shows on Register */}
          {!isLogin && (
            <div className="relative animate-fadeUp">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <User className="h-5 w-5 text-muted" />
              </div>
              <input
                type="text"
                name="name"
                placeholder="Full Name"
                value={formData.name}
                onChange={handleChange}
                required={!isLogin}
                className="w-full pl-10 pr-4 py-3 bg-white/50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-accent focus:border-transparent transition-all duration-300 shadow-sm"
              />
            </div>
          )}

          {/* Email Input */}
          <div className="relative">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <Mail className="h-5 w-5 text-muted" />
            </div>
            <input
              type="email"
              name="email"
              placeholder="Email Address"
              value={formData.email}
              onChange={handleChange}
              required
              className="w-full pl-10 pr-4 py-3 bg-white/50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-accent focus:border-transparent transition-all duration-300 shadow-sm"
            />
          </div>

          {/* Password Input */}
          <div className="relative">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <Lock className="h-5 w-5 text-muted" />
            </div>
            <input
              type="password"
              name="password"
              placeholder="Password"
              value={formData.password}
              onChange={handleChange}
              required
              className="w-full pl-10 pr-4 py-3 bg-white/50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-accent focus:border-transparent transition-all duration-300 shadow-sm"
            />
          </div>

          {/* Forgot Password Link (Only on Login) */}
          {isLogin && (
            <div className="flex justify-end">
              <button type="button" className="text-sm font-medium text-accent hover:text-accent2 transition-colors">
                Forgot password?
              </button>
            </div>
          )}

          {/* Submit Button with 3D Hover Effect */}
          <button
            type="submit"
            disabled={isLoading}
            className="w-full flex items-center justify-center gap-2 py-3 px-4 bg-primary text-white font-syne font-semibold rounded-xl hover:bg-accent2 hover:-translate-y-1 hover:shadow-lg hover:shadow-primary/30 transition-all duration-300 disabled:opacity-70 disabled:hover:translate-y-0"
          >
            {isLoading ? (
              <Loader2 className="h-5 w-5 animate-spin" />
            ) : (
              <>
                {isLogin ? 'Sign In' : 'Sign Up'}
                <ArrowRight className="h-5 w-5" />
              </>
            )}
          </button>
        </form>

        {/* Toggle between Login and Register */}
        <div className="mt-8 text-center text-sm text-muted">
          {isLogin ? "Don't have an account? " : "Already have an account? "}
          <button
            type="button"
            onClick={() => {
              setIsLogin(!isLogin);
              setFormData({ name: '', email: '', password: '' });
            }}
            className="font-semibold text-accent hover:text-accent2 transition-colors"
          >
            {isLogin ? 'Create one now' : 'Sign in instead'}
          </button>
        </div>

      </div>
    </div>
  );
}