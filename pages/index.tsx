import React, { useState } from 'react';
import Image from 'next/image';
import { Star } from 'lucide-react';
import { PROPERTYLISTINGSAMPLE, FILTER_OPTIONS, HERO_BACKGROUND_IMAGE } from '@/constants';
import { PropertyProps } from '@/interfaces';
import Pill from '@/components/common/Pill';

export default function Home() {
  const [activeFilter, setActiveFilter] = useState<string>('');
  const [filteredProperties, setFilteredProperties] = useState<PropertyProps[]>(PROPERTYLISTINGSAMPLE);

  const handleFilterClick = (filter: string) => {
    if (activeFilter === filter) {
      // If clicking the same filter, reset to show all
      setActiveFilter('');
      setFilteredProperties(PROPERTYLISTINGSAMPLE);
    } else {
      // Apply new filter
      setActiveFilter(filter);
      const filtered = PROPERTYLISTINGSAMPLE.filter(property =>
        property.category.some(cat => 
          cat.toLowerCase().includes(filter.toLowerCase()) ||
          filter.toLowerCase().includes(cat.toLowerCase())
        )
      );
      setFilteredProperties(filtered);
    }
  };

  return (
    <div>
      {/* Hero Section */}
      <section 
        className="relative h-[60vh] md:h-[70vh] lg:h-[80vh] bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: `url('${HERO_BACKGROUND_IMAGE}')` }}
      >
        <div className="absolute inset-0 bg-black bg-opacity-40"></div>
        <div className="relative z-10 flex flex-col items-center justify-center h-full text-white text-center px-4">
          <h1 className="text-3xl md:text-5xl lg:text-6xl font-bold mb-4 max-w-4xl">
            Find your favorite place here!
          </h1>
          <p className="text-lg md:text-xl lg:text-2xl max-w-2xl">
            The best prices for over 2 million properties worldwide.
          </p>
        </div>
      </section>

      {/* Filter Section */}
      <section className="bg-gray-50 py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-6 text-center">
            Find Properties by Type
          </h2>
          <div className="flex flex-wrap justify-center gap-3 md:gap-4">
            {FILTER_OPTIONS.map((filter) => (
              <Pill
                key={filter}
                label={filter}
                isActive={activeFilter === filter}
                onClick={() => handleFilterClick(filter)}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Property Listing Section */}
      <section className="py-12 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center mb-8">
            <h2 className="text-2xl md:text-3xl font-bold text-gray-900">
              Featured Properties
            </h2>
            <p className="text-gray-600">
              {filteredProperties.length} properties found
            </p>
          </div>

          {/* Property Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filteredProperties.map((property, index) => (
              <div
                key={index}
                className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-xl transition-shadow duration-300"
              >
                {/* Property Image */}
                <div className="relative h-48 w-full">
                  <Image
                    src={property.image}
                    alt={property.name}
                    fill
                    className="object-cover"
                  />
                  {property.discount && (
                    <div className="absolute top-3 left-3 bg-red-500 text-white px-2 py-1 rounded-md text-sm font-medium">
                      {property.discount}% OFF
                    </div>
                  )}
                </div>

                {/* Property Details */}
                <div className="p-4">
                  <h3 className="text-lg font-semibold text-gray-900 mb-2 line-clamp-1">
                    {property.name}
                  </h3>
                  
                  <p className="text-gray-600 text-sm mb-2">
                    {property.address.city}, {property.address.state}, {property.address.country}
                  </p>

                  {/* Rating */}
                  <div className="flex items-center mb-3">
                    <Star className="h-4 w-4 text-yellow-400 fill-current" />
                    <span className="ml-1 text-sm font-medium text-gray-700">
                      {property.rating}
                    </span>
                  </div>

                  {/* Categories */}
                  <div className="flex flex-wrap gap-1 mb-3">
                    {property.category.slice(0, 2).map((cat, catIndex) => (
                      <span
                        key={catIndex}
                        className="text-xs bg-blue-100 text-blue-800 px-2 py-1 rounded-full"
                      >
                        {cat}
                      </span>
                    ))}
                    {property.category.length > 2 && (
                      <span className="text-xs text-gray-500">
                        +{property.category.length - 2} more
                      </span>
                    )}
                  </div>

                  {/* Property Offers */}
                  <div className="text-xs text-gray-600 mb-3">
                    {property.offers.bed} beds • {property.offers.shower} baths • {property.offers.occupants} guests
                  </div>

                  {/* Price */}
                  <div className="flex items-center justify-between">
                    <div>
                      <span className="text-2xl font-bold text-gray-900">
                        ${property.price}
                      </span>
                      <span className="text-gray-600 text-sm"> / night</span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* No Results Message */}
          {filteredProperties.length === 0 && (
            <div className="text-center py-12">
              <p className="text-gray-500 text-lg">
                No properties found for the selected filter. Try a different category.
              </p>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
