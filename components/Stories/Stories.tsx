import React from 'react';
import { useRouter } from 'next/navigation';
import StoryCard from './StoryCard';
import { projectDetails } from '../../data';

const Stories: React.FC = () => {
  const router = useRouter();

  const handleProjectClick = (projectId: string) => {
    router.push(`/projects/${projectId}`);
  };

  return (
    <div className="container mx-auto px-4 py-8">
      <h2 className="text-3xl font-bold text-center mb-8 text-gray-800">
        Project Details
      </h2>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {projectDetails.map((story) => (
          <StoryCard
            key={story.id}
            image={story.image}
            title={story.title}
            onClick={() => handleProjectClick(story.id)}
          />
        ))}
      </div>
    </div>
  );
};

export default Stories;