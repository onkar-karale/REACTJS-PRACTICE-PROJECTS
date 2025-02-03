/* eslint-disable react/prop-types */

const List = ({ people }) => {

  return (
    <>
      {
        people && (people.length > 0)
          ? people.map((person) => {
            const { id, name, age, image } = person
            return (
              <div key={id} className="flex items-center gap-6" >
                <img src={image} alt={name} className="w-12 h-12 rounded-full object-cover" />
                <div className="flex flex-col items-start text-sm">
                  <p>{name}</p>
                  <p className="text-black/50">{age} years old</p>
                </div>
              </div>
            )
          })
          : <span className="font-semibold text-red-500 text-lg">Data Not Found</span>
      }
    </>
  )
}

export default List
