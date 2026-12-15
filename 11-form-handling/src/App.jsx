import React from 'react'

const App = () => {

  const submitHandler = (e) => {
    // prevent from default form reload on submit
    e.preventDefault()
    console.log("Form Submitted");
    
  }

  return (
    <div>
      <form onSubmit={(e) => {
        submitHandler(e)
      }}>
        <input type="text" placeholder='Enter your name' />
       
        <button>Submit</button>
      </form>
    </div>
  )
}

export default App