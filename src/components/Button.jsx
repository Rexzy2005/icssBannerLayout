import React from 'react'

const Button = ({bg, text}) => {
  return (
    <button
      className={`${bg} py-2 rounded-full w-[80%] text-white font-bold text-[17px] sm:text-[20px]`}
    >
      {text}
    </button>
  );
}

export default Button