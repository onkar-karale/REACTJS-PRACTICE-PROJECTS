/* eslint-disable react/prop-types */

import { useState } from "react"

const Tour = ({ tour, removeTour }) => {

  const { id, name, image, price, info } = tour

  const [readMore, setReadMore] = useState(false)

  const infoTruncate = info.substring(0, 200)

  return (
    <>
      <div className="block w-[90vw] h-auto m-auto p-5 md:w-[45vw] xl:w-[25vw] shadow-inner shadow-blue-200">
        <div className="flex flex-wrap items-center gap-6">
          <img src={image} alt="" className="w-full object-cover h-[25vh] md:h-[20vh] xl:h-[30vh] cursor-pointer hover:scale-105 transition-transform duration-500 ease-in-out" />
          <div className="flex flex-col gap-2">
            <div className="flex items-center justify-between text-sm">
              <h1>{name}</h1>
              <p>Rs.{price}</p>
            </div>
            <p className="text-gray-400 text-sm">{readMore ? info : infoTruncate}...</p>
            <span onClick={() => setReadMore(!readMore)} className="text-sm text-blue-400 cursor-pointer">
              {readMore ? "Read Less" : "Read More"}
            </span>
            <button onClick={() => removeTour(id)} className="block m-auto w-full mt-4 py-2 font-semibold text-blue-400 border border-blue-400 hover:bg-blue-400 hover:text-white hover:transition-transform duration-500 ease-in-out">Not Interested</button>
          </div>
        </div>
      </div>
    </>
  )
}

export default Tour
