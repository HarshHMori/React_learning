import React from 'react'

const RightCardContent = (props) => {
  return (
    <div className="absolute top-0 left-0 h-full w-full p-8 flex flex-col justify-between">
        <h2 className='text-xl font-semibold bg-white rounded-full h-12 w-12 flex justify-center items-center '>{props.id + 1}</h2>
        <div>
            <p className='text-shadow-2xs text-xl leading-relaxed text-white mb-14'>Lorem ipsum, dolor sit amet consectetur adipisicing elit. Itaque, maxime ipsam praesentium natus facere autem?</p>
            <div className='flex justify-between'>
                <button style={{backgroundColor:props.color}} className=' text-white font-mid px-8 py-2 rounded-full'>{props.tag}</button>
                <button style={{backgroundColor:props.color}} className=' text-white font-mid px-4 py-2 rounded-full'><i className="ri-arrow-right-line"></i></button>
            </div>
        </div>
    </div>
  )
}

export default RightCardContent