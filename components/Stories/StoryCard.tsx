import React from 'react';
import Image from 'next/image';

interface StoryCardProps {
  image: string;
  title: string;
  onClick: () => void;
}

const StoryCard: React.FC<StoryCardProps> = ({ image, title, onClick }) => {
  return (
    <div 
      className="group cursor-pointer bg-white rounded-lg shadow-md hover:shadow-xl transition-shadow duration-300 overflow-hidden"
      onClick={onClick}
    >
      <div className="relative h-48 w-full">
        <Image
          src={image}
          alt={title}
          fill
          className="object-cover group-hover:scale-105 transition-transform duration-300"
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
        />
      </div>
      <div className="p-4">
        <h3 className="text-lg font-semibold text-gray-800 group-hover:text-blue-600 transition-colors duration-200">
          {title}
        </h3>
      </div>
    </div>
  );
};

export default StoryCard;