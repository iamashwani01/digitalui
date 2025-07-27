'use client';

interface ReportFiltersProps {
  filters: {
    dateRange: string;
    type: string;
    status: string;
  };
  onFiltersChange: (filters: any) => void;
}

export default function ReportFilters({ filters, onFiltersChange }: ReportFiltersProps) {
  const handleFilterChange = (key: string, value: string) => {
    onFiltersChange({
      ...filters,
      [key]: value
    });
  };

  return (
    <div className="bg-white rounded-lg shadow-md p-6">
      <h2 className="text-lg font-semibold text-gray-900 mb-4">Filters</h2>
      
      <div className="space-y-6">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Date Range
          </label>
          <select
            value={filters.dateRange}
            onChange={(e) => handleFilterChange('dateRange', e.target.value)}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-indigo-500 focus:border-indigo-500 text-sm"
          >
            <option value="all">All Time</option>
            <option value="week">Last Week</option>
            <option value="month">Last Month</option>
            <option value="quarter">Last 3 Months</option>
          </select>
        </div>
        
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Report Type
          </label>
          <select
            value={filters.type}
            onChange={(e) => handleFilterChange('type', e.target.value)}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-indigo-500 focus:border-indigo-500 text-sm"
          >
            <option value="all">All Types</option>
            <option value="full">Full Analysis</option>
            <option value="performance">Performance Only</option>
            <option value="seo">SEO Audit</option>
            <option value="comparison">Comparison</option>
          </select>
        </div>
        
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Status
          </label>
          <select
            value={filters.status}
            onChange={(e) => handleFilterChange('status', e.target.value)}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-indigo-500 focus:border-indigo-500 text-sm"
          >
            <option value="all">All Status</option>
            <option value="completed">Completed</option>
            <option value="processing">Processing</option>
            <option value="failed">Failed</option>
          </select>
        </div>
      </div>
      
      <div className="mt-6 pt-6 border-t border-gray-200">
        <button
          onClick={() => onFiltersChange({ dateRange: 'all', type: 'all', status: 'all' })}
          className="w-full text-center text-sm text-indigo-600 hover:text-indigo-700 cursor-pointer"
        >
          Clear All Filters
        </button>
      </div>
    </div>
  );
}