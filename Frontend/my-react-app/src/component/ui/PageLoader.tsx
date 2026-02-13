import { ClipLoader } from "react-spinners";

export const PageLoader = () => {
  return (
    <div className="h-screen flex items-center justify-center bg-slate-950">
      <ClipLoader color="#6366f1" size={45} />
    </div>
  );
};
