import React from 'react';
import { Link } from 'react-router-dom';

const PropertyCard = ({ property }) => {
    return (
        <div className="bg-white dark:bg-gray-800 rounded-lg overflow-hidden shadow-md hover:shadow-xl transition-all duration-300 hover:-translate-y-1 cursor-pointer">
            <div className="relative h-48">
                <img src={property.image} alt={property.title} className="w-full h-full object-cover transition-transform duration-300 hover:scale-105" />
                <span className="absolute bottom-2 right-2 bg-blue-600 text-white px-3 py-1 rounded font-bold">
                    ${property.price.toLocaleString()}
                </span>
            </div>
            <div className="p-6">
                <div className="inline-block bg-blue-100 dark:bg-blue-900 text-blue-600 dark:text-blue-400 px-3 py-1 rounded-full text-xs font-semibold capitalize mb-3">
                    {property.type}
                </div>
                <h3 className="text-xl font-semibold mb-2 text-gray-800 dark:text-white">{property.title}</h3>
                <p className="text-gray-600 dark:text-gray-400 mb-4 text-sm">{property.location}</p>
                <div className="flex justify-between text-gray-600 dark:text-gray-400 text-sm mb-4 pt-4 border-t border-gray-200 dark:border-gray-700">
                    <span className="flex items-center gap-1">
                        <i className="fas fa-bed"></i> {property.beds} Beds
                    </span>
                    <span className="flex items-center gap-1">
                        <i className="fas fa-bath"></i> {property.baths} Baths
                    </span>
                    <span className="flex items-center gap-1">
                        <i className="fas fa-ruler-combined"></i> {property.area}
                    </span>
                </div>
                <Link to={`/property/${property.id}`} className="w-full py-2 px-4 bg-transparent border-2 border-blue-600 text-blue-600 dark:border-blue-400 dark:text-blue-400 rounded hover:bg-blue-600 hover:text-white dark:hover:bg-blue-400 dark:hover:text-white transition-all duration-200 flex items-center justify-center gap-2 font-medium hover:-translate-y-0.5 hover:shadow-lg">
                    <i className="fas fa-eye"></i> View Details
                </Link>
            </div>
        </div>
    );
};

export default PropertyCard;
