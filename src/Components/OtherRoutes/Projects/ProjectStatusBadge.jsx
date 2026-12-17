import React from "react";

const ProjectStatusBadge = ({ status }) => {
  if (status === "ongoing") {
    return (
      <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-sm text-[10px] font-semibold uppercase tracking-[0.18em] bg-navy-950/90 text-gold-300 border border-gold-400/50 backdrop-blur-md">
        <span className="w-1.5 h-1.5 rounded-full bg-gold-400" />
        Ongoing
      </span>
    );
  }

  return (
    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-sm text-[10px] font-semibold uppercase tracking-[0.18em] bg-white/95 text-navy-950 border border-slate-200 shadow-sm">
      <span className="w-1.5 h-1.5 rounded-full bg-emerald-600" />
      Completed
    </span>
  );
};

export default ProjectStatusBadge;
