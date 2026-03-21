import React from 'react'
import {ArrowRight} from 'lucide-react'

const RightCardContent = (props) => {
  return (
        <div className='absolute p-10 flex flex-col justify-between top-0 left-0 h-full w-full'>
            <h2 className='bg-white h-10 w-10 rounded-full flex justify-center items-center text-xl font-semi-bold'>{props.id+1}</h2>
            <div>
                <p className='mb-10 text-white leading-relaxed'>Lorem ipsum dolor sit amet consectetur adipisicing elit. Aliquid, possimus fugiat. </p>
                <div className='flex justify-between'>
                    <button className='bg-blue-600 text-white px-7 py-3 text-medium font-medium rounded-full '>{props.tag }</button>

                    <button className='bg-blue-600 text-white px-3 py-2 text-medium font-medium rounded-full'><ArrowRight /></button>
                </div>
            </div>
        </div>  )
}

export default RightCardContent