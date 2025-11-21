import React from "react";
import { FileSearch } from "lucide-react";

interface IProps {
  open: boolean;
  title?: string;
  message?: string;
  gifUrl?: string;
}

const LoadingModal: React.FC<IProps> = ({
  open,
  title = "Scanning CV...",
  message = "Please wait while we analyze your resume.",
  gifUrl=`https://media.tenor.com/j3Dbjf_XJRYAAAAi/cv-resume.gif`,
}) => {
  if (!open) return null;

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-[999]">
      
      <div className="bg-white/10 border border-white/20 backdrop-blur-2xl p-6 w-full max-w-md rounded-2xl shadow-xl animate-fadeIn relative">

       
        {/* Icon & Title */}
        <div className="flex flex-col items-center">
          <FileSearch className="w-12 h-12 text-white mb-3 opacity-90" />
          <h2 className="text-2xl font-semibold text-white text-center mb-2">
            {title}
          </h2>
        </div>

        {/* GIF */}
        <div className="flex justify-center my-3">
          <img 
            src={gifUrl}
            alt="Scanning Animation"
            className="w-40 h-40 object-contain rounded-lg shadow-md"
          />
        </div>

        {/* Message */}
        <p className="text-white/90 text-center text-sm tracking-wide">
          {message}
        </p>

      </div>
    </div>
  );
};

export default LoadingModal;
