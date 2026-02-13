import { Portal } from "./ui/Portal";

export const Check = ({
  handleClose,
  handleDelete,
}: {
  handleClose: () => void;
  handleDelete: () => void;
}) => {
  return (
    <Portal>
      <div className="fixed inset-0 bg-black/50 transparent flex items-center justify-center z-50">
        <div className="bg-white p-6 rounded-lg shadow-lg w-full max-w-md">
          <h2 className="text-xl font-semibold mb-4">Confirm Delete</h2>
          <p className="mb-4">Are you sure you want to delete this task?</p>

          <div className="flex justify-end gap-4">
            <button
              onClick={handleClose} // ✅ correct
              className="px-4 py-2 bg-gray-300 rounded hover:bg-gray-400"
            >
              Cancel
            </button>

            <button
              onClick={handleDelete} // ✅ correct
              className="px-4 py-2 bg-red-600 text-white rounded hover:bg-red-700"
            >
              Delete
            </button>
          </div>
        </div>
      </div>
    </Portal>
  );
};
