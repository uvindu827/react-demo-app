import { useState } from 'react'
import './App.css'
import Button from '@mui/material/Button';

function App() {
  const [count, setCount] = useState(0)

return (
    <div className="min-h-screen bg-slate-900 flex items-center justify-center p-6 text-white font-sans">
      <div className="max-w-md w-full bg-slate-800 rounded-2xl shadow-2xl p-8 border border-slate-700 text-center">
        
        {/* Header Section */}
        <div className="mb-8">
          <h2 className="text-blue-400 font-semibold tracking-wide uppercase text-sm mb-2">
            Getting Started
          </h2>
          <h1 className="text-3xl font-extrabold bg-gradient-to-r from-blue-400 to-cyan-300 bg-clip-text text-transparent">
            Vite + React
          </h1>
          <p className="text-slate-400 mt-2 text-sm">
            Welcome To React And Vite Demo Project
          </p>
        </div>

        {/* Counter Section */}
        <div className="bg-slate-700/50 rounded-xl p-6 mb-8 border border-slate-600/50">
          <div className="mb-8">
            <Button variant="contained" size='large' color='success'>
              <span className='font-bold'>Users</span>
            </Button>
          </div>
          
          <p className="text-slate-400 text-xs">
            Edit <code className="text-cyan-400 font-mono bg-slate-900 px-1 py-0.5 rounded">src/App.jsx</code> and save to test HMR
          </p>
        </div>

        {/* Footer Info */}
        <p className="text-slate-400 text-sm leading-relaxed italic">
          "Lets learn React and Vite together! This is a demo project to show how to use React with Vite. Happy coding!"
        </p>
        
      </div>
    </div>
  )
}

export default App
