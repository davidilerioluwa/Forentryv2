import React from 'react';
import {
  AiOutlineHome,
  AiOutlineDelete,
  AiOutlineProfile,
  AiOutlineFileAdd,
} from 'react-icons/ai';
import {
  MdOutlineAssuredWorkload,
  MdOutlineMessage,
  MdOutlineWorkspacePremium,
} from 'react-icons/md';
import { RiLockPasswordLine } from 'react-icons/ri';
import { BiLogOut } from 'react-icons/bi';
function DropDown() {
  return (
    <div className='fixed bg-white text-center border-dgray border rounded-md  w-[300px] top-[75px] right-[15px] p-4 z-20'>
      <ul className='flex flex-col items-center justify-center overflow-y-auto'>
        <li className='flex items-center justify-start gap-3 my-3 text-lg hover:bg-lgray w-full p-2 rounded-md text-dgray hover:text-dblue'>
          <span>My Dashboard</span> <AiOutlineHome />
        </li>
        <li className='flex items-center justify-start gap-3 my-3 text-lg hover:bg-lgray w-full p-2 rounded-md text-dgray hover:text-dblue'>
          <span>My Profile</span> <AiOutlineProfile />
        </li>
        <li className='flex items-center justify-start gap-3 my-3 text-lg hover:bg-lgray w-full p-2 rounded-md text-dgray hover:text-dblue'>
          <span>My Resume</span> <AiOutlineFileAdd />
        </li>
        <li className='flex items-center justify-start gap-3 my-3 text-lg hover:bg-lgray w-full p-2 rounded-md text-dgray hover:text-dblue'>
          <span>Applied jobs</span> <MdOutlineAssuredWorkload />
        </li>
        <li className='flex items-center justify-start gap-3 my-3 text-lg hover:bg-lgray w-full p-2 rounded-md text-dgray hover:text-dblue'>
          <span>Shortlisted jobs</span> <MdOutlineWorkspacePremium />
        </li>
        <li className='flex items-center justify-start gap-3 my-3 text-lg hover:bg-lgray w-full p-2 rounded-md text-dgray hover:text-dblue'>
          <span>Messages</span> <MdOutlineMessage />
        </li>
        <li className='flex items-center justify-start gap-3 my-3 text-lg hover:bg-lgray w-full p-2 rounded-md text-dgray hover:text-dblue'>
          <span>Change password</span> <RiLockPasswordLine />
        </li>
        <li className='flex items-center justify-start gap-3 my-3 text-lg hover:bg-lgray w-full p-2 rounded-md text-dgray hover:text-dblue'>
          <span>Logout</span> <BiLogOut />
        </li>
        <li className='flex items-center justify-start gap-3 my-3 text-lg hover:bg-lgray w-full p-2 rounded-md text-dgray hover:text-dblue'>
          <span>Delete Account</span> <AiOutlineDelete />
        </li>
      </ul>
    </div>
  );
}

export default DropDown;
