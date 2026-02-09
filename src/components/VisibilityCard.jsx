import React , {useState} from 'react'

const VisibilityCard = () => {
    const [show, setShow] = useState(true)
  return (
    <div className='p-15 bg-gray-100 shadow-md flex flex-col gap-5 border border-gray-300 rounded-md'>
        <h1 className='text-3xl font-bold'>Visibility Card</h1>
        
            <button onClick={() =>{
                setShow(!show)
            }} className='bg-red-400 text-white w-[300px] text-2xl px-4 py-2 rounded-md'>
                {show? "Hide Message": "Show Message"}
            </button>
            {show && <div className='px-4 py-2 bg-blue-200 text-blue-600 border border-blue-400 rounded-md'>🚀This message is controlled by useState boolean value.</div>}
        </div>
    
  )
}

export default VisibilityCard