import React from "react";
import toast from "react-hot-toast";

function ToastTest() {
  return (
    <div className="p-6 flex flex-col gap-3">
      <button
        onClick={() => toast.success("Saved successfully")}
        className="bg-green-500 text-white px-4 py-2 rounded"
      >
        Show Success Toast
      </button>

      <button
        onClick={() => toast.error("Something went wrong")}
        className="bg-red-500 text-white px-4 py-2 rounded"
      >
        Show Error Toast
      </button>
    </div>
  );
}

export default ToastTest;
