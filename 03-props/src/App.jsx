import React from 'react'
import Card from './components/Card'
import WP from "C:/Users/Admin/Desktop/Harsh/Walpaper/WP.png"

const App = () => {
  return (
    <div className='parent'>

      <Card user="Harsh" age={18} img={WP} />
      <Card user="ABC" age={26} img="https://i.pinimg.com/736x/67/80/f0/6780f04aa75250dcb4baf77ef4fcf17e.jpg" />
      <Card user="XYZ" age={22} img="https://i.pinimg.com/736x/4b/c1/fe/4bc1fe4ddc4ab84db9e859a8aa56c8ba.jpg" />

    </div>
  )
}

export default App