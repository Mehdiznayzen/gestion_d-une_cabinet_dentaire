"use client";

const GradientButton = ({ children, onClick, icon: Icon }: any) => (
  <button
    onClick={onClick}
    className="flex items-center gap-2 px-4 py-2 cursor-pointer bg-gradient-to-r from-[hsl(199,89%,48%)] to-[hsl(152,60%,52%)] text-white rounded-xl font-semibold shadow-lg shadow-blue-500/20 hover:opacity-90 transition-all active:scale-95"
  >
    {Icon && <Icon size={16} />}
    <p className='text-[14px]'>{children}</p>
  </button>
);

export default GradientButton;