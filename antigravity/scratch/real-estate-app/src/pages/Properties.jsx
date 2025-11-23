import React, { useState } from 'react';
import { useLocation } from 'react-router-dom';
import PropertyCard from '../components/PropertyCard';
import properties from '../data/properties.json';

const Properties = () => {
  const location = useLocation();
  const [selectedType, setSelectedType] = useState(
    location.state?.selectedType || 'all'
  );
  const [selectedLocation, setSelectedLocation] = useState('all');

  // Get unique locations
  const locations = ['all', ...new Set(properties.map(p => p.location))];
  const types = ['all', 'apartment', 'villa', 'palace'];

  // Filter properties
  const filteredProperties = properties.filter(property => {
    const typeMatch = selectedType === 'all' || property.type === selectedType;
    const locationMatch = selectedLocation === 'all' || property.location === selectedLocation;
    return typeMatch && locationMatch;
  });

  return (
    <main className="max-w-7xl mx-auto px-5 py-16">
      <section>
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold mb-2 text-gray-800 dark:text-white flex items-center justify-center gap-2">
            <i className="fas fa-building"></i> All Properties
          </h2>
          <p className="text-gray-600 dark:text-gray-400 text-lg">Browse our complete collection of properties</p>
        </div>

        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-6 mb-8 flex flex-col md:flex-row gap-6 items-end">
          <div className="flex-1 w-full">
            <label className="block text-sm font-semibold mb-2 text-gray-700 dark:text-gray-300 flex items-center gap-2">
              <i className="fas fa-filter"></i> Property Type
            </label>
            <select 
              value={selectedType} 
              onChange={(e) => setSelectedType(e.target.value)}
              className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white cursor-pointer focus:outline-none focus:border-blue-600 dark:focus:border-blue-400 transition-colors"
            >
              {types.map(type => (
                <option key={type} value={type}>
                  {type === 'all' ? 'All Types' : type.charAt(0).toUpperCase() + type.slice(1)}
                </option>
              ))}
            </select>
          </div>

          <div className="flex-1 w-full">
            <label className="block text-sm font-semibold mb-2 text-gray-700 dark:text-gray-300 flex items-center gap-2">
              <i className="fas fa-map-marker-alt"></i> Location
            </label>
            <select 
              value={selectedLocation} 
              onChange={(e) => setSelectedLocation(e.target.value)}
              className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white cursor-pointer focus:outline-none focus:border-blue-600 dark:focus:border-blue-400 transition-colors"
            >
              {locations.map(location => (
                <option key={location} value={location}>
                  {location === 'all' ? 'All Locations' : location}
                </option>
              ))}
            </select>
          </div>

          <div className="bg-gray-100 dark:bg-gray-700 px-4 py-3 rounded-lg flex items-center gap-2 text-sm text-gray-600 dark:text-gray-400 font-medium">
            <i className="fas fa-info-circle"></i> Showing {filteredProperties.length} properties
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredProperties.length > 0 ? (
            filteredProperties.map(property => (
              <PropertyCard key={property.id} property={property} />
            ))
          ) : (
            <div className="col-span-full text-center py-16 text-gray-600 dark:text-gray-400">
              <i className="fas fa-search text-5xl mb-4 text-gray-300 dark:text-gray-600"></i>
              <p className="text-xl">No properties found matching your filters.</p>
            </div>
          )}
        </div>
      </section>
    </main>
  );
};

export default Properties;
