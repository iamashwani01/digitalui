'use client';

import { useState } from 'react';

interface ComparisonFormProps {
  onCompare: (urls: string[]) => void;
  isLoading: boolean;
}

export default function ComparisonForm({ onCompare, isLoading }: ComparisonFormProps) {
  const [urls, setUrls] = useState(['', '']);
  const [errors, setErrors] = useState<string[]>([]);

  const validateUrl = (url: string) => {
    try {
      new URL(url);
      return true;
    } catch {
      return false;
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const newErrors: string[] = [];
    
    urls.forEach((url, index) => {
      if (!url.trim()) {
        newErrors[index] = 'Please enter a URL';
      } else if (!validateUrl(url)) {
        newErrors[index] = 'Please enter a valid URL';
      }
    });
    
    setErrors(newErrors);
    
    if (newErrors.length === 0) {
      onCompare(urls);
    }
  };

  const updateUrl = (index: number, value: string) => {
    const newUrls = [...urls];
    newUrls[index] = value;
    setUrls(newUrls);
    
    // Clear error for this field
    const newErrors = [...errors];
    newErrors[index] = '';
    setErrors(newErrors);
  };

  const addUrl = () => {
    if (urls.length < 5) {
      setUrls([...urls, '']);
      setErrors([...errors, '']);
    }
  };

  const removeUrl = (index: number) => {
    if (urls.length > 2) {
      const newUrls = urls.filter((_, i) => i !== index);
      const newErrors = errors.filter((_, i) => i !== index);
      setUrls(newUrls);
      setErrors(newErrors);
    }
  };

  return (
    <div className="bg-white rounded-lg shadow-md p-6">
      <h2 className="text-xl font-semibold text-gray-900 mb-4">Enter URLs to Compare</h2>
      
      <form onSubmit={handleSubmit} className="space-y-4">
        {urls.map((url, index) => (
          <div key={index}>
            <div className="flex items-center space-x-2">
              <div className="flex-1">
                <label htmlFor={`url-${index}`} className="block text-sm font-medium text-gray-700 mb-1">
                  Website {index + 1}
                </label>
                <input
                  type="url"
                  id={`url-${index}`}
                  value={url}
                  onChange={(e) => updateUrl(index, e.target.value)}
                  placeholder="https://example.com"
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-indigo-500 focus:border-indigo-500 text-sm"
                  disabled={isLoading}
                />
              </div>
              {urls.length > 2 && (
                <button
                  type="button"
                  onClick={() => removeUrl(index)}
                  className="mt-6 w-8 h-8 bg-red-500 text-white rounded-full flex items-center justify-center hover:bg-red-600 transition-colors cursor-pointer"
                  disabled={isLoading}
                >
                  <i className="ri-close-line"></i>
                </button>
              )}
            </div>
            {errors[index] && <p className="text-red-500 text-sm mt-1">{errors[index]}</p>}
          </div>
        ))}
        
        {urls.length < 5 && (
          <button
            type="button"
            onClick={addUrl}
            className="w-full py-2 px-4 border-2 border-dashed border-gray-300 rounded-md text-gray-600 hover:border-indigo-500 hover:text-indigo-600 transition-colors cursor-pointer whitespace-nowrap"
            disabled={isLoading}
          >
            <i className="ri-add-line mr-2"></i>
            Add Another URL
          </button>
        )}
        
        <button
          type="submit"
          disabled={isLoading}
          className="w-full bg-indigo-600 text-white py-2 px-4 rounded-md hover:bg-indigo-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors font-medium whitespace-nowrap cursor-pointer"
        >
          {isLoading ? (
            <div className="flex items-center justify-center">
              <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
              Comparing...
            </div>
          ) : (
            'Compare Websites'
          )}
        </button>
      </form>
      
      <div className="mt-6 p-4 bg-gray-50 rounded-md">
        <h3 className="font-medium text-gray-900 mb-2">Comparison includes:</h3>
        <ul className="text-sm text-gray-600 space-y-1">
          <li className="flex items-center">
            <i className="ri-check-line text-green-500 mr-2"></i>
            Side-by-side performance metrics
          </li>
          <li className="flex items-center">
            <i className="ri-check-line text-green-500 mr-2"></i>
            SEO score comparison
          </li>
          <li className="flex items-center">
            <i className="ri-check-line text-green-500 mr-2"></i>
            Accessibility evaluation
          </li>
          <li className="flex items-center">
            <i className="ri-check-line text-green-500 mr-2"></i>
            UX assessment comparison
          </li>
        </ul>
      </div>
    </div>
  );
}