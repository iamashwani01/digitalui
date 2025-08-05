'use client';

import { useState } from 'react';
import Link from 'next/link';
import Header from '../analyze/Header';
import ComparisonForm from './ComparisonForm';
import ComparisonResults from './ComparisonResults';

interface ComparisonData {
  urls: string[];
  timestamp: string;
  comparison: {
    performance: Array<{
      url: string;
      score: number;
      fcp: number;
      lcp: number;
      cls: number;
    }>;
    seo: Array<{
      url: string;
      score: number;
      title: string;
      meta: string;
      h1: string;
    }>;
    accessibility: Array<{
      url: string;
      score: number;
      contrast: string;
      aria: string;
      keyboard: string;
    }>;
    ux: Array<{
      url: string;
      score: number;
      mobile: boolean;
      responsive: boolean;
      navigation: string;
    }>;
  };
  winner: {
    overall: string;
    performance: string;
    seo: string;
    accessibility: string;
    ux: string;
  };
}

export default function ComparePage() {
  const [comparisonData, setComparisonData] = useState<ComparisonData | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const handleComparison = async (urls: string[]) => {
    setIsLoading(true);
    
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 4000));
    
    // Mock comparison results
    const mockResults = {
      urls: urls,
      timestamp: new Date().toISOString(),
      comparison: {
        performance: [
          { url: urls[0], score: 85, fcp: 1.2, lcp: 2.1, cls: 0.05 },
          { url: urls[1], score: 72, fcp: 1.8, lcp: 2.9, cls: 0.12 }
        ],
        seo: [
          { url: urls[0], score: 92, title: 'Good', meta: 'Excellent', h1: 'Good' },
          { url: urls[1], score: 68, title: 'Fair', meta: 'Poor', h1: 'Fair' }
        ],
        accessibility: [
          { url: urls[0], score: 78, contrast: 'Good', aria: 'Fair', keyboard: 'Good' },
          { url: urls[1], score: 65, contrast: 'Fair', aria: 'Poor', keyboard: 'Fair' }
        ],
        ux: [
          { url: urls[0], score: 88, mobile: true, responsive: true, navigation: 'Good' },
          { url: urls[1], score: 75, mobile: true, responsive: false, navigation: 'Fair' }
        ]
      },
      winner: {
        overall: urls[0],
        performance: urls[0],
        seo: urls[0],
        accessibility: urls[0],
        ux: urls[0]
      }
    };
    
    setComparisonData(mockResults);
    setIsLoading(false);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      
      <main className="max-w-7xl mx-auto py-8 px-4 sm:px-6 lg:px-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">URL Comparison</h1>
          <p className="text-gray-600">Compare multiple websites side by side to see performance differences</p>
        </div>
        
        <div className="grid lg:grid-cols-3 gap-8">
          <div className="lg:col-span-1">
            <ComparisonForm onCompare={handleComparison} isLoading={isLoading} />
          </div>
          
          <div className="lg:col-span-2">
            <ComparisonResults data={comparisonData} isLoading={isLoading} />
          </div>
        </div>
      </main>
    </div>
  );
}