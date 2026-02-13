export const ModalWrapper = ({ children,onClose }: { children: React.ReactNode,onClose:()=>void }) => {
  return (
    <div onClick={onClose} className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50">
      <div onClick={(e)=>e.stopPropagation()} className="bg-slate-900 rounded-xl p-6 w-full max-w-md">
        {children}
      </div>
    </div>
  );
};
