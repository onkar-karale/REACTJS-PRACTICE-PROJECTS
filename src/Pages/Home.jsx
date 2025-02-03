import BirthdayRemainder from "../Components/BirthdayRemainder/BirthdayRemainder"
import Tours from "../Components/Tours/Tours"


const Home = () => {
  return (
    <div className="my-28 flex flex-col items-center gap-28">
      <BirthdayRemainder />
      ---------------------------------------------------------------------------------------------------------------------------------
      <Tours />
    </div>
  )
}

export default Home
