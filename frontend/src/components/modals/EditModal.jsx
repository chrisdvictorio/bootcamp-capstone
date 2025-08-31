import React from "react";

import { MdEdit } from "react-icons/md";

const EditModal = ({ container }) => {
  return (
    <>
      <button
        onClick={() => document.getElementById("edit_modal").showModal()}
        className="p-1 border rounded-md cursor-pointer"
      >
        <MdEdit className="size-4 text-gray-600" />
      </button>
      <dialog id="edit_modal" className="modal">
        <div className="modal-box bg-white">
          <form method="dialog" className="space-y-4">
            <button className="btn btn-sm btn-circle btn-ghost absolute right-2 top-2">
              ✕
            </button>
            <h3 className="font-bold text-lg">
              Edit Container #{container.id}
            </h3>
            <div className="flex flex-col gap-1">
              <label htmlFor="status" className="text-sm">
                Status
              </label>
              <select id="status" className="border p-1 rounded-md">
                <option value="pending">Pending</option>
                <option value="in-transit">In Transit</option>
                <option value="delivered">Delivered</option>
              </select>
            </div>
            <div className="flex flex-col md:flex-row justify-between gap-4">
              <div className="flex flex-col gap-1">
                <label htmlFor="origin" className="text-sm">
                  Origin
                </label>
                <input
                  id="origin"
                  type="text"
                  className="border px-2 py-1 rounded-md"
                />
              </div>
              <div className="flex flex-col gap-1">
                <label htmlFor="destination" className="text-sm">
                  Destination
                </label>
                <input
                  id="destination"
                  type="text"
                  className="border px-2 py-1 rounded-md"
                />
              </div>
            </div>
            <div className="flex flex-col relative">
              <label htmlFor="weight" className="text-sm">
                Weight
              </label>
              <input
                id="weight"
                type="text"
                className="border px-2 py-1 rounded-md"
              />
              <span className="absolute right-3 top-7 text-gray-500">kg</span>
            </div>
            <div className="flex flex-col md:flex-row justify-between  gap-4">
              <div className="flex flex-col gap-1">
                <label htmlFor="departure-date" className="text-sm">
                  Departure Date
                </label>
                <input
                  id="departure-date"
                  type="text"
                  className="border px-2 py-1 rounded-md"
                />
              </div>
              <div className="flex flex-col gap-1">
                <label htmlFor="arrival-date" className="text-sm">
                  Arrival Date
                </label>
                <input
                  id="arrival-date"
                  type="text"
                  className="border px-2 py-1 rounded-md"
                />
              </div>
            </div>
            <div className="flex flex-col gap-1">
              <label htmlFor="booked-by" className="text-sm">
                Booked By
              </label>
              <input
                id="booked-by"
                type="text"
                className="border px-2 py-1 rounded-md"
              />
            </div>
            <button className="cursor-pointer w-full px-4 py-2 rounded-lg bg-[#2A8E9E] hover:bg-[#023347] text-white">
              Save Changes
            </button>
          </form>
        </div>
      </dialog>
    </>
  );
};

export default EditModal;
