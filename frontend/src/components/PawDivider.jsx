export default function PawDivider({ className = '' }) {
  return (
    <div className={`flex items-center gap-3 my-8 ${className}`}>
      <div className="flex-1 h-px bg-gradient-to-r from-transparent via-[#F0D9C0] to-[#F0D9C0]" />
      <span className="text-2xl select-none">🐾</span>
      <span className="text-lg select-none text-[#FFC493]">🐾</span>
      <span className="text-2xl select-none">🐾</span>
      <div className="flex-1 h-px bg-gradient-to-l from-transparent via-[#F0D9C0] to-[#F0D9C0]" />
    </div>
  );
}
