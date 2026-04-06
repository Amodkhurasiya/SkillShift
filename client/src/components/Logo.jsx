const Logo = () => {
    return (
        <div className="flex items-center gap-3 group cursor-pointer">
            {/* Animated Icon */}
            <div className="relative">
                <div className="w-12 h-12 bg-gradient-to-br from-[#B9B4C7] to-[#5C5470] rounded-xl rotate-45 group-hover:rotate-[405deg] transition-all duration-500 shadow-lg group-hover:shadow-[#B9B4C7]/50">
                    <div className="absolute inset-2 bg-[#352F44] rounded-lg"></div>
                    <div className="absolute inset-0 flex items-center justify-center -rotate-45">
                        <svg className="w-6 h-6 text-[#B9B4C7] group-hover:scale-110 transition-transform" fill="currentColor" viewBox="0 0 24 24">
                            <path d="M12 2L2 7v10c0 5.55 3.84 10.74 9 12 5.16-1.26 9-6.45 9-12V7l-10-5zm0 2.18l8 3.6v9.22c0 4.45-3.08 8.61-7.5 9.75-.28-.07-.56-.15-.83-.24-3.42-1.14-6.67-4.3-6.67-9.51V7.78l8-3.6z" />
                            <path d="M10.5 13.5l-2-2-1.41 1.41L10.5 16.5l6-6-1.41-1.41z" />
                        </svg>
                    </div>
                </div>
                {/* Glow effect */}
                <div className="absolute inset-0 bg-[#B9B4C7] rounded-xl blur-xl opacity-0 group-hover:opacity-30 transition-opacity duration-500"></div>
            </div>

            {/* Text */}
            <div className="flex flex-col">
                <span className="text-2xl font-black text-[#FAF0E6] tracking-tight group-hover:text-[#B9B4C7] transition-colors duration-300">
                    Skill<span className="text-[#B9B4C7] group-hover:text-[#FAF0E6]">Sift</span>
                </span>
                <span className="text-xs text-[#B9B4C7]/60 font-medium tracking-wider uppercase">
                    AI Assessment
                </span>
            </div>
        </div>
    );
};

export default Logo;
