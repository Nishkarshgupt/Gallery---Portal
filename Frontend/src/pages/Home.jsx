import React, { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { ToastContainer } from 'react-toastify'
import { handleSuccess } from '../utils'
import AdminPanel from './AdminPanel'

const Home = () => {
  const [logedInUser, setlogedInUser] = useState('')
  const navigate = useNavigate()

  useEffect(() => {
    setlogedInUser(localStorage.getItem('loggedInUser'))
  }, [])

  function handleLogout() {
    localStorage.removeItem('token')
    localStorage.removeItem('loggedInUser')
    handleSuccess("Logged out successfully")
    setTimeout(() => {
      navigate('/login')
    }, 1000);
  }

  return (
    <div className='min-h-screen bg-gradient-to-br from-blue-500 via-purple-500 to-pink-500'>

      {/* 🔹 Navbar */}
      <div className='bg-white shadow-md px-8 py-4 flex items-center justify-between'>
        <h1 className='text-2xl font-bold text-gray-800'>
          Dashboard
        </h1>

        <div className='flex items-center gap-4'>
          <span className='text-gray-600 font-medium'>
            Hello, {logedInUser}
          </span>

          <button
            onClick={handleLogout}
            className='bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-lg font-semibold transition active:scale-95'
          >
            Logout
          </button>
        </div>
      </div>

      {/* 🔹 Main Content */}
      <div className='p-6 max-w-7xl mx-auto'>
        <AdminPanel />
      </div>

      <ToastContainer />
    </div>
  )
}

export default Home