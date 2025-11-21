import React from "react";
import ResumeHighlights from "./ResumeHighLights";

export default function MatchScore({
  score,
  strengths,
  gaps,
}: {
  score: number;
  strengths: string[];
  gaps: string[];
}) {
  return (
    <div className="flex flex-col">
    <div className="w-full max-w-sm bg-black rounded-2xl border border-white/10 shadow-xl p-6 flex flex-col items-center text-center mt-8">

      <h2 className="text-2xl font-semibold text-white mb-4">
        Match Score
      </h2>

      {/* SCORE CIRCLE */}
      <div className="relative w-40 h-40 mb-6">
        <svg className="w-full h-full transform -rotate-90">
          <circle
            cx="80"
            cy="80"
            r="70"
            stroke="white"
            strokeWidth="10"
            className="opacity-20"
            fill="none"
          />
          <circle
            cx="80"
            cy="80"
            r="70"
            stroke="url(#gradient)"
            strokeWidth="10"
            strokeLinecap="round"
            fill="none"
            strokeDasharray={440}
            strokeDashoffset={440 - (440 * score) / 100}
            className="transition-all duration-700"
          />

          <defs>
            <linearGradient id="gradient">
              <stop offset="0%" stopColor="#a855f7" />
              <stop offset="100%" stopColor="#ec4899" />
            </linearGradient>
          </defs>
        </svg>

        <span className="absolute inset-0 flex items-center justify-center text-4xl font-bold text-white">
          {score}%
        </span>
      </div>

      {/* HIGHLIGHTS SECTION */}
     
    </div>
    <ResumeHighlights strengths={strengths} gaps={gaps} insights={[]}/>
    </div>
  );
}
