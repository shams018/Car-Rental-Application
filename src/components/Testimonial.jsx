import React from 'react'

const Testimonial = () => {
  return (
    
    <div className="w-full flex flex-col justify-center items-center pt-10">

      {/* ---------- Heading Section ---------- */}
      <h1 className="text-3xl md:text-4xl font-bold text-gray-800 text-center">
        What Our Customers Say
      </h1>

      <p className="text-gray-500 text-center max-w-xl mt-2 mb-10 px-3">
        Discover why discerning travelers choose StayVenture for their luxury
        accommodations around the world.
      </p>

     <div className="w-full flex justify-center pt-8">
  <div className="flex md:flex-row flex-col gap-5 justify-center items-center">

    {/* Card 1 */}
<div className="w-80 flex flex-col items-center border border-gray-200 p-10 rounded-2xl 
    shadow-[0_10px_40px_rgba(0,0,0,0.08)]
    hover:shadow-[0_14px_50px_rgba(0,0,0,0.12)]
    hover:-translate-y-1 hover:scale-[1.01]
    transition-all duration-300 bg-white cursor-pointer">
      <img
        className="h-20 w-20 rounded-full"
        src="https://images.unsplash.com/photo-1633332755192-727a05c4013d?q=80&w=200"
        alt="userImage1"
      />
      <h2 className="text-lg text-gray-900 font-medium mt-2">Donald Jackman</h2>
      <p className="text-sm text-gray-500">Graphic Designer</p>

      {/* Stars */}
      <div className="flex items-center justify-center mt-3 gap-1">
        {[...Array(5)].map((_, i) => (
          <svg key={i} width="16" height="15" viewBox="0 0 16 15" fill="none"
            xmlns="http://www.w3.org/2000/svg">
            <path
              d="M7.524.464a.5.5 0 0 1 .952 0l1.432 4.41a.5.5 0 0 0 .476.345h4.637a.5.5 0 0 1 .294.904L11.563 8.85a.5.5 0 0 0-.181.559l1.433 4.41a.5.5 0 0 1-.77.559L8.294 11.65a.5.5 0 0 0-.588 0l-3.751 2.726a.5.5 0 0 1-.77-.56l1.433-4.41a.5.5 0 0 0-.181-.558L.685 6.123A.5.5 0 0 1 .98 5.22h4.637a.5.5 0 0 0 .476-.346z"
              fill="#2e70ffff"
            />
          </svg>
        ))}
      </div>

      <p className="text-center text-[15px] mt-3 text-gray-500">
        "I've used many booking platforms before, but none compare to the personalized experience and attention to detail that CarRental provides."
      </p>
    </div>

    {/* Card 2 */}
    <div className="w-80 flex flex-col items-center border border-gray-200 p-10 rounded-2xl 
    shadow-[0_10px_40px_rgba(0,0,0,0.08)]
    hover:shadow-[0_14px_50px_rgba(0,0,0,0.12)]
    hover:-translate-y-1 hover:scale-[1.01]
    transition-all duration-300 bg-white cursor-pointer">
      <img
        className="h-20 w-20 rounded-full"
        src="https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?q=80&w=200"
        alt="userImage2"
      />
      <h2 className="text-lg text-gray-900 font-medium mt-2">Richard Nelson</h2>
      <p className="text-sm text-gray-500">Content Creator</p>

      {/* Stars */}
      <div className="flex items-center justify-center mt-3 gap-1">
        {[...Array(5)].map((_, i) => (
          <svg key={i} width="16" height="15" viewBox="0 0 16 15" fill="none"
            xmlns="http://www.w3.org/2000/svg">
            <path
              d="M7.524.464a.5.5 0 0 1 .952 0l1.432 4.41a.5.5 0 0 0 .476.345h4.637a.5.5 0 0 1 .294.904L11.563 8.85a.5.5 0 0 0-.181.559l1.433 4.41a.5.5 0 0 1-.77.559L8.294 11.65a.5.5 0 0 0-.588 0l-3.751 2.726a.5.5 0 0 1-.77-.56l1.433-4.41a.5.5 0 0 0-.181-.558L.685 6.123A.5.5 0 0 1 .98 5.22h4.637a.5.5 0 0 0 .476-.346z"
              fill="#2e70ffff"
            />
          </svg>
        ))}
      </div>

      <p className="text-center text-[15px] mt-3 text-gray-500">
       "I've used many booking platforms before, but none compare to the personalized experience and attention to detail that CarRental provides."
      </p>
    </div>

    {/* Card 3 */}
   <div className="w-80 flex flex-col items-center border border-gray-200 p-10 rounded-2xl 
    shadow-[0_10px_40px_rgba(0,0,0,0.08)]
    hover:shadow-[0_14px_50px_rgba(0,0,0,0.12)]
    hover:-translate-y-1 hover:scale-[1.01]
    transition-all duration-300 bg-white cursor-pointer">
      <img
        className="h-20 w-20 rounded-full"
        src="https://images.unsplash.com/photo-1438761681033-6461ffad8d80?q=80&w=200&h=200&auto=format&fit=crop"
        alt="userImage3"
      />
      <h2 className="text-lg text-gray-900 font-medium mt-2">James Washington</h2>
      <p className="text-sm text-gray-500">Co-founder</p>

      {/* Stars */}
      <div className="flex items-center justify-center mt-3 gap-1">
        {[...Array(5)].map((_, i) => (
          <svg key={i} width="16" height="15" viewBox="0 0 16 15" fill="none"
            xmlns="http://www.w3.org/2000/svg">
            <path
              d="M7.524.464a.5.5 0 0 1 .952 0l1.432 4.41a.5.5 0 0 0 .476.345h4.637a.5.5 0 0 1 .294.904L11.563 8.85a.5.5 0 0 0-.181.559l1.433 4.41a.5.5 0 0 1-.77.559L8.294 11.65a.5.5 0 0 0-.588 0l-3.751 2.726a.5.5 0 0 1-.77-.56l1.433-4.41a.5.5 0 0 0-.181-.558L.685 6.123A.5.5 0 0 1 .98 5.22h4.637a.5.5 0 0 0 .476-.346z"
              fill="#2e70ffff"
            />
          </svg>
        ))}
      </div>

      <p className="text-center text-[15px] mt-3 text-gray-500">
       "I've used many booking platforms before, but none compare to the personalized experience and attention to detail that CarRental provides."
      </p>
    </div>

  </div>
</div>
</div>
  )
}

export default Testimonial