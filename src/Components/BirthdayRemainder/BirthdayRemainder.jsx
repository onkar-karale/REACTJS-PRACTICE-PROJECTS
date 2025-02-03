import { useState } from "react"
import { Data } from "../../Data"
import List from "./List"

const BirthdayRemainder = () => {

  const [people, setPeople] = useState(Data)

  const handleClick = () => {
    setPeople(people.length === 0 ? Data : []);
  }

  return (
    <div className="flex flex-col items-center gap-10 my-28">
      <h1 className="text-2xl font-semibold">Birthday Remainder</h1>
      <div className="bg-white text-black p-8 block w-[90vw] lg:w-[30vw] h-auto m-auto">
        <div className={`flex flex-col items-center gap-10 transition-all duration-500 ease-in-out ${people.length > 0 ? "scale-105" : "scale-95"}`}>
          <p>{people.length} birthdays today</p>
          <div className={`flex flex-col gap-10 overflow-hidden transition-all duration-500 ease-in-out ${people.length > 0 ? "max-h-[500px] opacity-100" : "max-h-[100px] opacity-100"
            }`}>
            <List people={people} />
          </div>
          <button onClick={handleClick} className="bg-cyan-800 text-white w-full py-2 rounded-lg hover:bg-[#021F2F] transition-all duration-300">
            {people.length > 0 ? "Clear All Data" : "Show All Data"}
          </button>
        </div>
      </div>
    </div>
  )
}

export default BirthdayRemainder
