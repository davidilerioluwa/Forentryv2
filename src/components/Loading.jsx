import React from 'react'
import { motion } from 'framer-motion'

const Loading = () => {
  return (
    <div className='fixed flex justify-center items-center z-50 w-screen h-screen bg-black bg-opacity-20'
   
    >
        <motion.span className='w-20 h-4 bg-dblue rounded-md'
          animate={{
            scale: [1, 2, 2, 1, 1],
            rotate: [0, 90, 180, 270, 360],
          }}
          transition={{
            duration: 1,
            ease: "easeInOut",
            times: [0, 0.2, 0.5, 0.8, 1],
            repeat: Infinity,
            repeatDelay: 0
          }}
        ></motion.span>
    </div>
  )
}

export default Loading