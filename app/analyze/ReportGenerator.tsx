'use client';

import { useState } from 'react';

interface ReportGeneratorProps {
  data: any;
}

export default function ReportGenerator({ data }: ReportGeneratorProps) {
  const [isGenerating, setIsGenerating] = useState(false);

  const generateReport = async (format: 'pdf' | 'excel') => {
    setIsGenerating(true);
    
    // Simulate report generation
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    // In a real app, this would trigger actual report generation
    const reportData = {
      url: data.url,
      timestamp: data.timestamp,
      scores: {
        performance: data.performance.score,
        seo: data.seo.score,
        accessibility: data.accessibility.score,
        ux: data.ux.score
      },
      recommendations: [
        ...data.performance.suggestions,
        ...data.seo.suggestions,
        ...data.accessibility.suggestions,
        ...data.ux.suggestions
      ]
    };
    
    // Create downloadable content
    const content = format === 'pdf' 
      ? generatePDFContent(reportData)
      : generateExcelContent(reportData);
    
    const blob = new Blob([content], { 
      type: format === 'pdf' ? 'application/pdf' : 'application/vnd.ms-excel' 
    });
    
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `website-analysis-${new Date().toISOString().split('T')[0]}.${format}`;
    a.click();
    window.URL.revokeObjectURL(url);
    
    setIsGenerating(false);
  };

  const generatePDFContent = (data: any) => {
    return `Website Analysis Report
    
URL: ${data.url}
Date: ${new Date(data.timestamp).toLocaleDateString()}

SCORES:
- Performance: ${data.scores.performance}/100
- SEO: ${data.scores.seo}/100  
- Accessibility: ${data.scores.accessibility}/100
- User Experience: ${data.scores.ux}/100

RECOMMENDATIONS:
${data.recommendations.map((rec: string, i: number) => `${i + 1}. ${rec}`).join('\n')}
`;
  };

  const generateExcelContent = (data: any) => {
    return `URL,Performance,SEO,Accessibility,UX,Date
${data.url},${data.scores.performance},${data.scores.seo},${data.scores.accessibility},${data.scores.ux},${new Date(data.timestamp).toLocaleDateString()}

Recommendations:
${data.recommendations.join('\n')}
`;
  };

  return (
    <div className="bg-white rounded-lg shadow-md p-6">
      <h3 className="text-lg font-semibold text-gray-900 mb-4">Generate Report</h3>
      <p className="text-gray-600 mb-4">
        Download a comprehensive report of your website analysis results
      </p>
      
      <div className="flex space-x-4">
        <button
          onClick={() => generateReport('pdf')}
          disabled={isGenerating}
          className="flex items-center px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors whitespace-nowrap cursor-pointer"
        >
          {isGenerating ? (
            <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
          ) : (
            <i className="ri-file-pdf-line mr-2"></i>
          )}
          Download PDF
        </button>
        
        <button
          onClick={() => generateReport('excel')}
          disabled={isGenerating}
          className="flex items-center px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors whitespace-nowrap cursor-pointer"
        >
          {isGenerating ? (
            <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
          ) : (
            <i className="ri-file-excel-line mr-2"></i>
          )}
          Download Excel
        </button>
      </div>
    </div>
  );
}