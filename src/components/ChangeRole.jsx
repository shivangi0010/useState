import React , {useState} from 'react'

const ChangeRole = () => {
      const [role, setRole] = useState("Trainee")
    return (
      <div className='p-15 bg-gray-100 shadow-md flex flex-col gap-3 border border-gray-300 rounded-md'>
          <h1 className='text-3xl font-bold'>User Card</h1>
          <p>Name: Shivangi Gupta</p>
          <p>Role: {role}</p>
          <div>
              <button onClick={() =>{
                  setRole("Intern")
              }} className='bg-yellow-400 text-white text-2xl px-4 py-2 rounded-md'>Promote to Intern</button>
          </div>
      </div>
    )
}

export default ChangeRole