import React, { useState } from 'react'

const Toduitem = ({ value }) => {
  const { text } = value;
  const [editing, setEditing] = useState(false); // Text yoki input ko‘rinishi
  const [inputValue, setInputValue] = useState(text); // Input ichidagi qiymat

  return (
    <div className='mt-3 bg-gray-50 border flex justify-between border-gray-300 text-gray-900 text-sm rounded-lg w-full p-2.5'>

      {/* Agar editing = false → text ko‘rinadi */}
      {/* Agar editing = true → input ko‘rinadi */}
      {
        editing ? (
          <input
            type="text"
            className="w-full outline-none bg-transparent"
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
          />
        ) : (
          <span>{text}</span>
        )
      }

      <div className='flex gap-2'>

        {/* Edit → inputni ochadi */}
        <button onClick={() => setEditing(true)}>
          <i className="fa-regular fa-pen-to-square text-gray-300 hover:text-indigo-500 cursor-pointer"></i>
        </button>

        {/* Delete → ham inputni ochadi */}
        <button onClick={() => setEditing(true)}>
          <i className="fa-solid fa-trash text-gray-300 hover:text-red-600 cursor-pointer"></i>
        </button>

      </div>
    </div>
  )
}

export default Toduitem;
