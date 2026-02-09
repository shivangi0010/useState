import React ,{useState} from 'react'

const ChangeName = () => {
      const [name, setName] = useState("Shivangi")
    return (
      <div className='p-15 bg-gray-100 shadow-md flex flex-col gap-3 border border-gray-300 rounded-md'>
          <h1 className='text-3xl font-bold'>Name Card</h1>
          <h1 className='text-3xl '>{name}</h1>
          <div>
              <button onClick={() =>{
                  setName("React Master 🚀")
              }} className='bg-green-400 text-white  text-2xl px-4 py-2 rounded-md'>Change Name</button>
          </div>
        
      </div>
    )
}

export default ChangeName