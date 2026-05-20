import { Link } from 'react-router-dom'
import { useLogin } from '../hooks/useLogin'
import LoginImage from '../assets/images/Login.png'

const Login = () => {
  const { email, setEmail, password, setPassword, handleLogin, handleGoogleLogin } = useLogin()

  return (
    <div className="min-h-screen flex">

      {/* LEFT SIDE */}
      <div className="w-[55%] relative flex flex-col justify-between p-10 bg-primary overflow-hidden">
        <img
          src={LoginImage}
          alt="Seven Line"
          className="absolute inset-0 w-full h-full object-cover opacity-40"
        />
        <div className="relative z-10">
          <Link to="/" className="font-heading text-xl font-bold text-white tracking-wide">
            Seven Line
          </Link>
        </div>
        <div className="relative z-10 flex flex-col gap-4">
          <span className="w-fit border border-white text-white font-label text-xs uppercase tracking-widest px-3 py-1">
            The Atelier
          </span>
          <h1 className="font-heading text-5xl font-bold text-white leading-tight">
            Defined by <br /> Architecture.
          </h1>
          <p className="font-body text-sm text-white opacity-70 max-w-sm leading-relaxed">
            Join a community dedicated to the intersection of structural integrity and aesthetic mastery. Your journey into curated luxury starts here.
          </p>
          <p className="font-body text-xs text-white opacity-40 mt-6">
            © 2024 Seven Line • All Rights Reserved
          </p>
        </div>
      </div>

      {/* RIGHT SIDE */}
      <div className="w-[45%] bg-background flex flex-col justify-between px-16 py-12">
        <div className="flex flex-col gap-8">

          <div className="flex flex-col gap-2">
            <h2 className="font-heading text-3xl font-bold text-dark">Sign In</h2>
            <p className="font-body text-sm text-muted">Welcome back to the atelier.</p>
          </div>

         
          <button
            onClick={() => handleGoogleLogin()}
            className="w-full border border-gray-300 bg-white flex items-center justify-center gap-3 py-3 font-body text-sm text-dark hover:bg-gray-50 transition-colors"
          >
            <img
              src="https://www.google.com/favicon.ico"
              alt="Google"
              className="w-5 h-5"
            />
            Continue with Google
          </button>

          <div className="flex items-center gap-4">
            <div className="flex-1 h-px bg-gray-200" />
            <span className="font-label text-xs text-muted uppercase tracking-widest">Or Email</span>
            <div className="flex-1 h-px bg-gray-200" />
          </div>

          <div className="flex flex-col gap-2">
            <label className="font-body text-sm text-dark">Email Address</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="atelier@sevenline.com"
              className="w-full border-b border-gray-300 bg-transparent font-body text-sm text-dark placeholder:text-gray-300 py-3 outline-none focus:border-primary transition-colors"
            />
          </div>

          <div className="flex flex-col gap-2">
            <div className="flex items-center justify-between">
              <label className="font-body text-sm text-dark">Password</label>
              <Link to="/forgot-password" className="font-body text-xs text-muted hover:text-primary transition-colors">
                Forgot Password?
              </Link>
            </div>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              className="w-full border-b border-gray-300 bg-transparent font-body text-sm text-dark placeholder:text-gray-400 py-3 outline-none focus:border-primary transition-colors"
            />
          </div>

          <button
            onClick={handleLogin}
            className="w-full bg-primary text-white font-body text-sm py-4 flex items-center justify-center gap-2 hover:opacity-90 transition-opacity"
          >
            Sign In →
          </button>

          <div className="bg-white border border-gray-100 p-6">
            <div className="flex flex-col gap-1">
              <h3 className="font-heading text-lg font-bold text-dark">Join the Atelier</h3>
              <p className="font-body text-xs text-muted leading-relaxed max-w-xs">
                Create an account to access exclusive architectural releases and personalized services.
              </p>
              <Link to="/register" className="font-body text-xs font-semibold text-dark hover:text-primary transition-colors mt-2">
                Create Account →
              </Link>
            </div>
          </div>

        </div>

        <div className="flex items-center gap-6">
          {['Sustainability', 'Shipping', 'Returns', 'Privacy'].map((item) => (
            <Link key={item} to={`/${item.toLowerCase()}`} className="font-body text-xs text-muted hover:text-dark transition-colors">
              {item}
            </Link>
          ))}
        </div>

      </div>
    </div>
  )
}

export default Login