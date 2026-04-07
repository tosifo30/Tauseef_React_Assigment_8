import React from 'react'

const PricingSection = ({children}) => {
  return (
    <div className='flex flex-col gap-8 h-[60vh]'>
        <div className='w-full flex justify-center items-center '>
            <h1 className='text-3xl font-semibold m-3'>All Price Card</h1>
        </div>
        <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4'>
        {children}
        </div>
        
    </div>
  )
}

export default PricingSection