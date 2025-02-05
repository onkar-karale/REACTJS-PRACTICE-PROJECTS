import { useEffect, useState } from "react";
import Tour from "./Tour";

const url = "https://course-api.com/react-tours-project";

const Tours = () => {
  const [tours, setTours] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchTours = async () => {
    setLoading(true); // Ensure loading starts before fetching
    try {
      const response = await fetch(url);
      if (!response.ok) {
        throw new Error(`HTTP error! Status: ${response.status}`);
      }
      const data = await response.json();
      console.log(data);
      setTours(data);
    } catch (err) {
      console.error("Fetching error:", err.message);
    } finally {
      setLoading(false); // Ensure loading stops after fetch
    }
  };

  useEffect(() => {
    fetchTours();
  }, []);

  const removeTour = (id) => {
    setTours((prevTours) => prevTours.filter((tour) => tour.id !== id));
  };

  if (loading) {
    return (
      <main>
        <h1 className="font-semibold text-xl">Loading Data....</h1>
      </main>
    );
  }

  if (tours.length === 0) {
    return (
      <main>
        <div className="flex flex-col gap-10 items-center">
          <h1 className="text-xl">No Tours Left</h1>
          <button onClick={fetchTours} className="px-10 py-2 bg-blue-400 text-white rounded-lg">
            Refresh
          </button>
        </div>
      </main>
    );
  }

  return (
    <div className="flex flex-col items-center gap-10">
      <h1 className="text-2xl font-semibold underline underline-offset-8 text-blue-300">
        Tours Website
      </h1>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 xl:grid-cols-3 gap-10">
        {tours.map((tour) => (
          <Tour key={tour.id} tour={tour} removeTour={removeTour} />
        ))}
      </div>
    </div>
  );
};

export default Tours;
