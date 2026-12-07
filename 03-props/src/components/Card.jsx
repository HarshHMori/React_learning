import React from 'react'
import WP from "C:/Users/Admin/Desktop/Harsh/Walpaper/WP.png"

const Card = (props) => {

  return (
    <div className="card">
        <img src={props.img} alt="desc" />
        <h1>{props.user} {props.age}</h1>
        <p>Lorem ipsum dolor sit amet consectetur adipisicing elit.</p>
        <button>View Profile</button>
    </div>
  )
}

export default Card