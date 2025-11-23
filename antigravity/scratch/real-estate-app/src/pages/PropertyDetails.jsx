import React from 'react';
import { useParams, Link } from 'react-router-dom';
import properties from '../data/properties.json';

const PropertyDetails = () => {
  const { id } = useParams();
  const property = properties.find(p => p.id === parseInt(id));

  if (!property) {
    return (
      <main className="max-w-7xl mx-auto px-5 py-16">
        <div className="text-center py-16">
          <i className="fas fa-exclamation-triangle text-6xl text-yellow-500 mb-4"></i>
          <h2 className="text-3xl font-bold mb-8 text-gray-800 dark:text-white">Property not found</h2>
          <Link to="/properties" className="inline-flex items-center gap-2 bg-gray-100 dark:bg-gray-700 hover:bg-gray-200 dark:hover:bg-gray-600 text-gray-800 dark:text-white px-6 py-3 rounded-lg transition-colors">
            <i className="fas fa-arrow-left"></i> Back to Properties
          </Link>
        </div>
      </main>
    );
  }

  return (
    <main className="max-w-7xl mx-auto px-5 py-16">
      <Link to="/properties" className="inline-flex items-center gap-2 bg-gray-100 dark:bg-gray-700 hover:bg-gray-200 dark:hover:bg-gray-600 text-gray-800 dark:text-white px-6 py-3 rounded-lg mb-8 transition-colors hover:-translate-x-1">
        <i className="fas fa-arrow-left"></i> Back to Properties
      </Link>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mt-8">
        <div className="relative rounded-xl overflow-hidden shadow-xl">
          <img src={property.image} alt={property.title} className="w-full h-[500px] object-cover" />
          <div className="absolute top-5 left-5 bg-blue-600 text-white px-4 py-2 rounded-full font-semibold capitalize">
            {property.type}
          </div>
        </div>
        <div className="p-8">
          <h1 className="text-4xl font-bold mb-4 text-gray-800 dark:text-white flex items-center gap-2">
            <i className="fas fa-home"></i> {property.title}
          </h1>
          <p className="text-xl text-gray-600 dark:text-gray-400 mb-4 flex items-center gap-2">
            <i className="fas fa-map-marker-alt"></i> {property.location}
          </p>
          <p className="text-3xl font-bold text-blue-600 dark:text-blue-400 mb-8 flex items-center gap-2">
            <i className="fas fa-dollar-sign"></i> ${property.price.toLocaleString()}
          </p>
          <div className="flex flex-col md:flex-row gap-8 mb-8 p-6 bg-gray-50 dark:bg-gray-800 rounded-lg">
            <div className="flex flex-col items-center gap-2">
              <i className="fas fa-bed text-2xl text-blue-600 dark:text-blue-400"></i>
              <span className="font-semibold text-gray-800 dark:text-white">{property.beds} Beds</span>
            </div>
            <div className="flex flex-col items-center gap-2">
              <i className="fas fa-bath text-2xl text-blue-600 dark:text-blue-400"></i>
              <span className="font-semibold text-gray-800 dark:text-white">{property.baths} Baths</span>
            </div>
            <div className="flex flex-col items-center gap-2">
              <i className="fas fa-ruler-combined text-2xl text-blue-600 dark:text-blue-400"></i>
              <span className="font-semibold text-gray-800 dark:text-white">{property.area}</span>
            </div>
          </div>
          <button className="w-full bg-blue-600 hover:bg-blue-700 text-white px-6 py-4 rounded-lg font-semibold transition-all flex items-center justify-center gap-2 hover:-translate-y-0.5 hover:shadow-lg">
            <i className="fas fa-envelope"></i> Contact About This Property
          </button>
        </div>
      </div>
    </main>
  );
};

export default PropertyDetails;
