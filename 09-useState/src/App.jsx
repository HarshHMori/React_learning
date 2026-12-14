// import React, { useState } from 'react'

// const App = () => {

//   const [num, setNum] = useState(10);
//   const [username, setUsername] = useState('Harsh');
//   const [users, setUsers] = useState([10, 20, 30]);

//   function changeNum(){
//     setNum(30)
//     setUsername('Jarsh')
//     setUsers([40, 50, 60])
//   }

//   return (
//     <div>
//       <h1>Value of Num is {num} <br /> {users} <br /> user name is {username}</h1>
//       <button onClick={changeNum}>Click</button>
//     </div>
//   )
// }

// export default App


import React, { useState } from 'react'

const App = () => {

  const [num, setNum] = useState(0)

  function increaseNum(){
    setNum(num + 1)
  }

  function decreaseNum(){
    setNum(num - 1)
  }

  function jump5Num(){
    setNum(num + 5);
  }

  return (
    <div className='parent'>
      <h1>{num}</h1>
      <div className='btns'>
        <button onClick={increaseNum}>increase</button>
        <button onClick={decreaseNum}>decrease</button>
        <button onClick={jump5Num}>increase by 5</button>
      </div>
    </div>
  )
}

export default App