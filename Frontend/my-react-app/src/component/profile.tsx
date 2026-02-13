import { Portal } from "./ui/Portal";

type UserProfile = {
  name: string;
  email: string;
  avatar?: string;
};

type UserProfilePortalProps = {
  user: UserProfile | null;
  onClose: () => void;
  onLogout: () => void;
};

export const UserProfilePortal = ({
  user,
  onClose,
  onLogout,
}: UserProfilePortalProps) => {
  if (!user) return null;

  return (
    <Portal>
      {/* Overlay */}
      <div
        onClick={onClose}
        className="fixed inset-0 bg-black/60 flex items-center justify-center z-50"
      >
        {/* Card */}
        <div
          onClick={(e) => e.stopPropagation()}
          className="bg-slate-900 rounded-xl p-6 w-full max-w-sm shadow-lg"
        >
          {/* Header */}
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-xl font-semibold text-white">
              User Profile
            </h2>
            <button
              onClick={onClose}
              className="text-slate-400 hover:text-white"
            >
              ✕
            </button>
          </div>

          {/* Avatar */}
          <div className="flex flex-col items-center gap-4">
            <img
              src={
                user.avatar ||
                `https://ui-avatars.com/api/?name=${user.name}`
              }
              alt={user.name}
              className="w-24 h-24 rounded-full object-cover border border-slate-700"
            />

            <h3 className="text-lg font-medium text-white">
              {user.name}
            </h3>

            <p className="text-sm text-slate-400">
              {user.email}
            </p>
          </div>

          {/* Divider */}
          <div className="my-6 border-t border-slate-700" />

          {/* Logout Button */}
          <button
            onClick={onLogout}
            className="
              w-full py-2 rounded-lg
              bg-red-600 hover:bg-red-700
              text-white font-medium
              transition
            "
          >
            Logout
          </button>
        </div>
      </div>
    </Portal>
  );
};
