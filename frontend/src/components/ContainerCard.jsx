import React from "react";
import { MdPendingActions } from "react-icons/md";
import { FaTruckFast } from "react-icons/fa6";
import { FaLocationDot } from "react-icons/fa6";

import container1 from "../assets/container.png";
import DeleteModal from "./modals/DeleteModal";
import EditModal from "./modals/EditModal";

const ContainerCard = ({ container }) => {
  const statusColors = {
    Pending: "bg-yellow-200",
    "In Transit": "bg-purple-200",
    Delivered: "bg-green-200",
  };

  const status = container.status.toLowerCase();

  const isPending = status === "pending";
  const isTransit = status === "in transit";
  const isDelivered = status === "delivered";

  const formatDate = (date) => {
    if (!date) return "";
    return new Date(date).toLocaleDateString("en-US", {
      year: "numeric",
      month: "short",
      day: "numeric",
    });
  };

  return (
    <div className="flex items-center justify-between p-4 rounded-xl gap-6 relative shadow-sm border border-[#DFDEDA] bg-white">
      <div className="flex items-center w-full gap-6">
        <div className="w-[70%] space-y-2">
          <div
            className={`w-fit px-2 text-sm rounded-full ${
              statusColors[container.status] || "bg-gray-200"
            }`}
          >
            {container.status}
          </div>
          <div>
            <p className="font-semibold">Container ID: #{container.id}</p>
            <p className="text-xs text-[#666666]">
              Booked by: {container.bookedBy}
            </p>
          </div>
          <div className="flex items-center w-full my-4">
            <div className="flex flex-col items-center">
              <div
                className={`w-8 h-8 flex items-center justify-center rounded-full ${
                  isPending || isTransit || isDelivered
                    ? "bg-[#2A8E9E]"
                    : "bg-gray-300"
                } text-white`}
              >
                <MdPendingActions className="size-5" />
              </div>
              <span
                className={`hidden md:block text-xs mt-2 ${
                  isPending || isTransit || isDelivered
                    ? "text-[#2A8E9E]"
                    : "text-[#666666]"
                }`}
              >
                Pending
              </span>
            </div>

            <div
              className={`flex-1 md:-mt-7 ${
                isTransit || isDelivered
                  ? "border-t-4 border-[#2A8E9E]"
                  : "border-t-3 border-dashed border-gray-300"
              }`}
            ></div>

            <div className="flex flex-col items-center">
              <div
                className={`w-8 h-8 flex items-center justify-center rounded-full ${
                  isTransit || isDelivered ? "bg-[#2A8E9E]" : "bg-gray-300"
                } text-white`}
              >
                <FaTruckFast className="size-5" />
              </div>
              <span
                className={`hidden md:block text-xs mt-2 ${
                  isTransit || isDelivered ? "text-[#2A8E9E]" : "text-[#666666]"
                }`}
              >
                In Transit
              </span>
            </div>

            <div
              className={`flex-1 md:-mt-7 ${
                isDelivered
                  ? "border-t-4 border-[#2A8E9E]"
                  : "border-t-3 border-dashed border-gray-300"
              }`}
            ></div>

            <div className="flex flex-col items-center">
              <div
                className={`w-8 h-8 flex items-center justify-center rounded-full ${
                  isDelivered ? "bg-[#2A8E9E]" : "bg-gray-300"
                } text-white`}
              >
                <FaLocationDot className="size-5" />
              </div>
              <span
                className={`hidden md:block text-xs mt-2 ${
                  isDelivered ? "text-[#2A8E9E]" : "text-[#666666]"
                }`}
              >
                Delivered
              </span>
            </div>
          </div>
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium">{container.from}</p>
              <p className="text-sm text-[#666666]">
                {formatDate(container.departure)}
              </p>
            </div>
            <div className="text-end">
              <p className="text-sm font-medium">{container.to}</p>
              <p className="text-sm text-[#666666]">
                {formatDate(container.arrival)}
              </p>
            </div>
          </div>
        </div>
        <div className="w-[30%]">
          <img src={container1} alt="container" />
        </div>
      </div>
      <div className="flex items-center absolute right-1.5 top-1.5 gap-1">
        <EditModal container={container} />
        <DeleteModal container={container} />
      </div>
    </div>
  );
};

export default ContainerCard;
