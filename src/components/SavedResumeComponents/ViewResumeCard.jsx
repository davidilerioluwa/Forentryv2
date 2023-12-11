import React from "react";
import { RiDeleteBinLine } from "react-icons/ri";
import { FaReceipt } from "react-icons/fa";

const ViewResumeCard = ({ name, role, address }) => {
  return (
    <div className="grid gap-4 p-3 w-full rounded-md bg-white drop-shadow-2xl border border-dblue">
      <div className="flex items-center gap-4">
        <img
          className="w-20 h-20 rounded-full"
          src="/images/john-doe.jpg"
          alt=""
        />
        <div className="flex flex-col">
          <h2 className="font-bold text-dblue">{name}</h2>
          <p>{role}</p>
          <p>{address}</p>
        </div>
      </div>
      <div className="flex items-center gap-2">
        <button className="border border-dblue rounded-md py-2 px-6 flex gap-2">
          <FaReceipt className="my-auto"/> View Resume
        </button>
        <button className="border border-dblue rounded-md py-2 px-6 flex gap-2">
          <RiDeleteBinLine className="my-auto" /> Delete
        </button>
      </div>
    </div>
  );
};

export default ViewResumeCard;
