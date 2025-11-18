import React from 'react'

const Button = ({ txt, className, type, onClick }) => {
  return (
    <button
      type={type}
      onClick={onClick}
      className={className ? className : "h-auto w-auto rounded-2xl text-white bg-red-500 py-3 px-6 text-base font-normal leading-[125%] cursor-pointer "}
    >
      {txt}
    </button>
  )
}

export default Button
