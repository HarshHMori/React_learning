import React from 'react'
import './Card.css'
import { MdVerified } from "react-icons/md";
import { FiUser, FiPlus } from "react-icons/fi";
import { LuCopyCheck } from "react-icons/lu";

const Card = (props) => {
  return (
    <div className="card-frame">
        <div className="card-inner">
            <img src={props.img} alt="" className="card-img" />
            
            <div className="card-blur-layer" />

            <div className="card-content">
                <div className="card-title-row">
                    <h2>{props.name}</h2>
                    <MdVerified size={22} color='#ffffff' />
                </div>

                <p className="card-bio">{props.desc}</p>

                <div className="card-footer">
                    <div className="card-stats">
                        <span><FiUser />{props.foll}</span>
                        <span><LuCopyCheck />{props.posts}</span>
                    </div>

                    <button className="follow-btn">
                        Follow <FiPlus />
                    </button>
                </div>
            </div>
        </div>
    </div>
  )
}

export default Card