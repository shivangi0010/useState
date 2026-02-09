import React ,{useState} from 'react'

const Count = () => {
    const [count, setCount] = useState(0)
  return (
    <div className='p-15 bg-gray-100 shadow-md flex flex-col gap-3 border border-gray-300 rounded-md'>
        <h1 className='text-3xl font-bold'>Counter Card</h1>
        <h1 className='text-3xl font-semibold'>{count}</h1>
        <div className='flex gap-4'>
            <button onClick={() =>{
                setCount(count+1)
            }} className='bg-green-400 text-black font bold text-3xl px-4 py-2 rounded-md'>+</button>
            <button onClick={() =>{
                setCount(count-1)
            }} className='bg-red-400 text-black font bold text-3xl px-4 py-2 rounded-md'>-</button>
            <button onClick={() => {
                setCount(0)
            }} className='bg-gray-400 text-white font bold text-3xl px-4 py-2 rounded-md'>Reset</button>
        </div>
    </div>
  )
}

export default Count