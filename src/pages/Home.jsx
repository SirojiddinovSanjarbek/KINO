import { Link } from 'react-router-dom';

export default function Home() {
  return (
    <div className="min-h-screen flex items-center justify-center px-3 sm:px-6 relative overflow-hidden bg-[#0b0e14]">  
      <div className="absolute inset-0 z-0 bg-cover bg-center"style={{ backgroundImage: "url('https://thumbs.dreamstime.com/b/d-158362572.jpg')" }}>
          <div className="absolute inset-0 bg-[#0b0e14]/80 backdrop-blur-[2px]"></div>
      </div>
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[300px] sm:w-[400px] md:w-[600px] h-[300px] sm:h-[400px] md:h-[600px] bg-[#00d4ff]/10 blur-[150px] rounded-full z-0"></div>
      <div className="text-center max-w-sm sm:max-w-lg md:max-w-2xl relative z-10 bg-[#161b22]/70 backdrop-blur-md p-6 sm:p-8 md:p-12 rounded-3xl border border-[#2d3748] shadow-[0_20px_50px_rgba(0,0,0,0.5)]">
        <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-black text-white mb-4 sm:mb-6 tracking-tighter">
          <span className="text-[#00d4ff]">Filmlar</span> va Seriallar
        </h1>
        <p className="text-sm sm:text-base md:text-lg text-[#8b949e] mb-6 sm:mb-8 leading-relaxed font-medium">
          Dunyo bo'ylab eng so'nggi sevimli seriallar va kino olamidagi eng saralangan asarlar bir manzilda. 
          Siz qidirishingiz, ko'rishingiz va o'z ro'yxatingizni shakllantirishingiz mumkin.
        </p>
        <Link to="/movies" className="inline-block px-6 sm:px-8 md:px-10 py-3 sm:py-4 bg-[#00d4ff] text-black font-black text-sm sm:text-base md:text-lg rounded-xl hover:bg-[#00a3cc] transition-all duration-300 hover:scale-105 shadow-[0_0_20px_rgba(0,212,255,0.4)]">
          Kino olamiga kirish
        </Link>
      </div>
    </div>
  );
}