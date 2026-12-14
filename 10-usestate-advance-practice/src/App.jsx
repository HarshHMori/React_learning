import React, { useState } from 'react'

const App = () => {

  const [ans, setAns] = useState({user:'Harsh', age:20})

  const changeNum = () => {
  //   const newAns = [...ans]
  //  setNum(newAns.push(99))
    // setAns(prev => [...prev, 99])

    // const newAns = {...ans}
    // newAns.age = 50
    // setAns(newAns)

    setAns(prev => ({...prev, age:99}))

  }

  return (
    <div>
      <h1>{ans.user} {ans.age}</h1>
      <button onClick={changeNum}>Click</button>
    </div>
  )
}

export default App