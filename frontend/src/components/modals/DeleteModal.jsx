import React from "react";

import { MdDelete } from "react-icons/md";

const DeleteModal = ({ container }) => {
  return (
    <>
      <button
        onClick={() => document.getElementById("delete_modal").showModal()}
        className="p-1 border rounded-md cursor-pointer"
      >
        <MdDelete className="size-4 text-red-500" />
      </button>
      <dialog id="delete_modal" className="modal">
        <div className="modal-box bg-white">
          <form method="dialog">
            <button className="btn btn-sm btn-circle btn-ghost absolute right-2 top-2">
              ✕
            </button>
            <h3 className="font-bold text-lg">
              Delete Container #{container.id}
            </h3>
            <p className="py-4">
              Are you sure you want to delete this container?
            </p>
            <div className="flex items-center justify-end gap-2">
              <button className="px-4 py-1 rounded-md cursor-pointer bg-red-300 hover:bg-red-400">
                Delete
              </button>
              <button className="px-4 py-1 rounded-md cursor-pointer bg-gray-300 hover:bg-gray-400">
                Cancel
              </button>
            </div>
          </form>
        </div>
      </dialog>
    </>
  );
};

export default DeleteModal;
