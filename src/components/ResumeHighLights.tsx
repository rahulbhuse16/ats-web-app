import { Sparkles, AlertTriangle, Lightbulb } from "lucide-react";

export default function ResumeHighlights({
  strengths,
  gaps,
  insights,
}: {
  strengths: string[];
  gaps: string[];
  insights: string[];
}) {
  return (
    <div className="mt-10 flex-col gap-6">
      <HighlightCard
        title="Strengths"
        subtitle="Your key strong areas identified in resume"
        items={strengths}
        icon={<Sparkles className="w-5 h-5 text-green-400" />}
        badgeColor="bg-green-500/15 text-green-400 border-green-500/20"
      />

      <HighlightCard
        title="Gaps"
        subtitle="Missing or weak areas compared to job description"
        items={gaps}
        icon={<AlertTriangle className="w-5 h-5 text-red-400" />}
        badgeColor="bg-red-500/15 text-red-400 border-red-500/20"
      />

      <HighlightCard
        title="Insights"
        subtitle="AI-generated suggestions and takeaways"
        items={insights}
        icon={<Lightbulb className="w-5 h-5 text-blue-400" />}
        badgeColor="bg-blue-500/15 text-blue-400 border-blue-500/20"
      />
    </div>
  );
}

function HighlightCard({
  title,
  subtitle,
  items,
  icon,
  badgeColor,
}: {
  title: string;
  subtitle: string;
  items: string[];
  icon: React.ReactNode;
  badgeColor: string;
}) {
  return (
    <div
      className="
        p-6 rounded-2xl border border-white/10 
        bg-white/[0.04] backdrop-blur-xl shadow-lg
        transition-all duration-300 hover:shadow-2xl hover:scale-[1.01]
      "
    >
      {/* Header */}
      <div className="flex items-center gap-3 mb-3">
        <div className="p-2 rounded-xl bg-white/10">{icon}</div>

        <div>
          <h3 className="text-lg font-semibold text-black">{title}</h3>
          <p className="text-xs text-white/60">{subtitle}</p>
        </div>
      </div>

      {/* Chip List (Horizontal, Wrap) */}
      <div className="mt-4 flex flex-wrap gap-2">
        {items?.length ? (
          items?.map((item, idx) => (
            <span
              key={idx}
              className={`
                px-3 py-1 rounded-full text-xs font-medium
                border 
                ${badgeColor}
                shadow-sm whitespace-nowrap 
                transition-all duration-300
                hover:scale-105 hover:shadow-md
              `}
            >
              {item}
            </span>
          ))
        ) : (
          <p className="text-white/50 text-sm italic">No information found</p>
        )}
      </div>
    </div>
  );
}
