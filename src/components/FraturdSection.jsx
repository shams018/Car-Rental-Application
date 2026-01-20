import React from 'react';
import Title from './Title';
import { assets, dummyCarData } from '../assets/assets';
import { useNavigate } from 'react-router-dom';

// Updated CarCard to only accept primitive props
const CarCard = ({ brand, model, pricePerDay, image, year }) => {
  return (
    <div className="bg-white rounded-lg p-4 shadow-md hover:shadow-xl transition">
      <img
        src={image}
        alt={`${brand} ${model}`}
        className="w-full h-40 object-cover rounded-md"
      />
      <h3 className="font-bold mt-2 text-lg">{brand} {model}</h3>
      <p className="text-gray-500 text-sm">Year: {year}</p>
      <p className="text-blue-600 font-semibold">${pricePerDay}/day</p>
    </div>
  );
};

function FraturdSection() {
  const navigate = useNavigate();

  return (
    <div className="flex flex-col items-center py-24 px-6 md:px-16 lg:px-24 xl:px-32">
      
      <Title
        title="Featured Section"
        subtitle="Explore our selection of premium vehicles available for your next adventure"
      />

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 mt-16">
        {dummyCarData.slice(0, 6).map((car) => (
          <CarCard
            key={car._id} // ✅ Unique key
            brand={car.brand}
            model={car.model}
            pricePerDay={car.pricePerDay}
            image={car.image}
            year={car.year}
          />
        ))}
      </div>

      <button
        onClick={() => {
          navigate('/cars');
          scrollTo(0, 0);
        }}
        className="flex items-center justify-center gap-2 px-6 py-2 border border-borderColor hover:bg-gray-50 rounded-md mt-16 cursor-pointer"
      >
        Explore all cars <img src={assets.arrow_icon} alt="arrow" />
      </button>

    </div>
  );
}

export default FraturdSection;
