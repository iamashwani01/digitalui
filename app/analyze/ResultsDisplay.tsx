'use client';

import { useState } from 'react';
import ScoreCard from './ScoreCard';
import ReportGenerator from './ReportGenerator';

interface ResultsDisplayProps {
  data: any;
  isLoading: boolean;
}

export default function ResultsDisplay({ data, isLoading }: ResultsDisplayProps) {
  const [activeTab, setActiveTab] = useState('performance');

  if (isLoading) {
    return (
      <div className="bg-white rounded-lg shadow-md p-8">
        <div className="flex items-center justify-center">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-indigo-600 mr-3"></div>
          <span className="text-gray-600">Analyzing your website...</span>
        </div>
      </div>
    );
  }

  if (!data) {
    return (
      <div className="bg-white rounded-lg shadow-md p-8">
        <div className="text-center text-gray-500">
          <i className="ri-search-line text-4xl mb-4"></i>
          <p>Enter a URL to start the analysis</p>
        </div>
      </div>
    );
  }

  const tabs = [
    { id: 'performance', label: 'Performance', icon: 'ri-speed-line' },
    { id: 'seo', label: 'SEO', icon: 'ri-search-line' },
    { id: 'accessibility', label: 'Accessibility', icon: 'ri-wheelchair-line' },
    { id: 'ux', label: 'User Experience', icon: 'ri-user-heart-line' }
  ];

  const getScoreColor = (score: number) => {
    if (score >= 90) return 'text-green-600';
    if (score >= 70) return 'text-yellow-600';
    return 'text-red-600';
  };

  const getScoreBg = (score: number) => {
    if (score >= 90) return 'bg-green-100';
    if (score >= 70) return 'bg-yellow-100';
    return 'bg-red-100';
  };

  return (
    <div className="space-y-6">
      {/* Overview Cards */}
      <div className="grid md:grid-cols-4 gap-4">
        <ScoreCard 
          title="Performance" 
          score={data.performance.score} 
          icon="ri-speed-line"
          color="blue"
        />
        <ScoreCard 
          title="SEO" 
          score={data.seo.score} 
          icon="ri-search-line"
          color="green"
        />
        <ScoreCard 
          title="Accessibility" 
          score={data.accessibility.score} 
          icon="ri-wheelchair-line"
          color="purple"
        />
        <ScoreCard 
          title="User Experience" 
          score={data.ux.score} 
          icon="ri-user-heart-line"
          color="orange"
        />
      </div>

      {/* Detailed Results */}
      <div className="bg-white rounded-lg shadow-md">
        <div className="border-b border-gray-200">
          <div className="flex space-x-8 px-6">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`py-4 px-1 border-b-2 font-medium text-sm whitespace-nowrap cursor-pointer ${
                  activeTab === tab.id
                    ? 'border-indigo-500 text-indigo-600'
                    : 'border-transparent text-gray-500 hover:text-gray-700'
                }`}
              >
                <i className={`${tab.icon} mr-2`}></i>
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        <div className="p-6">
          {activeTab === 'performance' && (
            <div className="space-y-6">
              <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
                <div className="bg-gray-50 p-4 rounded-lg">
                  <div className="text-2xl font-bold text-gray-900">{data.performance.metrics.fcp}s</div>
                  <div className="text-sm text-gray-600">First Contentful Paint</div>
                </div>
                <div className="bg-gray-50 p-4 rounded-lg">
                  <div className="text-2xl font-bold text-gray-900">{data.performance.metrics.lcp}s</div>
                  <div className="text-sm text-gray-600">Largest Contentful Paint</div>
                </div>
                <div className="bg-gray-50 p-4 rounded-lg">
                  <div className="text-2xl font-bold text-gray-900">{data.performance.metrics.cls}</div>
                  <div className="text-sm text-gray-600">Cumulative Layout Shift</div>
                </div>
                <div className="bg-gray-50 p-4 rounded-lg">
                  <div className="text-2xl font-bold text-gray-900">{data.performance.metrics.fid}ms</div>
                  <div className="text-sm text-gray-600">First Input Delay</div>
                </div>
              </div>
              
              <div>
                <h3 className="font-medium text-gray-900 mb-3">Optimization Suggestions</h3>
                <ul className="space-y-2">
                  {data.performance.suggestions.map((suggestion: string, index: number) => (
                    <li key={index} className="flex items-start">
                      <i className="ri-arrow-right-line text-indigo-500 mr-2 mt-1"></i>
                      <span className="text-gray-700">{suggestion}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          )}

          {activeTab === 'seo' && (
            <div className="space-y-6">
              <div>
                <h3 className="font-medium text-gray-900 mb-3">Issues Found</h3>
                <div className="space-y-2">
                  {data.seo.issues.map((issue: string, index: number) => (
                    <div key={index} className="flex items-start p-3 bg-red-50 rounded-lg">
                      <i className="ri-error-warning-line text-red-500 mr-2 mt-1"></i>
                      <span className="text-red-700">{issue}</span>
                    </div>
                  ))}
                </div>
              </div>
              
              <div>
                <h3 className="font-medium text-gray-900 mb-3">Recommendations</h3>
                <ul className="space-y-2">
                  {data.seo.suggestions.map((suggestion: string, index: number) => (
                    <li key={index} className="flex items-start">
                      <i className="ri-arrow-right-line text-indigo-500 mr-2 mt-1"></i>
                      <span className="text-gray-700">{suggestion}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          )}

          {activeTab === 'accessibility' && (
            <div className="space-y-6">
              <div>
                <h3 className="font-medium text-gray-900 mb-3">Accessibility Issues</h3>
                <div className="space-y-2">
                  {data.accessibility.issues.map((issue: string, index: number) => (
                    <div key={index} className="flex items-start p-3 bg-yellow-50 rounded-lg">
                      <i className="ri-error-warning-line text-yellow-500 mr-2 mt-1"></i>
                      <span className="text-yellow-700">{issue}</span>
                    </div>
                  ))}
                </div>
              </div>
              
              <div>
                <h3 className="font-medium text-gray-900 mb-3">Improvement Suggestions</h3>
                <ul className="space-y-2">
                  {data.accessibility.suggestions.map((suggestion: string, index: number) => (
                    <li key={index} className="flex items-start">
                      <i className="ri-arrow-right-line text-indigo-500 mr-2 mt-1"></i>
                      <span className="text-gray-700">{suggestion}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          )}

          {activeTab === 'ux' && (
            <div className="space-y-6">
              <div className="grid md:grid-cols-2 gap-4">
                <div className="bg-gray-50 p-4 rounded-lg">
                  <div className="flex items-center">
                    <i className={`ri-smartphone-line mr-2 ${data.ux.mobile ? 'text-green-500' : 'text-red-500'}`}></i>
                    <span className="font-medium">Mobile Friendly</span>
                    <span className={`ml-2 ${data.ux.mobile ? 'text-green-600' : 'text-red-600'}`}>
                      {data.ux.mobile ? 'Yes' : 'No'}
                    </span>
                  </div>
                </div>
                <div className="bg-gray-50 p-4 rounded-lg">
                  <div className="flex items-center">
                    <i className={`ri-layout-line mr-2 ${data.ux.responsive ? 'text-green-500' : 'text-red-500'}`}></i>
                    <span className="font-medium">Responsive Design</span>
                    <span className={`ml-2 ${data.ux.responsive ? 'text-green-600' : 'text-red-600'}`}>
                      {data.ux.responsive ? 'Yes' : 'No'}
                    </span>
                  </div>
                </div>
              </div>
              
              <div>
                <h3 className="font-medium text-gray-900 mb-3">UX Issues</h3>
                <div className="space-y-2">
                  {data.ux.issues.map((issue: string, index: number) => (
                    <div key={index} className="flex items-start p-3 bg-orange-50 rounded-lg">
                      <i className="ri-error-warning-line text-orange-500 mr-2 mt-1"></i>
                      <span className="text-orange-700">{issue}</span>
                    </div>
                  ))}
                </div>
              </div>
              
              <div>
                <h3 className="font-medium text-gray-900 mb-3">UX Improvements</h3>
                <ul className="space-y-2">
                  {data.ux.suggestions.map((suggestion: string, index: number) => (
                    <li key={index} className="flex items-start">
                      <i className="ri-arrow-right-line text-indigo-500 mr-2 mt-1"></i>
                      <span className="text-gray-700">{suggestion}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Report Generation */}
      <ReportGenerator data={data} />
    </div>
  );
}