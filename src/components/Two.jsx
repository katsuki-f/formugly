import React from 'react'
import { FaGithub } from "react-icons/fa";
import { FaFacebook } from "react-icons/fa"
import { SiAircall } from "react-icons/si";
const Two = () => {
  return (
    <div>
        <div >
          <span className='text-5xl font-semibold'>You need more help</span>
          <p className='text-gray-400 text-md w-100 mt-2'>Lorem it amet consectetur adipisicing elit. Fugiat impedit iusto autem rem dignissimos eum nesciunt pr</p>
          <p className='text-gray-400 text-lg w-52 mt-40'>Lorem ipsum desciunt pr</p>
          <div className='flex gap-4 text-2xl mt-2'>
            <FaGithub />
            <FaFacebook />
            <SiAircall />
          </div>
        </div>
    </div>
  )
}

export default Two