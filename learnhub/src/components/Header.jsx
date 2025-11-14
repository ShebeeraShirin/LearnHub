import React from 'react'
import { Link } from "react-router-dom";
function Header() {
  return (
    <div>
      
    


    <nav className="bg-blue-600 text-white p-4 flex justify-between items-center shadow-md">
      {/* Left side - logo */}
      <Link to="/" className="font-bold text-3xl tracking-wide">
        LearnHub
      </Link>

      {/* Right side - nav links */}
      <div className="flex gap-10">
        <Link to="/" className="hover:text-gray-200">Home</Link>
        
        <Link to="/login" className="hover:text-gray-200">Login</Link>
      </div>
    </nav>
  
    </div>
  )
}

export default Header
