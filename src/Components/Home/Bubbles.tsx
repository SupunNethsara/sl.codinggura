// Bubbles.tsx
export default function Bubbles() {
  return (
    <div>
      {/* Bubble 1 */}
      <div className="absolute -top-2 -left-2 w-20 h-20 bg-blue-400/40 rounded-full opacity-70 animate-float shadow-[0_10px_25px_rgba(0,0,0,0.3),inset_0_-5px_10px_rgba(0,0,0,0.2),inset_0_5px_10px_rgba(255,255,255,0.2)] flex items-center justify-center hover:scale-110 transition-transform duration-300">
        <svg
          className="w-10 h-10 animate-pulse"
          viewBox="0 0 24 24"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M12 2L22 7V17L12 22L2 17V7L12 2Z"
            stroke="white"
            strokeWidth="2"
            strokeLinejoin="round"
          />
          <path
            d="M2 7L12 12V22"
            stroke="white"
            strokeWidth="2"
            strokeLinejoin="round"
          />
          <path
            d="M22 7L12 12V22"
            stroke="white"
            strokeWidth="2"
            strokeLinejoin="round"
          />
          <path
            d="M12 12L22 7"
            stroke="white"
            strokeWidth="2"
            strokeLinejoin="round"
          />
          <path
            d="M12 12L2 7"
            stroke="white"
            strokeWidth="2"
            strokeLinejoin="round"
          />
        </svg>
      </div>

      {/* Bubble 2 */}
      <div className="absolute bottom-0 -right-10 w-28 h-28 bg-teal-400/25 rounded-full opacity-90 animate-float animation-delay-2500 shadow-[0_15px_30px_rgba(0,255,255,0.2),inset_0_-5px_10px_rgba(0,0,0,0.2),inset_0_5px_10px_rgba(255,255,255,0.3)] flex items-center justify-center hover:scale-110 transition-transform duration-300">
        <svg
          className="w-14 h-14 mb-4 text-white animate-bounce-slow"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="2"
            d="M12 2l7 4v5c0 5.25-3.5 10-7 11-3.5-1-7-5.75-7-11V6l7-4z"
          />
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="2"
            d="M10 11v2a2 2 0 104 0v-2a2 2 0 00-4 0z"
          />
        </svg>
      </div>

      {/* Bubble 3 */}
      <div className="absolute -bottom-12 -left-5 w-20 h-20 bg-blue-400/30 rounded-full opacity-70 animate-float animation-delay-1500 shadow-[0_10px_25px_rgba(0,0,0,0.3),inset_0_-5px_10px_rgba(0,0,0,0.2),inset_0_5px_10px_rgba(255,255,255,0.2)] flex items-center justify-center hover:scale-110 transition-transform duration-300">
        <svg
          className="w-10 h-10 animate-pulse"
          viewBox="0 0 24 24"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M7 8L3 12L7 16"
            stroke="white"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M17 8L21 12L17 16"
            stroke="white"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M14 4L10 20"
            stroke="white"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </div>

      {/* Bubble 4 */}
      <div className="absolute top-1/4 -right-4 w-16 h-16 bg-blue-400/20 rounded-full opacity-70 animate-float animation-delay-2000 shadow-[0_10px_25px_rgba(0,0,0,0.3),inset_0_-5px_10px_rgba(0,0,0,0.2),inset_0_5px_10px_rgba(255,255,255,0.2)] flex items-center justify-center hover:scale-110 transition-transform duration-300">
        <svg
          className="w-8 h-8 animate-pulse"
          viewBox="0 0 24 24"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M12 8C16.9706 8 21 6.65685 21 5C21 3.34315 16.9706 2 12 2C7.02944 2 3 3.34315 3 5C3 6.65685 7.02944 8 12 8Z"
            stroke="white"
            strokeWidth="2"
            strokeLinejoin="round"
          />
          <path
            d="M21 12C21 13.66 17 15 12 15C7 15 3 13.66 3 12"
            stroke="white"
            strokeWidth="2"
            strokeLinejoin="round"
          />
          <path
            d="M3 5V19C3 20.66 7 22 12 22C17 22 21 20.66 21 19V5"
            stroke="white"
            strokeWidth="2"
            strokeLinejoin="round"
          />
        </svg>
      </div>

      {/* Bubble 5 */}
      <div className="absolute top-25 -left-10 w-24 h-24 bg-purple-400/20 rounded-full opacity-80 animate-float animation-delay-500 shadow-[0_10px_25px_rgba(125,95,255,0.3),inset_0_-5px_10px_rgba(0,0,0,0.2),inset_0_5px_10px_rgba(255,255,255,0.2)] flex items-center justify-center hover:scale-110 transition-transform duration-300">
        <svg
          className="w-12 h-12 animate-spin-slow"
          viewBox="0 0 24 24"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M12 2C6.47715 2 2 6.47715 2 12C2 17.5228 6.47715 22 12 22C17.5228 22 22 17.5228 22 12C22 6.47715 17.5228 2 12 2Z"
            stroke="white"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M16 12L12 12L12 8"
            stroke="white"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M8 12L12 12L12 16"
            stroke="white"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </div>
    </div>
  );
}