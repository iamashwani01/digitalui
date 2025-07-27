'use client';

import { useState } from 'react';

interface ReportCardProps {
  report: {
    id: number;
    url: string;
    type: string;
    date: string;
    status: string;
    scores: {
      performance: number | null;
      seo: number | null;
      accessibility: number | null;
      ux: number | null;
    };
    format: string;
  };
}

export default function ReportCard({ report }: ReportCardProps) {
  const [isDownloading, setIsDownloading] = useState(false);

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'completed':
        return 'bg-green-100 text-green-800';
      case 'processing':
        return 'bg-yellow-100 text-yellow-800';
      case 'failed':
        return 'bg-red-100 text-red-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const getScoreColor = (score: number | null) => {
    if (!score) return 'text-gray-400';
    if (score >= 90) return 'text-green-600';
    if (score >= 70) return 'text-yellow-600';
    return 'text-red-600';
  };

  const handleDownload = async () => {
    setIsDownloading(true);
    
    // Simulate download
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    // Create mock file download
    const content = `Report for ${report.url}
Date: ${report.date}
Type: ${report.type}
Status: ${report.status}

Scores:
Performance: ${report.scores.performance || 'N/A'}
SEO: ${report.scores.seo || 'N/A'}
Accessibility: ${report.scores.accessibility || 'N/A'}
UX: ${report.scores.ux || 'N/A'}
`;
    
    const blob = new Blob([content], { type: 'text/plain' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `report-${report.id}.txt`;
    a.click();
    window.URL.revokeObjectURL(url);
    
    setIsDownloading(false);
  };

  return (
    <div className="border border-gray-200 rounded-lg p-6 hover:shadow-md transition-shadow">
      <div className="flex items-start justify-between mb-4">
        <div className="flex-1">
          <h3 className="font-medium text-gray-900 mb-1 truncate">{report.url}</h3>
          <div className="flex items-center space-x-4 text-sm text-gray-600">
            <span>{report.type}</span>
            <span>•</span>
            <span>{new Date(report.date).toLocaleDateString()}</span>
            <span>•</span>
            <span className={`px-2 py-1 rounded-full text-xs ${getStatusColor(report.status)}`}>
              {report.status}
            </span>
          </div>
        </div>
        
        <div className="flex items-center space-x-2">
          <span className="text-sm text-gray-500">{report.format}</span>
          <button
            onClick={handleDownload}
            disabled={report.status !== 'completed' || isDownloading}
            className="p-2 text-indigo-600 hover:bg-indigo-50 rounded-lg disabled:opacity-50 disabled:cursor-not-allowed transition-colors cursor-pointer"
          >
            {isDownloading ? (
              <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-indigo-600"></div>
            ) : (
              <i className="ri-download-line"></i>
            )}
          </button>
        </div>
      </div>
      
      {report.status === 'completed' && (
        <div className="grid grid-cols-4 gap-4">
          <div className="text-center">
            <div className={`text-lg font-bold ${getScoreColor(report.scores.performance)}`}>
              {report.scores.performance || '--'}
            </div>
            <div className="text-xs text-gray-500">Performance</div>
          </div>
          <div className="text-center">
            <div className={`text-lg font-bold ${getScoreColor(report.scores.seo)}`}>
              {report.scores.seo || '--'}
            </div>
            <div className="text-xs text-gray-500">SEO</div>
          </div>
          <div className="text-center">
            <div className={`text-lg font-bold ${getScoreColor(report.scores.accessibility)}`}>
              {report.scores.accessibility || '--'}
            </div>
            <div className="text-xs text-gray-500">Accessibility</div>
          </div>
          <div className="text-center">
            <div className={`text-lg font-bold ${getScoreColor(report.scores.ux)}`}>
              {report.scores.ux || '--'}
            </div>
            <div className="text-xs text-gray-500">UX</div>
          </div>
        </div>
      )}
      
      {report.status === 'processing' && (
        <div className="flex items-center justify-center py-4">
          <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-indigo-600 mr-2"></div>
          <span className="text-gray-600">Processing...</span>
        </div>
      )}
    </div>
  );
}