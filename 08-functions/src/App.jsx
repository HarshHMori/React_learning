import React from 'react'

const App = () => {

  // function btnClicked() {
  //   console.log('button clicked');
  // }

  // function mouseEnter() {
  //   console.log("Mouse entered");
  // }

  // return (
  //   <div>
  //     <h1>Hello, Harsh</h1>
  //     <button onClick={() => {
  //       console.log("button clicked");
  //     }} >Change User</button>
  //   </div>
  // )

  // function inputChanging(val){
  //   console.log(val);
  // }

  // return(
  //   <div>
  //     <input onChange={function(elem){
  //       inputChanging(elem.target.value)
  //     }} type="text" placeholder='Enter Name' />
  //   </div>
  // )

  // const pageScrolling = (speed) => {
  //   if(speed > 0){
  //     console.log("Upper");
  //   }else{
  //     console.log("Lower");
  //   }
  // }

  // return(
  //   <div onWheel={(elem)=>{
  //     // console.log();
      
  //     pageScrolling(elem.deltaY);
  //   }}>
  //     <div className="page1"></div>
  //     <div className="page2"></div>
  //     <div className="page3"></div>
  //   </div>
  // )


  function btnClicked() {
    console.log("Hello");
  }

  return (
    <div>
      <button onClick={btnClicked}>Click</button>
    </div>
  )
}

export default App