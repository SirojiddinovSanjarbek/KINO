// import React from 'react'
import { Link } from 'react-router-dom'

export default function NotFound() {
  return (
    <div className='min-h-screen flex items-center justify-center bg-[#0b0e14] p-3 sm:p-6'>
      <div className='max-w-lg w-full bg-[#161b22] border border-[#2d3748] p-6 sm:p-8 md:p-12 rounded-2xl text-center shadow-2xl'>
        <h1 className='text-6xl sm:text-7xl md:text-8xl lg:text-9xl font-black text-[#00d4ff] mb-3 sm:mb-4 drop-shadow-[0_0_15px_rgba(0,212,255,0.5)]'>
          404
        </h1>
        <h2 className='text-xl sm:text-2xl md:text-3xl font-bold text-white mb-3 sm:mb-4'>
          Sahifa topilmadi
        </h2>
        <p className='text-sm sm:text-base text-[#718096] mb-6 sm:mb-8 leading-relaxed'>
          Kechirasiz, siz izlayotgan sahifa mavjud emas. Kino olamiga qaytish uchun quyidagi tugmani bosing.
        </p>
        <Link to="/movies" className='inline-block px-6 sm:px-8 py-2 sm:py-3 bg-[#00d4ff] text-black font-bold rounded-lg hover:bg-[#00a3cc] transition-all duration-300 text-sm sm:text-base'>Bosh sahifaga qaytish</Link>
      </div>
    </div>
  )
}