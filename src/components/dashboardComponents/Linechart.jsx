import React from 'react'
import state from '../../store/state';
import { useSnapshot } from 'valtio';
import {
    LineChart,
    Line,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    Legend
  } from "recharts";
  
  const data = [
    {
      name: "January",
      views: 4000,
    },
    {
      name: "February",
      views: 3000,
    },
    {
      name: "March",
      views: 2000,
    },
    {
      name: "April",
      views: 2780,
    },
    {
      name: "May",
      views: 1890,
    },
    {
      name: "June",
      views: 2390,
    },
    {
      name: "July",
      views: 3490,
    }
  ];

const Linechart = () => {
  const snap=useSnapshot(state)
 
  return (
    <div className='relative bg-white rounded-md py-12 md:px-5 xl:col-span-2 '>
      
    <h4 className='absolute left-3 top-3 font-bold'>{snap.accountType==="employer"?"Created Jobs":"Profile Views"}</h4>
    <div className='overflow-x-auto'>
      <LineChart
        width={600}
        height={300}
        data={data}
        margin={{
          top: 15,
          right: 20,
          left: 2,
          bottom: 5
        }}
      >
        <CartesianGrid strokeDasharray="3 3" />
        <XAxis dataKey="name" />
        <YAxis />
        <Tooltip />
        <Legend />
        <Line type="monotone" dataKey="views" stroke="#82ca9d" />
      </LineChart>
    </div>
        <label className='cursor-pointer absolute top-2 right-2'>
          <select className='cursor-pointer bg-vlblue p-2 rounded-md'>
            <option>Last month</option>
            <option>Last 3 months</option>
            <option>Last 6 months</option>
            <option>Last year</option>
          </select>
        </label>
    </div>
  )
}

export default Linechart