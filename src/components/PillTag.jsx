function PillTag({ icon, content }) {
  return (
    <div className="flex flex-row gap-2 items-center border rounded-4xl p-2 px-2 md:px-4 border-cyber-orange text-cyber-orange opacity-30 mb-8 md:mb-8 animate-pulse text-xs transition-all hover:scale-105 hover:opacity-70">
      {icon}
      <span className="hidden md:block">{content}</span>
    </div>
  );
}

export default PillTag;
