import React from 'react'

const PricingCard = ({name,price,features,populer}) => {
  return (
    <div className={`${populer==true?"bg-sky-200" : "bg-white"} rounded-2xl shadow-md p-6 transition-all duration-300 hover:shadow-xl hover:-translate-y-2 `}>
  
  {/* Title */}
  <p className="text-xl font-semibold text-gray-800 mb-2">
    {name}
  </p>

  {/* Price */}
  <p className="text-lg font-bold text-primary mb-4">
    ${price}
  </p>

  {/* Features */}
  <ul className="space-y-2">
    {features.map((item) => (
      <li
        className="text-gray-600 flex items-center gap-2 hover:text-primary transition-colors duration-200"
      >
        ✔{item}
      </li>
    ))}
  </ul>
  <button className='text-white font-semibold rounded px-2 py-1.5 mt-2 bg-sky-700 hover:bg-sky-800 hover:shadow-2xl  cursor-pointer '>
    Get Started
  </button>

</div>

  )
}

export default PricingCard