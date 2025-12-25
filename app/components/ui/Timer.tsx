import React from 'react'

function Timer() {
     return (
          <div className='bg-blue2 flex-wrap text-center py-2 flex gap-[18px] items-center justify-center'>
               <h6 className='text-xs font-medium leading-3 text-white'>Limited Time Offer: 70% Off</h6>
               <h6 className='text-xs font-medium leading-3 text-white'><span className='mr-1 inline-block'>0</span> days</h6>
               <h6 className='text-xs font-medium leading-3 text-white'><span className='mr-1 inline-block'>0</span>hours</h6>
               <h6 className='text-xs font-medium leading-3 text-white'><span className='mr-1 inline-block'>0</span>minutes</h6>
               <h6 className='text-xs font-medium leading-3 text-white'><span className='mr-1 inline-block'>0</span>seconds</h6>
          </div>
     )
}

export default Timer
