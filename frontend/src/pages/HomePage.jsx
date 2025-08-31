import React, { useState } from "react";
import { MdFilterAlt, MdSearch } from "react-icons/md";

import ContainerCard from "../components/ContainerCard";
import AddModal from "../components/modals/AddModal";

const HomePage = () => {
  const [containers, setContainers] = useState([
    {
      id: "C001",
      from: "Philippines",
      to: "Japan",
      status: "In Transit",
      arrival: "2025-09-05T10:00:00Z",
      departure: "2025-09-01T08:30:00Z",
      bookedBy: "ABC Logistics",
    },
    {
      id: "C002",
      from: "Philippines",
      to: "Singapore",
      status: "Pending",
      arrival: "2025-09-10T14:00:00Z",
      departure: "2025-09-08T07:15:00Z",
      bookedBy: "Global Shipping Co.",
    },
    {
      id: "C003",
      from: "Philippines",
      to: "Hong Kong",
      status: "Delivered",
      arrival: "2025-08-28T12:00:00Z",
      departure: "2025-08-23T09:00:00Z",
      bookedBy: "Ocean Freight Ltd.",
    },
    {
      id: "C004",
      from: "Philippines",
      to: "USA",
      status: "In Transit",
      arrival: "2025-09-15T18:00:00Z",
      departure: "2025-09-05T06:45:00Z",
      bookedBy: "Pacific Traders",
    },
    {
      id: "C005",
      from: "Philippines",
      to: "Australia",
      status: "Pending",
      arrival: "2025-09-12T09:30:00Z",
      departure: "2025-09-09T04:30:00Z",
      bookedBy: "BlueWave Logistics",
    },
    {
      id: "C006",
      from: "Philippines",
      to: "Thailand",
      status: "Delivered",
      arrival: "2025-08-25T15:00:00Z",
      departure: "2025-08-20T11:20:00Z",
      bookedBy: "FastTrack Cargo",
    },
    {
      id: "C007",
      from: "Philippines",
      to: "UAE",
      status: "In Transit",
      arrival: "2025-09-20T20:00:00Z",
      departure: "2025-09-10T07:00:00Z",
      bookedBy: "Royal Express",
    },
    {
      id: "C008",
      from: "Philippines",
      to: "China",
      status: "Pending",
      arrival: "2025-09-14T16:00:00Z",
      departure: "2025-09-11T10:15:00Z",
      bookedBy: "Eastern Shipping Corp.",
    },
  ]);

  const [search, setSearch] = useState("");

  const filteredContainers = containers.filter(
    (container) =>
      container.id.toLowerCase().includes(search.toLowerCase()) ||
      container.status.toLowerCase().includes(search.toLowerCase()) ||
      container.from.toLowerCase().includes(search.toLowerCase()) ||
      container.to.toLowerCase().includes(search.toLowerCase()) ||
      container.bookedBy.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <section id="home-page" className="space-y-8">
      <div className="flex items-center justify-between relative p-4 rounded-lg shadow-sm border border-[#43899A] bg-white">
        <div className="flex gap-4">
          <div className="dropdown dropdown-start">
            <div tabIndex={0} role="button">
              <div className="flex items-center gap-1 cursor-pointer hover:text-[#2A8D9D] text-black">
                <MdFilterAlt className="size-6 " />
                <p>Filter</p>
              </div>
            </div>
            <div
              tabIndex={0}
              className="dropdown-content menu rounded-box z-1 w-70 p-4 shadow-sm border bg-white"
            >
              <form className="space-y-2">
                <div>
                  <label>Container Id</label>
                  <input
                    type="text"
                    className="border px-2 rounded-md w-full"
                  />
                </div>
                <div className="flex flex-col gap-1">
                  <label htmlFor="status" className="text-sm">
                    Status
                  </label>
                  <select id="status" className="border px-1 rounded-md">
                    <option value="pending">Pending</option>
                    <option value="in-transit">In Transit</option>
                    <option value="delivered">Delivered</option>
                  </select>
                </div>
                <div className="flex flex-col items-start">
                  <div className="flex items-center flex-row-reverse gap-1 bg-white">
                    <label htmlFor="departure">Departure</label>
                    <input
                      type="radio"
                      id="departure"
                      name="travelType"
                      value="departure"
                      className="w-4 h-4"
                    />
                  </div>
                  <div className="flex items-center flex-row-reverse gap-1">
                    <label htmlFor="arrival">Arrival</label>
                    <input
                      type="radio"
                      id="arrival"
                      name="travelType"
                      value="arrival"
                      className="w-4 h-4"
                    />
                  </div>
                </div>
                <div className="flex flex-col">
                  <label htmlFor="date">Date</label>
                  <input
                    id="date"
                    type="date"
                    className="border px-2 py-1 rounded-md w-full bg-green-50"
                  />
                </div>
                <div>
                  <label htmlFor="port-name">Port Name</label>
                  <input
                    id="port-name"
                    type="text"
                    className="border px-2 rounded-md w-full"
                  />
                </div>
                <div className="flex items-center justify-between gap-4">
                  <button className="cursor-pointer px-2 py-1 w-full rounded-md bg-[#2A8E9E] hover:bg-[#023347] text-white">
                    Filter
                  </button>
                  <button className="cursor-pointer px-2 py-1 w-full rounded-md bg-gray-300 hover:bg-gray-400">
                    Reset
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
        <div className="absolute left-1/2 -translate-x-1/2">
          <div className="relative hidden md:block">
            <input
              id="search"
              type="search"
              placeholder="Search container..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="border pl-9 pr-3 py-1 rounded-full  border-[#DFDEDA] bg-white"
            />
            <span className="absolute inset-y-0 left-3 flex items-center text-gray-400">
              <MdSearch className="size-5" />
            </span>
          </div>
        </div>
        <button className="px-4 py-1 rounded-lg cursor-pointer bg-[#2A8E9E] hover:bg-[#023347] text-white">
          Generate Table
        </button>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 2xl:grid-cols-3 gap-6">
        <AddModal />
        {filteredContainers.map((container) => (
          <ContainerCard key={container.id} container={container} />
        ))}
      </div>
    </section>
  );
};

export default HomePage;
