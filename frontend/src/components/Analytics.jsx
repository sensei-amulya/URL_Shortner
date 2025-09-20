import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { BarChart3, Eye, Calendar, ArrowLeft, AlertCircle, ExternalLink, TrendingUp, Clock, Globe, Zap, Users, MousePointer } from 'lucide-react';
const Analytics = ({ shortId = 'abc123', onBackToHome }) => {
  const navigate = useNavigate();
  const [analytics, setAnalytics] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [selectedTimeFrame, setSelectedTimeFrame] = useState('7days');

  useEffect(() => {
    fetchAnalytics();
  }, [shortId]);

  const fetchAnalytics = async () => {
    try {
      setLoading(true);
      setError('');
      // Simulated API call with mock data
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      const mockData = {
        totalClicks: 247,
        analytics: Array.from({ length: 15 }, (_, i) => ({
          timestamp: Date.now() - (i * 24 * 60 * 60 * 1000) + Math.random() * 24 * 60 * 60 * 1000,
        })),
        uniqueVisitors: 189,
        averageClicksPerDay: 35,
        topCountries: [
          { country: 'United States', clicks: 89, flag: '🇺🇸' },
          { country: 'United Kingdom', clicks: 67, flag: '🇬🇧' },
          { country: 'Canada', clicks: 34, flag: '🇨🇦' },
          { country: 'Germany', clicks: 28, flag: '🇩🇪' },
          { country: 'France', clicks: 19, flag: '🇫🇷' },
        ],
        devices: [
          { type: 'Mobile', percentage: 68, icon: '📱' },
          { type: 'Desktop', percentage: 28, icon: '💻' },
          { type: 'Tablet', percentage: 4, icon: '📊' }
        ]
      };
      
      setAnalytics(mockData);
    } catch  {
      setError('Failed to fetch analytics');
    } finally {
      setLoading(false);
    }
  };

  const formatDate = (timestamp) => {
    return new Date(timestamp).toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const getClicksByDate = () => {
    if (!analytics?.analytics) return {};
    
    const clicksByDate = {};
    analytics.analytics.forEach(click => {
      const date = new Date(click.timestamp).toLocaleDateString();
      clicksByDate[date] = (clicksByDate[date] || 0) + 1;
    });
    
    return clicksByDate;
  };

  const getClicksByHour = () => {
    if (!analytics?.analytics) return {};
    
    const clicksByHour = {};
    analytics.analytics.forEach(click => {
      const hour = new Date(click.timestamp).getHours();
      clicksByHour[hour] = (clicksByHour[hour] || 0) + 1;
    });
    
    return clicksByHour;
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-purple-50 via-blue-50 to-indigo-100 p-4">
        <div className="max-w-6xl mx-auto">
          <div className="bg-white/90 backdrop-blur-sm rounded-3xl shadow-2xl p-8 border border-white/20">
            <div className="flex items-center justify-center py-20">
              <div className="text-center">
                <div className="animate-spin rounded-full h-16 w-16 border-4 border-blue-600 border-t-transparent mx-auto mb-4"></div>
                <div className="text-xl font-semibold text-gray-700 mb-2">Loading Analytics...</div>
                <div className="text-gray-500">Gathering insights for your short link</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-purple-50 via-blue-50 to-indigo-100 p-4">
        <div className="max-w-6xl mx-auto">
          <div className="bg-white/90 backdrop-blur-sm rounded-3xl shadow-2xl p-8 border border-white/20">
            <div className="text-center py-20">
              <AlertCircle className="h-16 w-16 text-red-500 mx-auto mb-4" />
              <h2 className="text-2xl font-bold text-red-600 mb-2">Error Loading Analytics</h2>
              <p className="text-gray-600 mb-6">{error}</p>
              <div className="flex justify-center space-x-4">
                <button
                  onClick={fetchAnalytics}
                  className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-xl font-medium transition-all duration-200 transform hover:scale-105"
                >
                  Try Again
                </button>
                <button
                  onClick={onBackToHome || (() => window.history.back())}
                  className="bg-gray-500 hover:bg-gray-600 text-white px-6 py-3 rounded-xl font-medium transition-all duration-200 transform hover:scale-105 flex items-center space-x-2"
                >
                  <ArrowLeft className="h-4 w-4" />
                  <span>Back Home</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  const clicksByDate = getClicksByDate();
  const clicksByHour = getClicksByHour();

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-blue-50 to-indigo-100 p-4">
      {/* Floating Background Elements */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-purple-200 rounded-full mix-blend-multiply filter blur-xl opacity-30 animate-pulse"></div>
        <div className="absolute top-3/4 right-1/4 w-80 h-80 bg-blue-200 rounded-full mix-blend-multiply filter blur-xl opacity-30 animate-pulse animation-delay-2000"></div>
      </div>

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Header */}
        <div className="bg-white/90 backdrop-blur-sm rounded-3xl shadow-2xl p-8 border border-white/20 mb-8">
          <div className="flex flex-col md:flex-row items-center justify-between">
            <div className="flex items-center space-x-4 mb-4 md:mb-0">
              <div className="w-16 h-16 bg-gradient-to-r from-blue-600 to-purple-600 rounded-2xl flex items-center justify-center">
                <BarChart3 className="h-8 w-8 text-white" />
              </div>
              <div>
                <h1 className="text-3xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                  Analytics Dashboard
                </h1>
                <p className="text-gray-600 font-mono">Short ID: {shortId}</p>
              </div>
            </div>
            <button
              onClick={() => navigate('/')}
              className="bg-gray-500 hover:bg-gray-600 text-white px-6 py-3 rounded-xl font-medium transition-all duration-200 transform hover:scale-105 flex items-center space-x-2"
            >
              <ArrowLeft className="h-4 w-4" />
              <span>Back Home</span>
            </button>
          </div>

          {/* Time Frame Selector */}
          <div className="mt-6 flex flex-wrap gap-2">
            {[
              { value: '24h', label: '24 Hours' },
              { value: '7days', label: '7 Days' },
              { value: '30days', label: '30 Days' },
              { value: 'all', label: 'All Time' }
            ].map((timeFrame) => (
              <button
                key={timeFrame.value}
                onClick={() => setSelectedTimeFrame(timeFrame.value)}
                className={`px-4 py-2 rounded-lg font-medium transition-all duration-200 ${
                  selectedTimeFrame === timeFrame.value
                    ? 'bg-gradient-to-r from-blue-600 to-purple-600 text-white shadow-lg transform scale-105'
                    : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                }`}
              >
                {timeFrame.label}
              </button>
            ))}
          </div>
        </div>

        {/* Stats Overview */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {[
            {
              icon: MousePointer,
              label: 'Total Clicks',
              value: analytics?.totalClicks || 0,
              color: 'blue',
              suffix: '',
              trend: '+12%'
            },
            {
              icon: Users,
              label: 'Unique Visitors',
              value: analytics?.uniqueVisitors || 0,
              color: 'green',
              suffix: '',
              trend: '+8%'
            },
            {
              icon: TrendingUp,
              label: 'Avg. Daily Clicks',
              value: analytics?.averageClicksPerDay || 0,
              color: 'purple',
              suffix: '',
              trend: '+15%'
            },
            {
              icon: Globe,
              label: 'Countries',
              value: analytics?.topCountries?.length || 0,
              color: 'orange',
              suffix: '',
              trend: '+3%'
            }
          ].map((stat, index) => (
            <div key={index} className="bg-white/90 backdrop-blur-sm rounded-2xl p-6 border border-white/20 shadow-lg hover:shadow-xl transition-all duration-200 transform hover:scale-105">
              <div className="flex items-center justify-between mb-4">
                <div className={`w-12 h-12 bg-${stat.color}-100 rounded-xl flex items-center justify-center`}>
                  <stat.icon className={`h-6 w-6 text-${stat.color}-600`} />
                </div>
                <div className="text-right">
                  <div className="text-xs text-green-600 font-medium">{stat.trend}</div>
                </div>
              </div>
              <div>
                <p className="text-sm text-gray-600 mb-1">{stat.label}</p>
                <p className="text-3xl font-bold text-gray-800">{stat.value.toLocaleString()}{stat.suffix}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Charts Row */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
          {/* Clicks by Date Chart */}
          <div className="bg-white/90 backdrop-blur-sm rounded-2xl p-6 border border-white/20 shadow-lg">
            <div className="flex items-center space-x-3 mb-6">
              <Calendar className="h-6 w-6 text-blue-600" />
              <h3 className="text-xl font-bold text-gray-800">Daily Clicks</h3>
            </div>
            {Object.keys(clicksByDate).length > 0 ? (
              <div className="space-y-3">
                {Object.entries(clicksByDate)
                  .sort(([a], [b]) => new Date(a) - new Date(b))
                  .map(([date, count]) => (
                  <div key={date} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg hover:bg-blue-50 transition-colors duration-200">
                    <span className="font-medium text-gray-700">{date}</span>
                    <div className="flex items-center space-x-3">
                      <div className="flex-1 bg-gray-200 rounded-full h-2 w-20">
                        <div 
                          className="bg-gradient-to-r from-blue-600 to-purple-600 h-2 rounded-full transition-all duration-300"
                          style={{ 
                            width: `${(count / Math.max(...Object.values(clicksByDate))) * 100}%`
                          }}
                        ></div>
                      </div>
                      <span className="font-bold text-gray-800 w-8 text-right">{count}</span>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center py-8">
                <Calendar className="h-12 w-12 text-gray-300 mx-auto mb-3" />
                <p className="text-gray-500">No click data available</p>
              </div>
            )}
          </div>

          {/* Clicks by Hour Chart */}
          <div className="bg-white/90 backdrop-blur-sm rounded-2xl p-6 border border-white/20 shadow-lg">
            <div className="flex items-center space-x-3 mb-6">
              <Clock className="h-6 w-6 text-green-600" />
              <h3 className="text-xl font-bold text-gray-800">Hourly Distribution</h3>
            </div>
            {Object.keys(clicksByHour).length > 0 ? (
              <div className="space-y-2">
                {Array.from({ length: 24 }, (_, i) => i)
                  .filter(hour => clicksByHour[hour])
                  .map(hour => (
                  <div key={hour} className="flex items-center justify-between p-2 hover:bg-green-50 rounded-lg transition-colors duration-200">
                    <span className="text-sm font-medium text-gray-600">{hour}:00</span>
                    <div className="flex items-center space-x-2">
                      <div className="bg-gray-200 rounded-full h-2 w-16">
                        <div 
                          className="bg-gradient-to-r from-green-500 to-emerald-500 h-2 rounded-full transition-all duration-300"
                          style={{ 
                            width: `${(clicksByHour[hour] / Math.max(...Object.values(clicksByHour))) * 100}%`
                          }}
                        ></div>
                      </div>
                      <span className="text-sm font-bold text-gray-800 w-6 text-right">{clicksByHour[hour]}</span>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center py-8">
                <Clock className="h-12 w-12 text-gray-300 mx-auto mb-3" />
                <p className="text-gray-500">No hourly data available</p>
              </div>
            )}
          </div>
        </div>

        {/* Bottom Row */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-8">
          {/* Top Countries */}
          <div className="bg-white/90 backdrop-blur-sm rounded-2xl p-6 border border-white/20 shadow-lg">
            <div className="flex items-center space-x-3 mb-6">
              <Globe className="h-6 w-6 text-purple-600" />
              <h3 className="text-xl font-bold text-gray-800">Top Countries</h3>
            </div>
            <div className="space-y-3">
              {analytics?.topCountries?.map((country, index) => (
                <div key={index} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg hover:bg-purple-50 transition-colors duration-200">
                  <div className="flex items-center space-x-3">
                    <span className="text-2xl">{country.flag}</span>
                    <span className="font-medium text-gray-700">{country.country}</span>
                  </div>
                  <span className="font-bold text-purple-600">{country.clicks}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Device Types */}
          <div className="bg-white/90 backdrop-blur-sm rounded-2xl p-6 border border-white/20 shadow-lg">
            <div className="flex items-center space-x-3 mb-6">
              <BarChart3 className="h-6 w-6 text-orange-600" />
              <h3 className="text-xl font-bold text-gray-800">Devices</h3>
            </div>
            <div className="space-y-4">
              {analytics?.devices?.map((device, index) => (
                <div key={index} className="p-3 bg-gray-50 rounded-lg hover:bg-orange-50 transition-colors duration-200">
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center space-x-2">
                      <span className="text-xl">{device.icon}</span>
                      <span className="font-medium text-gray-700">{device.type}</span>
                    </div>
                    <span className="font-bold text-orange-600">{device.percentage}%</span>
                  </div>
                  <div className="bg-gray-200 rounded-full h-2">
                    <div 
                      className="bg-gradient-to-r from-orange-500 to-red-500 h-2 rounded-full transition-all duration-500"
                      style={{ width: `${device.percentage}%` }}
                    ></div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Quick Actions */}
          <div className="bg-white/90 backdrop-blur-sm rounded-2xl p-6 border border-white/20 shadow-lg">
            <div className="flex items-center space-x-3 mb-6">
              <Zap className="h-6 w-6 text-blue-600" />
              <h3 className="text-xl font-bold text-gray-800">Quick Actions</h3>
            </div>
            <div className="space-y-3">
              <a
                href={`http://localhost:8002/${shortId}`}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white py-3 px-4 rounded-xl font-medium transition-all duration-200 transform hover:scale-105 flex items-center justify-center space-x-2"
              >
                <ExternalLink className="h-4 w-4" />
                <span>Test Short URL</span>
              </a>
              <button className="w-full bg-green-600 hover:bg-green-700 text-white py-3 px-4 rounded-xl font-medium transition-all duration-200 transform hover:scale-105">
                📊 Export Data
              </button>
              <button className="w-full bg-orange-500 hover:bg-orange-600 text-white py-3 px-4 rounded-xl font-medium transition-all duration-200 transform hover:scale-105">
                🔄 Refresh Data
              </button>
            </div>
          </div>
        </div>

        {/* Recent Activity */}
        <div className="bg-white/90 backdrop-blur-sm rounded-2xl p-6 border border-white/20 shadow-lg mb-8">
          <div className="flex items-center space-x-3 mb-6">
            <Eye className="h-6 w-6 text-indigo-600" />
            <h3 className="text-xl font-bold text-gray-800">Recent Activity</h3>
          </div>
          
          {analytics?.analytics && analytics.analytics.length > 0 ? (
            <div className="space-y-3 max-h-64 overflow-y-auto">
              {analytics.analytics
                .sort((a, b) => b.timestamp - a.timestamp)
                .slice(0, 10)
                .map((click, index) => (
                <div key={index} className="flex items-center justify-between p-4 bg-gradient-to-r from-indigo-50 to-purple-50 rounded-xl border border-indigo-100 hover:shadow-md transition-all duration-200">
                  <div className="flex items-center space-x-4">
                    <div className="w-8 h-8 bg-gradient-to-r from-indigo-600 to-purple-600 rounded-full flex items-center justify-center text-white font-bold text-sm">
                      {analytics.analytics.length - index}
                    </div>
                    <div>
                      <p className="font-medium text-gray-800">Click Event</p>
                      <p className="text-sm text-gray-500">{formatDate(click.timestamp)}</p>
                    </div>
                  </div>
                  <div className="flex items-center space-x-2">
                    <div className="w-3 h-3 bg-green-400 rounded-full animate-pulse"></div>
                    <span className="text-sm font-medium text-green-600">Active</span>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-12">
              <Eye className="h-16 w-16 text-gray-300 mx-auto mb-4" />
              <h4 className="text-lg font-semibold text-gray-500 mb-2">No Activity Yet</h4>
              <p className="text-gray-400">Clicks will appear here as they happen</p>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="text-center pb-8">
          <p className="text-gray-500 flex items-center justify-center space-x-2">
            <span>Powered by</span>
            <Zap className="h-4 w-4 text-yellow-500" />
            <span>Lightning Analytics</span>
          </p>
        </div>
      </div>
    </div>
    )};
    
  export default Analytics;