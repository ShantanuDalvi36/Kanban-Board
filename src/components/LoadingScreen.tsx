const LoadingScreen = () => {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-[#7209B7] via-[#5a189a] to-[#4361EE] relative overflow-hidden">
      {/* Animated background particles */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute w-96 h-96 bg-[#F72585]/20 rounded-full blur-3xl animate-pulse top-1/4 left-1/4"></div>
        <div className="absolute w-96 h-96 bg-[#4CC9F0]/20 rounded-full blur-3xl animate-pulse bottom-1/4 right-1/4 animation-delay-1000"></div>
      </div>

      <div className="relative z-10 text-center space-y-8 fade-in">
        {/* Rotating neon gradient ring */}
        <div className="relative mx-auto w-32 h-32">
          <div className="absolute inset-0 rounded-full border-4 border-transparent bg-gradient-to-r from-[#F72585] via-[#7209B7] to-[#4361EE] bg-clip-border animate-spin"></div>
          <div className="absolute inset-2 rounded-full bg-gradient-to-br from-[#7209B7] to-[#4361EE]"></div>
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="w-20 h-20 rounded-full bg-gradient-to-br from-[#F72585]/30 to-[#4CC9F0]/30 animate-pulse"></div>
          </div>
        </div>

        {/* Text */}
        <div className="space-y-3">
          <h1 className="text-4xl font-bold text-white drop-shadow-[0_0_15px_rgba(247,37,133,0.5)]">
            My Kanban Board
          </h1>
          <p className="text-[#EDEDED] text-lg font-light animate-pulse">
            Getting things ready...
          </p>
        </div>

        {/* Progress line */}
        <div className="w-64 h-1 mx-auto bg-white/10 rounded-full overflow-hidden">
          <div className="h-full bg-gradient-to-r from-[#F72585] via-[#7209B7] to-[#4CC9F0] animate-progress shadow-[0_0_15px_rgba(247,37,133,0.6)]"></div>
        </div>
      </div>

      <style>{`
        @keyframes progress {
          0% { width: 0%; }
          100% { width: 100%; }
        }
        
        .animate-progress {
          animation: progress 2s ease-in-out infinite;
        }
        
        .animation-delay-1000 {
          animation-delay: 1s;
        }
      `}</style>
    </div>
  );
};

export default LoadingScreen;
