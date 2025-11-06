import React, { useState } from 'react'
import Toduitem from './Tuduitem'
const Todu = () => {

  const [text, setText] = useState("");
  const [data, setData] = useState([]);

  const finish = (e) => {
    e.preventDefault();
    if (!text.trim()) return; 

    setData((prev) => [...prev, { id: Date.now(), text }]);
    setText("");
  };

  

  return (
    <div className='w-[50%] m-auto py-20'>

      <form onSubmit={finish} className='flex items-center gap-2'>
        <input placeholder='Search node...'
          value={text}
          onChange={(e) => setText(e.target.value)}
          type="text"
          className='bg-gray-50 border border-[#6C63FF] hover:border-2 hover:border-purple-600  text-sm rounded-lg 
          block w-full p-2.5'
        />
        <button className='text-white bg-[#6C63FF] px-5 py-2.5 hover:bg-indigo-800 cursor-pointer rounded-lg'>
          ALL
        </button>
        <button className='w-[38px] p-2 bg-[#6C63FF] rounded-md cursor-pointer hover:bg-indigo-800'><i class="fa-regular fa-moon text-white"></i></button>
      </form>


      {data.map((value) => (
        <Toduitem key={value.id} value={value} />
      ))}

    </div>
  )
}

export default Todu

