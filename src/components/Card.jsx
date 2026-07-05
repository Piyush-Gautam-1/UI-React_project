import React from 'react'

const card = (props) => {
  return (
    <div className='bg-blue-600 h-140 w-80 rounded-3xl m-6 overflow-hidden relative shrink-0'>
        <img src={props.img} className=' w-full h-full object-cover'></img>
        
     <div className="absolute inset-0 flex flex-col justify-between p-8">
      <h2 className='bg-white rounded-3xl h-9 w-9 p-2 flex justify-center items-center'>{props.id + 1} </h2>
      <div >
        <p className='text-amber-50 mb-15 text-xl w-50'>{props.intro}</p>
        <button className='bg-blue-700 text-amber-50 px-8 py-2 rounded-3xl border-none'>{props.tag}</button>
      </div>
        

      </div>
        
      
    </div>
  )
}

export default card
