import React, { useState } from 'react'
import { fetchForm } from '../../axios/fetch'

const Three = () => {

    const [name, setName] = useState('')
    const [add, setAdd] = useState('')
    const [mess, setMess] = useState('')

    const handleSubmit = async (e) => {
        
        e.preventDefault()
        
        let newData = {
           name,
           add,
           mess
        }
        

        fetchForm(newData)
    }    

    
    
  return (
    <div>
        <form onSubmit={handleSubmit} className='p-5'>
            <select name="" id=""  className='border border-gray-300 px-2 py-2 rounded-sm w-96 outline-none'>
                <option value="funny">Funny</option>
                 <option value="sad">Sad</option>
                <option value="exsite">Exsite</option>
            </select>

            <div className='flex flex-col my-3' >
                <label htmlFor="">Name</label>
                <input value={name} onChange={(e) => setName(e.target.value)} type="text" placeholder='Name' className= ' mt-1 border border-gray-300 px-2 py-2 rounded-sm outline-none'/>
            </div>
            <div className='flex flex-col'>
                <label htmlFor="">Adress</label>
                <input value={add} onChange={(e) => setAdd(e.target.value)} type="text"  placeholder='Address' className= ' mt-1 border border-gray-300 px-2 py-2 rounded-sm outline-none'/>
            </div>
            <div className='flex flex-col mt-3'>
                <label htmlFor="">Message</label>
                <input value={mess} onChange={(e) => setMess(e.target.value)} type="text" placeholder='Message'  className= ' mt-1 border border-gray-300 px-2 py-2 rounded-sm w-96 h-28 outline-none'/>
            </div>
          <button className='text-white bg-green-500 px-31 mt-3 py-2 rounded-md' type='submit' onSubmit={handleSubmit}>Submit ur message</button>
        </form> 
    </div>
  )
}

export default Three