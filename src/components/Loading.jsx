import React from 'react';

function Loading() {
  return (
    <div className="flex flex-col items-center justify-center h-screen gap-4 bg-[#0b0e14]">
      <div className="w-16 sm:w-20 md:w-24 h-16 sm:h-20 md:h-24 border-4 sm:border-6 md:border-8 border-t-4 sm:border-t-6 md:border-t-8 border-[#00d4ff] rounded-full animate-spin"></div>
      <span className="text-sm sm:text-base md:text-lg text-[#00d4ff] font-bold tracking-widest">LOADING...</span>
    </div>
  );
}

export default Loading;
