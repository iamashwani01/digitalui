'use client';

interface ScoreCardProps {
  title: string;
  score: number;
  icon: string;
  color: string;
}

export default function ScoreCard({ title, score, icon, color }: ScoreCardProps) {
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

  const getBgColor = (color: string) => {
    switch (color) {
      case 'blue': return 'bg-blue-500';
      case 'green': return 'bg-green-500';
      case 'purple': return 'bg-purple-500';
      case 'orange': return 'bg-orange-500';
      default: return 'bg-gray-500';
    }
  };

  return (
    <div className="bg-white rounded-lg shadow-md p-6">
      <div className="flex items-center justify-between mb-4">
        <div className={`w-12 h-12 ${getBgColor(color)} rounded-full flex items-center justify-center`}>
          <i className={`${icon} text-white text-xl`}></i>
        </div>
        <div className={`text-2xl font-bold ${getScoreColor(score)}`}>
          {score}
        </div>
      </div>
      <div className="text-sm text-gray-600 mb-2">{title}</div>
      <div className="w-full bg-gray-200 rounded-full h-2">
        <div 
          className={`h-2 rounded-full ${getScoreBg(score)} ${getScoreColor(score).replace('text-', 'bg-')}`}
          style={{ width: `${score}%` }}
        ></div>
      </div>
    </div>
  );
}