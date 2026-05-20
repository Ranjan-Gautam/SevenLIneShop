import { Link } from 'react-router-dom'
import { HiEye, HiEyeOff } from 'react-icons/hi'
import { useRegister } from "../hooks/useRegister"
import loginImage from '../assets/images/Login.png'

const Register = () => {
  const {
    firstName, setFirstName,
    lastName, setLastName,
    email, setEmail,
    password, setPassword,
    confirmPassword, setConfirmPassword,
    showPassword, setShowPassword,
    handleRegister,
  } = useRegister()

  return (
    <div className="min-h-screen flex">

      <div className="w-[55%] relative flex flex-col justify-end p-10 bg-primary overflow-hidden">

        <img
          src={loginImage}
          alt="Seven Line"
          className="absolute inset-0 w-full h-full object-cover opacity-30"
        />

        <div className="relative z-10 flex flex-col gap-6">

         
          <h1 className="font-heading text-6xl font-bold text-white leading-tight">
            Seven Line <br /> Atelier
          </h1>

        
          <div className="border-l-2 border-white pl-4">
            <p className="font-body text-sm text-white opacity-70">
              The Atelier: Where Precision Meets Style
            </p>
          </div>

         
          <div className="flex items-center gap-3 mt-4">
            <div className="w-10 h-px bg-white opacity-40" />
            <p className="font-label text-xs text-white opacity-40 uppercase tracking-widest">
              Est. 2024
            </p>
          </div>

        </div>
      </div>

  
      <div className="w-[45%] bg-background flex flex-col justify-between px-16 py-12">

        <div className="flex flex-col gap-6">

     
          <div className="flex flex-col gap-2">
            <h2 className="font-heading text-3xl font-bold text-dark">
              Create Account
            </h2>
            <p className="font-body text-sm text-muted">
              Join the atelier and discover curated craftsmanship.
            </p>
          </div>

         
          <div className="flex gap-4">
            <div className="flex flex-col gap-2 w-1/2">
              <label className="font-body text-sm text-dark">First Name</label>
              <input
                type="text"
                value={firstName}
                onChange={(e) => setFirstName(e.target.value)}
                className="w-full border border-gray-200 bg-white font-body text-sm text-dark px-4 py-3 outline-none focus:border-primary transition-colors"
              />
            </div>
            <div className="flex flex-col gap-2 w-1/2">
              <label className="font-body text-sm text-dark">Last Name</label>
              <input
                type="text"
                value={lastName}
                onChange={(e) => setLastName(e.target.value)}
                className="w-full border border-gray-200 bg-white font-body text-sm text-dark px-4 py-3 outline-none focus:border-primary transition-colors"
              />
            </div>
          </div>

         
          <div className="flex flex-col gap-2">
            <label className="font-body text-sm text-dark">Email Address</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="name@example.com"
              className="w-full border border-gray-200 bg-white font-body text-sm text-dark placeholder:text-gray-300 px-4 py-3 outline-none focus:border-primary transition-colors"
            />
          </div>

         
          <div className="flex flex-col gap-2">
            <label className="font-body text-sm text-dark">Password</label>
            <div className="relative">
              <input
                type={showPassword ? 'text' : 'password'}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full border border-gray-200 bg-white font-body text-sm text-dark px-4 py-3 outline-none focus:border-primary transition-colors pr-10"
              />
              <button
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-muted hover:text-dark transition-colors"
              >
                {showPassword ? <HiEyeOff size={18} /> : <HiEye size={18} />}
              </button>
            </div>
          </div>

       
          <div className="flex flex-col gap-2">
            <label className="font-body text-sm text-dark">Confirm Password</label>
            <input
              type="password"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              className="w-full border border-gray-200 bg-white font-body text-sm text-dark px-4 py-3 outline-none focus:border-primary transition-colors"
            />
          </div>

          <button
            onClick={handleRegister}
            className="w-full bg-primary text-white font-body text-sm py-4 hover:opacity-90 transition-opacity"
          >
            Create Account
          </button>

          <div className="h-px bg-gray-200 w-full" />

        
          <p className="font-body text-sm text-muted text-center">
            Already have an account?{' '}
            <Link to="/login" className="text-dark font-semibold hover:text-primary transition-colors">
              Sign In
            </Link>
          </p>

        </div>

        <div className="flex items-center justify-center gap-6">
          {['Privacy', 'Terms', 'Contact'].map((item) => (
            <Link
              key={item}
              to={`/${item.toLowerCase()}`}
              className="font-label text-xs uppercase tracking-widest text-muted hover:text-dark transition-colors"
            >
              {item}
            </Link>
          ))}
        </div>

      </div>
    </div>
  )
}

export default Register