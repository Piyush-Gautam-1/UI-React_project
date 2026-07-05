import React from 'react'
import CenterContent from './CenterContent'
import Centercard from './Centercard'

const center = (props) => {
  return (
    <div className=' h-6/7 flex'>
        <CenterContent />
        <Centercard user={props.user}/>
      
    </div>
  )
}

export default center
