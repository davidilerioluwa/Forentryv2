import React from "react";
import profileImage from "../assets/profileImage.svg";

const  UpdateProfile = () => {
  return (
    <section>
      <div className="bg-white border border-dblue rounded-xl px-6 py-4 flex justify-between xxs:flex-col sm:flex-row xxs:gap-4 sm:gap-0">
        <div className="flex gap-8">
          <img src={profileImage} alt="" />
          <span>
            <p className="text-dblue">Petr Xander</p>
            <p className="text-dgray text-xs md:text-sm">Backend Developer</p>
          </span>
        </div>
        <div className="my-auto">
          <button className="mr-4 bg-dblue p-2 text-white rounded-md text-xs md:text-sm">
            Upload new picture
          </button>
          <button className="bg-black p-2 text-white rounded-md text-xs md:text-sm">
            Remove
          </button>
        </div>
      </div>
    </section>
  );
}

export default UpdateProfile;
