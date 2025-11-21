import React from "react";
import { Upload, FileSearch, MessageSquare } from "lucide-react";

interface MenuItem {
  id: string;
  label: string;
  icon: React.ReactNode;
  onClick?: () => void;
}

interface LetMenuBarProps {
  active?: string;
  onChange?: (id: string) => void;
}

const LetMenuBar: React.FC<LetMenuBarProps> = ({ active, onChange }) => {
  const menuItems: MenuItem[] = [
    {
      id: "upload",
      label: "Upload Docs",
      icon: <Upload className="w-5 h-5" />,
    },
    {
      id: "atsInfo",
      label: "View ATS Info",
      icon: <FileSearch className="w-5 h-5" />,
    },
    {
      id: "chat",
      label: "Chat",
      icon: <MessageSquare className="w-5 h-5" />,
    },
  ];

  return (
    <div className="w-60 bg-white shadow-lg rounded-2xl p-4 flex flex-col gap-4">
      {menuItems.map((item) => {
        const isActive = active === item.id;

        return (
          <button
            key={item.id}
            onClick={() => onChange && onChange(item.id)}
            className={`cursor-pointer flex items-center gap-4 px-4 py-3 rounded-xl transition-all duration-300 w-full text-left
            ${isActive ? "bg-indigo-600 text-white shadow-md" : "text-gray-700 hover:bg-gray-100"}
          `}
          >
            <div className={`${isActive ? "text-white" : "text-gray-600"}`}>
              {item.icon}
            </div>

            <span className="text-base font-medium">{item.label}</span>
          </button>
        );
      })}
    </div>
  );
};

export default LetMenuBar;
