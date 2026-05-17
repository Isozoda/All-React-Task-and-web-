import React from 'react'
import imgggg from "../assets/Rectangle 5 (5).png"

const Cards4 = () => {
  return (
    <div className=''>
      <img className='mb-5 w-full' src={imgggg} alt="" />
      <h3 className='text-[#0D233B] text-xl font-bold mb-5'>Иванов Иван Иванович</h3>
        <p className='text-[#0D233B] text-[18px] mb-5'>Врач-уролог</p>
        <button className='text-white text-[16px] rounded-2xl bg-[#3BB96D] px-11 py-3'>Запись на прием</button>
    </div>
  )
}

export default Cards4
