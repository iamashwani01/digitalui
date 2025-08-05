'use client';

import { useState } from 'react';
import Link from 'next/link';
import Header from './Header';
import AnalysisForm from './AnalysisForm';
import ResultsDisplay from './ResultsDisplay';

interface AnalysisData {
  url: string;
  timestamp: string;
  performance: {
    score: number;
    metrics: {
      fcp: number;
      lcp: number;
      cls: number;
      fid: number;
    };
    suggestions: string[];
  };
  seo: {
    score: number;
    issues: string[];
    suggestions: string[];
  };
  accessibility: {
    score: number;
    issues: string[];
    suggestions: string[];
  };
  ux: {
    score: number;
    issues: string[];
    suggestions: string[];
  };
}

export default function AnalyzePage() {
  const [analysisData, setAnalysisData] = useState<AnalysisData | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const handleAnalysis = async (url: string) => {
    setIsLoading(true);
    
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 3000));
    
    // Mock analysis results
    const mockResults = {
      url: url,
      timestamp: new Date().toISOString(),
      performance: {
        score: 85,
        metrics: {
          fcp: 1.2,
          lcp: 2.1,
          cls: 0.05,
          fid: 12
        },
        suggestions: [
          'Optimize images to reduce file size',
          'Minify CSS and JavaScript files',
          'Enable browser caching',
          'Use a Content Delivery Network (CDN)'
        ]
      },
      seo: {
        score: 92,
        issues: [
          'Missing meta description on 3 pages',
          'H1 tag missing on contact page',
          'Alt text missing on 2 images'
        ],
        suggestions: [
          'Add meta descriptions to all pages',
          'Optimize title tags for target keywords',
          'Improve internal linking structure',
          'Add structured data markup'
        ]
      },
      accessibility: {
        score: 78,
        issues: [
          'Low contrast ratio on button elements',
          'Missing ARIA labels on form inputs',
          'Keyboard navigation issues'
        ],
        suggestions: [
          'Increase color contrast ratios',
          'Add proper ARIA labels',
          'Ensure keyboard accessibility',
          'Add focus indicators'
        ]
      },
      ux: {
        score: 88,
        mobile: true,
        responsive: true,
        issues: [
          'Touch targets too small on mobile',
          'Navigation menu not optimized for mobile'
        ],
        suggestions: [
          'Increase touch target sizes',
          'Optimize mobile navigation',
          'Improve page loading feedback',
          'Simplify form interactions'
        ]
      }
    };
    
    setAnalysisData(mockResults);
    setIsLoading(false);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      
      <main className="max-w-7xl mx-auto py-8 px-4 sm:px-6 lg:px-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Website Analysis</h1>
          <p className="text-gray-600">Enter a URL to get comprehensive analysis and optimization recommendations</p>
        </div>
        
        <div className="grid lg:grid-cols-3 gap-8">
          <div className="lg:col-span-1">
            <AnalysisForm onAnalyze={handleAnalysis} isLoading={isLoading} />
          </div>
          
          <div className="lg:col-span-2">
            <ResultsDisplay data={analysisData} isLoading={isLoading} />
          </div>
        </div>
      </main>
    </div>
  );
}