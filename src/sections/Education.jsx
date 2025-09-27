import React from 'react'
import { Timeline } from '../components/Timeline'
import { experiences } from '../constants'  

const Education = () => {
  return (
    <section id="education">
    <div className='w-full'>
        <Timeline data={experiences}/>
    </div>
    </section>
  )
}

export default Education