'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import Header from '../analyze/Header';
import ReportCard from './ReportCard';
import ReportFilters from './ReportFilters';

interface Report {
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
}

export default function ReportsPage() {
  const [reports, setReports] = useState<Report[]>([]);
  const [filteredReports, setFilteredReports] = useState<Report[]>([]);
  const [filters, setFilters] = useState({
    dateRange: 'all',
    type: 'all',
    status: 'all'
  });

  useEffect(() => {
    // Mock report data
    const mockReports = [
      {
        id: 1,
        url: 'https://example.com',
        type: 'Full Analysis',
        date: '2024-01-15',
        status: 'completed',
        scores: {
          performance: 85,
          seo: 92,
          accessibility: 78,
          ux: 88
        },
        format: 'PDF'
      },
      {
        id: 2,
        url: 'https://competitor.com',
        type: 'Comparison',
        date: '2024-01-14',
        status: 'completed',
        scores: {
          performance: 72,
          seo: 68,
          accessibility: 65,
          ux: 75
        },
        format: 'Excel'
      },
      {
        id: 3,
        url: 'https://mysite.com',
        type: 'Performance Only',
        date: '2024-01-13',
        status: 'completed',
        scores: {
          performance: 91,
          seo: null,
          accessibility: null,
          ux: null
        },
        format: 'PDF'
      },
      {
        id: 4,
        url: 'https://newsite.com',
        type: 'Full Analysis',
        date: '2024-01-12',
        status: 'processing',
        scores: {
          performance: null,
          seo: null,
          accessibility: null,
          ux: null
        },
        format: 'PDF'
      },
      {
        id: 5,
        url: 'https://client-site.com',
        type: 'SEO Audit',
        date: '2024-01-11',
        status: 'completed',
        scores: {
          performance: null,
          seo: 84,
          accessibility: null,
          ux: null
        },
        format: 'Excel'
      }
    ];
    
    setReports(mockReports);
    setFilteredReports(mockReports);
  }, []);

  useEffect(() => {
    let filtered = reports;
    
    // Filter by date range
    if (filters.dateRange !== 'all') {
      const now = new Date();
      const days = filters.dateRange === 'week' ? 7 : filters.dateRange === 'month' ? 30 : 90;
      const cutoff = new Date(now.getTime() - days * 24 * 60 * 60 * 1000);
      
      filtered = filtered.filter(report => new Date(report.date) >= cutoff);
    }
    
    // Filter by type
    if (filters.type !== 'all') {
      filtered = filtered.filter(report => report.type.toLowerCase().includes(filters.type.toLowerCase()));
    }
    
    // Filter by status
    if (filters.status !== 'all') {
      filtered = filtered.filter(report => report.status === filters.status);
    }
    
    setFilteredReports(filtered);
  }, [filters, reports]);

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      
      <main className="max-w-7xl mx-auto py-8 px-4 sm:px-6 lg:px-8">
        <div className="mb-8 flex justify-between items-center">
          <div>
            <h1 className="text-3xl font-bold text-gray-900 mb-2">Analysis Reports</h1>
            <p className="text-gray-600">View and download your website analysis reports</p>
          </div>
          <div className="flex space-x-3">
            <Link href="/analyze" className="bg-indigo-600 text-white px-4 py-2 rounded-lg hover:bg-indigo-700 transition-colors cursor-pointer whitespace-nowrap">
              New Analysis
            </Link>
            <Link href="/compare" className="bg-white text-indigo-600 px-4 py-2 rounded-lg border border-indigo-600 hover:bg-indigo-50 transition-colors cursor-pointer whitespace-nowrap">
              Compare URLs
            </Link>
          </div>
        </div>
        
        <div className="grid lg:grid-cols-4 gap-8">
          <div className="lg:col-span-1">
            <ReportFilters filters={filters} onFiltersChange={setFilters} />
          </div>
          
          <div className="lg:col-span-3">
            <div className="bg-white rounded-lg shadow-md">
              <div className="p-6 border-b border-gray-200">
                <h2 className="text-lg font-semibold text-gray-900">
                  Reports ({filteredReports.length})
                </h2>
              </div>
              
              <div className="p-6">
                {filteredReports.length === 0 ? (
                  <div className="text-center py-12">
                    <i className="ri-file-list-3-line text-gray-400 text-4xl mb-4"></i>
                    <p className="text-gray-500">No reports found matching your criteria</p>
                  </div>
                ) : (
                  <div className="space-y-4">
                    {filteredReports.map((report) => (
                      <ReportCard key={report.id} report={report} />
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}