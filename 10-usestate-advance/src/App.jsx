import React, { useState } from 'react'

const App = () => {

  // const [num, setNum] = useState({user: 'Harsh', age: 20})

  // const btnClicked = () =>{
  //   // in log after even the value change the value changed displayed in the ui but the console is remains same as before value becuase of Asynchronous process.
  //   setNum(20)
  //   console.log(num); // for the first time it gives the 10 after click then it gives the before changed value.
  //   // because it takes ui render time but console runs instantly so the value is printed without change and int eh ui it is changed.
  // }

  // const btnClicked = () => {
  //   const newNum = {...num};
  //   newNum.user = 'Aman'
  //   setNum(newNum)
  //   console.log(newNum);

  // }

  //  const btnClicked = () => {
  //   // const newNum = [...num];
  //   // newNum.push(99)
  //   // setNum(newNum);

  //   setNum(prev=>({...prev, age:50}))
    
  // }

  const [num, setNum] = useState(20)

  const btnClicked = () => {
    setNum(prev=>(prev + 1))
    setNum(prev=>(prev + 1))
    setNum(prev=>(prev + 1))
    
  }


  return (
    <div>
      <h1>{num}</h1>
      <button onClick={btnClicked}>click</button>
    </div>
  )
}

export default App