import { Construction, ArrowLeft } from "lucide-react";
import { useNavigate } from "@tanstack/react-router";

export const NotYetPage = ({
  title = "Feature Not Ready",
  description = "This page is under development. Please check back later.",
}: {
  title?: string;
  description?: string;
}) => {
  const navigate = useNavigate();

  return (
    <div className="h-screen w-full bg-slate-950">

    <div className="min-h-[70vh] flex items-center justify-center">
      <div className="text-center max-w-md bg-slate-900 border border-slate-800 rounded-2xl p-8 shadow-lg">
        {/* Icon */}
        <div className="flex justify-center mb-4">
          <div className="bg-indigo-500/20 p-4 rounded-full">
            <Construction className="text-indigo-400 w-8 h-8" />
          </div>
        </div>

        {/* Title */}
        <h2 className="text-2xl font-semibold text-white mb-2">
          {title}
        </h2>

        {/* Description */}
        <p className="text-slate-400 text-sm mb-6">
          {description}
        </p>

        {/* Action */}
        <button
          onClick={() => navigate({ to: "/dashboard" })}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-white transition"
        >
          <ArrowLeft size={16} />
          Go Back
        </button>
      </div>
    </div>
    </div>
  );
};
