import React from 'react';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import { projectDetails } from '../../../data';

export async function generateStaticParams() {
  return projectDetails.map((project) => ({
    id: project.id.toString(),
  }));
}

interface ProjectPageProps {
  params: Promise<{
    id: string;
  }>;
}

export default async function ProjectPage({ params }: ProjectPageProps) {
  const { id } = await params;
  const projectId = parseInt(id);
  const project = projectDetails[projectId];

  if (!project) {
    notFound();
  }

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Back button */}
        <Link
          href="/"
          className="inline-flex items-center text-blue-600 hover:text-blue-800 mb-6 font-medium"
        >
          ← Back to Projects
        </Link>

        {/* Project Header */}
        <div className="bg-white rounded-lg shadow-lg overflow-hidden mb-8">
          <div className="relative h-96">
            <img
              src={project.image}
              alt={project.title}
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-black bg-opacity-40 flex items-end">
              <div className="p-8">
                <h1 className="text-4xl font-bold text-white mb-2">
                  {project.title}
                </h1>
                <p className="text-xl text-gray-200">
                  {project.subtitle || "Innovative Project"}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Project Content */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded-lg shadow-lg p-8 mb-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-6">
                Project Overview
              </h2>
              <div className="prose max-w-none">
                <p className="text-gray-700 leading-relaxed text-lg">
                  {project.details}
                </p>
              </div>
            </div>

            {/* Videos Section */}
            {project.videos && project.videos.length > 0 && (
              <div className="bg-white rounded-lg shadow-lg p-8 mb-8">
                <h2 className="text-2xl font-bold text-gray-900 mb-6">
                  Project Videos
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {project.videos.map((video, index) => (
                    <div key={index} className="relative">
                      <video
                        controls
                        className="w-full rounded-lg shadow-md"
                        poster={video.thumbnail}
                      >
                        <source src={video.url} type="video/mp4" />
                        Your browser does not support the video tag.
                      </video>
                      {video.title && (
                        <p className="mt-2 text-sm text-gray-600">
                          {video.title}
                        </p>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Additional Images */}
            {project.gallery && project.gallery.length > 0 && (
              <div className="bg-white rounded-lg shadow-lg p-8">
                <h2 className="text-2xl font-bold text-gray-900 mb-6">
                  Project Gallery
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {project.gallery.map((image, index) => (
                    <div key={index} className="relative group">
                      <img
                        src={image.url}
                        alt={image.alt || `Gallery image ${index + 1}`}
                        className="w-full h-48 object-cover rounded-lg shadow-md group-hover:shadow-lg transition-shadow"
                      />
                      {image.caption && (
                        <p className="mt-2 text-sm text-gray-600">
                          {image.caption}
                        </p>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Sidebar */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-lg shadow-lg p-6 sticky top-8">
              <h3 className="text-lg font-bold text-gray-900 mb-4">
                Project Details
              </h3>
              <div className="space-y-4">
                {project.technologies && (
                  <div>
                    <h4 className="font-medium text-gray-700 mb-2">
                      Technologies Used
                    </h4>
                    <div className="flex flex-wrap gap-2">
                      {project.technologies.map((tech, index) => (
                        <span
                          key={index}
                          className="px-3 py-1 bg-blue-100 text-blue-800 text-sm rounded-full"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                )}
                
                {project.duration && (
                  <div>
                    <h4 className="font-medium text-gray-700 mb-2">Duration</h4>
                    <p className="text-gray-600">{project.duration}</p>
                  </div>
                )}

                {project.status && (
                  <div>
                    <h4 className="font-medium text-gray-700 mb-2">Status</h4>
                    <span className={`px-3 py-1 rounded-full text-sm font-medium ${
                      project.status === 'Completed' 
                        ? 'bg-green-100 text-green-800'
                        : project.status === 'In Progress'
                        ? 'bg-yellow-100 text-yellow-800'
                        : 'bg-gray-100 text-gray-800'
                    }`}>
                      {project.status}
                    </span>
                  </div>
                )}

                {project.githubUrl && (
                  <div>
                    <h4 className="font-medium text-gray-700 mb-2">GitHub</h4>
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-blue-600 hover:text-blue-800 underline"
                    >
                      View Repository
                    </a>
                  </div>
                )}

                {project.liveUrl && (
                  <div>
                    <h4 className="font-medium text-gray-700 mb-2">Live Demo</h4>
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-blue-600 hover:text-blue-800 underline"
                    >
                      View Live Project
                    </a>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}