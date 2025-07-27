'use client';

import { useState } from 'react';

interface ComparisonResultsProps {
  data: any;
  isLoading: boolean;
}

export default function ComparisonResults({ data, isLoading }: ComparisonResultsProps) {
  const [activeTab, setActiveTab] = useState('overview');

  if (isLoading) {
    return (
      <div className="bg-white rounded-lg shadow-md p-8">
        <div className="flex items-center justify-center">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-indigo-600 mr-3"></div>
          <span className="text-gray-600">Comparing websites...</span>
        </div>
      </div>
    );
  }

  if (!data) {
    return (
      <div className="bg-white rounded-lg shadow-md p-8">
        <div className="text-center text-gray-500">
          <i className="ri-git-compare-line text-4xl mb-4"></i>
          <p>Enter URLs to start the comparison</p>
        </div>
      </div>
    );
  }

  const tabs = [
    { id: 'overview', label: 'Overview', icon: 'ri-dashboard-line' },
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

  const getWinnerBadge = (isWinner: boolean) => {
    return isWinner ? (
      <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-green-100 text-green-800">
        <i className="ri-trophy-line mr-1"></i>
        Winner
      </span>
    ) : null;
  };

  return (
    <div className="space-y-6">
      {/* Winner Summary */}
      <div className="bg-white rounded-lg shadow-md p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Overall Winner</h3>
        <div className="bg-green-50 p-4 rounded-lg">
          <div className="flex items-center">
            <i className="ri-trophy-line text-green-600 text-2xl mr-3"></i>
            <div>
              <div className="font-medium text-green-900">{data.winner.overall}</div>
              <div className="text-sm text-green-700">Best overall performance across all metrics</div>
            </div>
          </div>
        </div>
      </div>

      {/* Detailed Comparison */}
      <div className="bg-white rounded-lg shadow-md">
        <div className="border-b border-gray-200">
          <div className="flex space-x-8 px-6 overflow-x-auto">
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
          {activeTab === 'overview' && (
            <div className="space-y-6">
              <div className="grid gap-4">
                {data.urls.map((url: string, index: number) => (
                  <div key={index} className="bg-gray-50 p-4 rounded-lg">
                    <div className="flex items-center justify-between mb-3">
                      <h4 className="font-medium text-gray-900">{url}</h4>
                      {data.winner.overall === url && getWinnerBadge(true)}
                    </div>
                    <div className="grid grid-cols-4 gap-4 text-center">
                      <div>
                        <div className={`text-2xl font-bold ${getScoreColor(data.comparison.performance[index].score)}`}>
                          {data.comparison.performance[index].score}
                        </div>
                        <div className="text-xs text-gray-600">Performance</div>
                      </div>
                      <div>
                        <div className={`text-2xl font-bold ${getScoreColor(data.comparison.seo[index].score)}`}>
                          {data.comparison.seo[index].score}
                        </div>
                        <div className="text-xs text-gray-600">SEO</div>
                      </div>
                      <div>
                        <div className={`text-2xl font-bold ${getScoreColor(data.comparison.accessibility[index].score)}`}>
                          {data.comparison.accessibility[index].score}
                        </div>
                        <div className="text-xs text-gray-600">Accessibility</div>
                      </div>
                      <div>
                        <div className={`text-2xl font-bold ${getScoreColor(data.comparison.ux[index].score)}`}>
                          {data.comparison.ux[index].score}
                        </div>
                        <div className="text-xs text-gray-600">UX</div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === 'performance' && (
            <div className="space-y-6">
              <div className="flex items-center justify-between">
                <h3 className="text-lg font-semibold text-gray-900">Performance Comparison</h3>
                {getWinnerBadge(true)} <span className="text-sm text-gray-600">{data.winner.performance}</span>
              </div>
              
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b">
                      <th className="text-left py-2">Website</th>
                      <th className="text-center py-2">Score</th>
                      <th className="text-center py-2">FCP</th>
                      <th className="text-center py-2">LCP</th>
                      <th className="text-center py-2">CLS</th>
                    </tr>
                  </thead>
                  <tbody>
                    {data.comparison.performance.map((site: any, index: number) => (
                      <tr key={index} className="border-b">
                        <td className="py-3">
                          <div className="flex items-center">
                            <span className="truncate max-w-xs">{site.url}</span>
                            {data.winner.performance === site.url && (
                              <i className="ri-trophy-line text-green-600 ml-2"></i>
                            )}
                          </div>
                        </td>
                        <td className="text-center py-3">
                          <span className={`font-bold ${getScoreColor(site.score)}`}>{site.score}</span>
                        </td>
                        <td className="text-center py-3">{site.fcp}s</td>
                        <td className="text-center py-3">{site.lcp}s</td>
                        <td className="text-center py-3">{site.cls}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {activeTab === 'seo' && (
            <div className="space-y-6">
              <div className="flex items-center justify-between">
                <h3 className="text-lg font-semibold text-gray-900">SEO Comparison</h3>
                {getWinnerBadge(true)} <span className="text-sm text-gray-600">{data.winner.seo}</span>
              </div>
              
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b">
                      <th className="text-left py-2">Website</th>
                      <th className="text-center py-2">Score</th>
                      <th className="text-center py-2">Title Tags</th>
                      <th className="text-center py-2">Meta Descriptions</th>
                      <th className="text-center py-2">H1 Tags</th>
                    </tr>
                  </thead>
                  <tbody>
                    {data.comparison.seo.map((site: any, index: number) => (
                      <tr key={index} className="border-b">
                        <td className="py-3">
                          <div className="flex items-center">
                            <span className="truncate max-w-xs">{site.url}</span>
                            {data.winner.seo === site.url && (
                              <i className="ri-trophy-line text-green-600 ml-2"></i>
                            )}
                          </div>
                        </td>
                        <td className="text-center py-3">
                          <span className={`font-bold ${getScoreColor(site.score)}`}>{site.score}</span>
                        </td>
                        <td className="text-center py-3">
                          <span className={`px-2 py-1 rounded text-xs ${
                            site.title === 'Excellent' ? 'bg-green-100 text-green-800' :
                            site.title === 'Good' ? 'bg-yellow-100 text-yellow-800' :
                            'bg-red-100 text-red-800'
                          }`}>
                            {site.title}
                          </span>
                        </td>
                        <td className="text-center py-3">
                          <span className={`px-2 py-1 rounded text-xs ${
                            site.meta === 'Excellent' ? 'bg-green-100 text-green-800' :
                            site.meta === 'Good' ? 'bg-yellow-100 text-yellow-800' :
                            'bg-red-100 text-red-800'
                          }`}>
                            {site.meta}
                          </span>
                        </td>
                        <td className="text-center py-3">
                          <span className={`px-2 py-1 rounded text-xs ${
                            site.h1 === 'Excellent' ? 'bg-green-100 text-green-800' :
                            site.h1 === 'Good' ? 'bg-yellow-100 text-yellow-800' :
                            'bg-red-100 text-red-800'
                          }`}>
                            {site.h1}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {activeTab === 'accessibility' && (
            <div className="space-y-6">
              <div className="flex items-center justify-between">
                <h3 className="text-lg font-semibold text-gray-900">Accessibility Comparison</h3>
                {getWinnerBadge(true)} <span className="text-sm text-gray-600">{data.winner.accessibility}</span>
              </div>
              
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b">
                      <th className="text-left py-2">Website</th>
                      <th className="text-center py-2">Score</th>
                      <th className="text-center py-2">Contrast</th>
                      <th className="text-center py-2">ARIA</th>
                      <th className="text-center py-2">Keyboard</th>
                    </tr>
                  </thead>
                  <tbody>
                    {data.comparison.accessibility.map((site: any, index: number) => (
                      <tr key={index} className="border-b">
                        <td className="py-3">
                          <div className="flex items-center">
                            <span className="truncate max-w-xs">{site.url}</span>
                            {data.winner.accessibility === site.url && (
                              <i className="ri-trophy-line text-green-600 ml-2"></i>
                            )}
                          </div>
                        </td>
                        <td className="text-center py-3">
                          <span className={`font-bold ${getScoreColor(site.score)}`}>{site.score}</span>
                        </td>
                        <td className="text-center py-3">
                          <span className={`px-2 py-1 rounded text-xs ${
                            site.contrast === 'Good' ? 'bg-green-100 text-green-800' :
                            site.contrast === 'Fair' ? 'bg-yellow-100 text-yellow-800' :
                            'bg-red-100 text-red-800'
                          }`}>
                            {site.contrast}
                          </span>
                        </td>
                        <td className="text-center py-3">
                          <span className={`px-2 py-1 rounded text-xs ${
                            site.aria === 'Good' ? 'bg-green-100 text-green-800' :
                            site.aria === 'Fair' ? 'bg-yellow-100 text-yellow-800' :
                            'bg-red-100 text-red-800'
                          }`}>
                            {site.aria}
                          </span>
                        </td>
                        <td className="text-center py-3">
                          <span className={`px-2 py-1 rounded text-xs ${
                            site.keyboard === 'Good' ? 'bg-green-100 text-green-800' :
                            site.keyboard === 'Fair' ? 'bg-yellow-100 text-yellow-800' :
                            'bg-red-100 text-red-800'
                          }`}>
                            {site.keyboard}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {activeTab === 'ux' && (
            <div className="space-y-6">
              <div className="flex items-center justify-between">
                <h3 className="text-lg font-semibold text-gray-900">User Experience Comparison</h3>
                {getWinnerBadge(true)} <span className="text-sm text-gray-600">{data.winner.ux}</span>
              </div>
              
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b">
                      <th className="text-left py-2">Website</th>
                      <th className="text-center py-2">Score</th>
                      <th className="text-center py-2">Mobile</th>
                      <th className="text-center py-2">Responsive</th>
                      <th className="text-center py-2">Navigation</th>
                    </tr>
                  </thead>
                  <tbody>
                    {data.comparison.ux.map((site: any, index: number) => (
                      <tr key={index} className="border-b">
                        <td className="py-3">
                          <div className="flex items-center">
                            <span className="truncate max-w-xs">{site.url}</span>
                            {data.winner.ux === site.url && (
                              <i className="ri-trophy-line text-green-600 ml-2"></i>
                            )}
                          </div>
                        </td>
                        <td className="text-center py-3">
                          <span className={`font-bold ${getScoreColor(site.score)}`}>{site.score}</span>
                        </td>
                        <td className="text-center py-3">
                          <i className={`${site.mobile ? 'ri-check-line text-green-600' : 'ri-close-line text-red-600'}`}></i>
                        </td>
                        <td className="text-center py-3">
                          <i className={`${site.responsive ? 'ri-check-line text-green-600' : 'ri-close-line text-red-600'}`}></i>
                        </td>
                        <td className="text-center py-3">
                          <span className={`px-2 py-1 rounded text-xs ${
                            site.navigation === 'Good' ? 'bg-green-100 text-green-800' :
                            site.navigation === 'Fair' ? 'bg-yellow-100 text-yellow-800' :
                            'bg-red-100 text-red-800'
                          }`}>
                            {site.navigation}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}