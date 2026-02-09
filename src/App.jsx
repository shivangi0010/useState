import React from 'react'
import Count from './components/Count'
import ChangeName from './components/ChangeName'
import ChangeRole from './components/ChangeRole'
import VisibilityCard from './components/VisibilityCard'

const App = () => {

  // const [usersData , setUsersData] = useState( [
  //   { name: "Aarav Sharma", email: "aarav.sharma@example.com",id: 1 },
  //   { name: "Ishita Verma", email: "ishita.verma@example.com",id: 2 },
  //   { name: "Rohan Mehta", email: "rohan.mehta@example.com",id: 3 },
  //   { name: "Sneha Kapoor", email: "sneha.kapoor@example.com" ,id: 4},
    
  // ])

 
  return (
    <div className='min-h-screen grid grid-cols-2 gap-6 p-8'>
      {/* {usersData.map((item) => {
        return <div key={item.id}>
          <h2>Name: {item.name}</h2>
          <h2>Email: {item.email}</h2>
          <button onClick={()=> {
            console.log(item.id)
            const updatedUsers = usersData.filter((val) => val.id !== item.id)
            setUsersData(updatedUsers)
          }}>Delete</button>
        </div>
      })} */}
      <Count/>
      <ChangeName/>
      <ChangeRole/>
      <VisibilityCard/>
    </div>
  )
}

export default App

