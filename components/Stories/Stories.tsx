import React from "react";
import StoryCard from "../StoryCard/StoryCard";
import { projectDetails } from "../../data";

const Stories: React.FC = () => {
  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">
            Project Portfolio
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Explore our collection of innovative projects, from web applications to mobile apps and cutting-edge technology solutions.
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projectDetails.map((story) => (
            <StoryCard
              key={story.id}
              id={story.id}
              image={story.image}
              title={story.title}
              subtitle={story.subtitle}
            />
          ))}
        </div>
      </div>
    </div>
  );
};

export default Stories;