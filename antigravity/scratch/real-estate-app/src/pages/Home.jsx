import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import PropertyCard from '../components/PropertyCard';
import properties from '../data/properties.json';

const Home = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedType, setSelectedType] = useState('all');
  const navigate = useNavigate();

  // Filter properties
  const filteredProperties = properties.filter(property => {
    const matchesSearch = property.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      property.location.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesType = selectedType === 'all' || property.type === selectedType;
    return matchesSearch && matchesType;
  });

  // Show only first 6 properties as featured if no search
  const displayProperties = searchQuery || selectedType !== 'all'
    ? filteredProperties
    : properties.slice(0, 6);

  const handleSearch = (e) => {
    e.preventDefault();
    navigate('/properties', { state: { searchQuery, selectedType } });
  };

  return (
    <main className="max-w-7xl mx-auto px-5 py-16">
      <div className="text-center py-12 px-5 mb-12 rounded-xl bg-gradient-to-r from-blue-600 to-blue-800 text-white">
        <h1 className="text-4xl md:text-5xl font-bold mb-4 flex items-center justify-center gap-2">
          <i className="fas fa-home"></i> Find Your Dream Home
        </h1>
        <p className="text-lg md:text-xl mb-8 opacity-95">
          Search properties for sale and to rent in the most popular locations
        </p>

        <form className="bg-white dark:bg-gray-800 p-4 rounded-lg flex flex-col md:flex-row gap-4 max-w-3xl mx-auto shadow-xl" onSubmit={handleSearch}>
          <div className="flex-2 relative flex items-center">
            <i className="fas fa-search absolute left-4 text-gray-400"></i>
            <input
              type="text"
              placeholder="Search by location or property name..."
              className="w-full pl-12 pr-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:outline-none focus:border-blue-600 dark:focus:border-blue-400"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
          <select
            className="flex-1 px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white cursor-pointer focus:outline-none focus:border-blue-600 dark:focus:border-blue-400"
            value={selectedType}
            onChange={(e) => setSelectedType(e.target.value)}
          >
            <option value="all">All Types</option>
            <option value="apartment">Apartment</option>
            <option value="villa">Villa</option>
            <option value="palace">Palace</option>
          </select>
          <button type="submit" className="flex-1 bg-blue-600 hover:bg-blue-700 text-white rounded-lg px-6 py-3 font-semibold transition-colors flex items-center justify-center gap-2">
            <i className="fas fa-search"></i> Search
          </button>
        </form>
      </div>

      <section>
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold mb-2 text-gray-800 dark:text-white flex items-center justify-center gap-2">
            <i className="fas fa-star"></i> {searchQuery || selectedType !== 'all' ? 'Search Results' : 'Featured Properties'}
          </h2>
          <p className="text-gray-600 dark:text-gray-400 text-lg">
            {searchQuery || selectedType !== 'all'
              ? `Found ${displayProperties.length} properties`
              : 'Explore our hand-picked selection of properties'}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {displayProperties.length > 0 ? (
            displayProperties.map(property => (
              <PropertyCard key={property.id} property={property} />
            ))
          ) : (
            <div className="col-span-full text-center py-16 text-gray-600 dark:text-gray-400">
              <i className="fas fa-search text-5xl mb-4 text-gray-300 dark:text-gray-600"></i>
              <p className="text-xl">No properties found matching your search.</p>
            </div>
          )}
        </div>
      </section>
    </main>
  );
};

export default Home;
