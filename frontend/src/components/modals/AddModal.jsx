import React from "react";

import { MdAdd } from "react-icons/md";

const AddModal = () => {
  return (
    <>
      <button
        onClick={() => document.getElementById("add_modal").showModal()}
        className="flex flex-col items-center justify-center p-4 rounded-xl border-2 border-dashed border-gray-300 hover:border-[#2A8E9E] hover:bg-blue-50 cursor-pointer transition"
      >
        <div className="w-12 h-12 flex items-center justify-center rounded-full bg-blue-100 text-blue-500">
          <MdAdd className="size-6" />
        </div>
        <p className="mt-2 text-sm text-gray-600">Add Container</p>
      </button>
      <dialog id="add_modal" className="modal">
        <div className="modal-box bg-white">
          <form method="dialog" className="space-y-4">
            <button className="btn btn-sm btn-circle btn-ghost absolute right-2 top-2">
              ✕
            </button>
            <h3 className="font-bold text-lg">Add New Container</h3>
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
            <div className="flex flex-col relative gap-1">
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
              Create Container
            </button>
          </form>
        </div>
      </dialog>
    </>
  );
};

export default AddModal;
