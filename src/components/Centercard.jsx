import React from 'react'
import Card from './Card'

const Centercard = (props) => {
    console.log(props)
  return (
    <div className='h-full w-260 flex flex-nowrap overflow-x-auto ' id='aab'>
      {props.user.map(function(elem,idx){
        return <Card img = {elem.img} tag ={elem.tag} intro ={elem.intro} key = {idx} id = {idx}/>
      })}
      
    </div>
  )
}

export default Centercard
