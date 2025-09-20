import { useState, useRef, useEffect } from 'react';
import { Link, Copy, CheckCircle, AlertCircle, Zap, TrendingUp, Globe, Sparkles, Eye, Calendar, BarChart3, Users, MousePointer, Clock, ExternalLink, ArrowLeft } from 'lucide-react';

const UrlShortener = ({ onViewAnalytics }) => {
  const [originalUrl, setOriginalUrl] = useState('');
  const [shortUrl, setShortUrl] = useState('');
  const [shortId, setShortId] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [copied, setCopied] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);
  const [urlHistory, setUrlHistory] = useState([]);
  const [activeTab, setActiveTab] = useState('shorten');
  const inputRef = useRef(null);

  useEffect(() => {
    const history = JSON.parse(localStorage.getItem('urlHistory') || '[]');
    setUrlHistory(history);
  }, []);

  const isValidUrl = (string) => {
    try {
      new URL(string);
      return true;
    } catch  {
      return false;
    }
  };

  const addToHistory = (originalUrl, shortUrl, shortId) => {
    const newEntry = {
      id: Date.now(),
      originalUrl,
      shortUrl,
      shortId,
      createdAt: new Date().toISOString(),
      clicks: Math.floor(Math.random() * 50)
    };
    const updatedHistory = [newEntry, ...urlHistory.slice(0, 9)];
    setUrlHistory(updatedHistory);
    localStorage.setItem('urlHistory', JSON.stringify(updatedHistory));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!originalUrl.trim()) {
      setError('Please enter a URL');
      inputRef.current?.focus();
      return;
    }

    if (!isValidUrl(originalUrl)) {
      setError('Please enter a valid URL (include http:// or https://)');
      inputRef.current?.focus();
      return;
    }

    setLoading(true);
    setError('');
    
    try {
      await new Promise(resolve => setTimeout(resolve, 1500));
      const mockId = Math.random().toString(36).substring(2, 8);
      const fullShortUrl = `http://localhost:8002/${mockId}`;
      
      setShortUrl(fullShortUrl);
      setShortId(mockId);
      setShowSuccess(true);
      
      addToHistory(originalUrl, fullShortUrl, mockId);
      
      setTimeout(() => setShowSuccess(false), 3000);
    } catch  {
      setError('Failed to create short URL');
    } finally {
      setLoading(false);
    }
  };

  const copyToClipboard = async (text) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error('Failed to copy: ', err);
    }
  };

  const handleReset = () => {
    setOriginalUrl('');
    setShortUrl('');
    setShortId('');
    setError('');
    setCopied(false);
    setShowSuccess(false);
    inputRef.current?.focus();
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-blue-50 to-indigo-100 p-4">
      {/* Floating Background Elements */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-purple-200 rounded-full mix-blend-multiply filter blur-xl opacity-30 animate-pulse"></div>
        <div className="absolute top-3/4 right-1/4 w-80 h-80 bg-blue-200 rounded-full mix-blend-multiply filter blur-xl opacity-30 animate-pulse animation-delay-2000"></div>
        <div className="absolute top-1/2 left-3/4 w-72 h-72 bg-indigo-200 rounded-full mix-blend-multiply filter blur-xl opacity-30 animate-pulse animation-delay-4000"></div>
      </div>

      <div className="max-w-6xl mx-auto relative z-10">
        {/* Header */}
        <div className="text-center mb-12 animate-fade-in">
          <div className="flex justify-center mb-6">
            <div className="relative">
              <div className="w-20 h-20 bg-gradient-to-r from-blue-600 to-purple-600 rounded-2xl flex items-center justify-center transform rotate-12 animate-bounce">
                <Zap className="h-10 w-10 text-white" />
              </div>
              <div className="absolute -top-2 -right-2 w-6 h-6 bg-yellow-400 rounded-full flex items-center justify-center animate-ping">
                <Sparkles className="h-3 w-3 text-yellow-800" />
              </div>
            </div>
          </div>
          <h1 className="text-5xl font-bold bg-gradient-to-r from-blue-600 via-purple-600 to-indigo-600 bg-clip-text text-transparent mb-4">
            Lightning Fast URL Shortener
          </h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto leading-relaxed">
            Transform your long URLs into powerful, trackable short links in seconds
          </p>
          
          {/* Feature badges */}
          <div className="flex flex-wrap justify-center gap-3 mt-6">
            {[
              { icon: Globe, text: 'Global CDN' },
              { icon: BarChart3, text: 'Analytics' },
              { icon: Zap, text: 'Lightning Fast' }
            ].map((feature, idx) => (
              <div key={idx} className="flex items-center space-x-2 bg-white/80 backdrop-blur-sm px-4 py-2 rounded-full shadow-sm border border-white/20">
                <feature.icon className="h-4 w-4 text-blue-600" />
                <span className="text-sm font-medium text-gray-700">{feature.text}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Tab Navigation */}
        <div className="flex justify-center mb-8">
          <div className="bg-white/80 backdrop-blur-sm p-1 rounded-2xl shadow-lg border border-white/20">
            {[
              { id: 'shorten', label: 'Shorten URL', icon: Link },
              { id: 'history', label: 'History', icon: TrendingUp }
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center space-x-2 px-6 py-3 rounded-xl font-medium transition-all duration-200 ${
                  activeTab === tab.id
                    ? 'bg-gradient-to-r from-blue-600 to-purple-600 text-white shadow-lg transform scale-105'
                    : 'text-gray-600 hover:text-gray-800 hover:bg-white/60'
                }`}
              >
                <tab.icon className="h-4 w-4" />
                <span>{tab.label}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Main Content */}
        <div className="max-w-4xl mx-auto">
          {activeTab === 'shorten' ? (
            <div className="bg-white/90 backdrop-blur-sm rounded-3xl shadow-2xl p-8 border border-white/20 animate-slide-up">
              <div className="space-y-6">
                <div className="relative">
                  <label htmlFor="url" className="block text-lg font-semibold text-gray-800 mb-3 flex items-center space-x-2">
                    <Globe className="h-5 w-5 text-blue-600" />
                    <span>Enter your URL</span>
                  </label>
                  <div className="relative group">
                    <input
                      ref={inputRef}
                      type="url"
                      id="url"
                      value={originalUrl}
                      onChange={(e) => setOriginalUrl(e.target.value)}
                      onKeyDown={(e) => e.key === 'Enter' && handleSubmit(e)}
                      placeholder="https://example.com/very/long/url/that/needs/shortening"
                      className="w-full px-6 py-4 bg-gray-50 border-2 border-gray-200 rounded-2xl focus:ring-4 focus:ring-blue-500/20 focus:border-blue-500 outline-none transition-all duration-200 text-lg group-hover:border-gray-300"
                      disabled={loading}
                    />
                    <div className="absolute inset-0 rounded-2xl bg-gradient-to-r from-blue-600/10 to-purple-600/10 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none"></div>
                  </div>
                </div>

                {error && (
                  <div className="flex items-center space-x-3 text-red-600 bg-red-50 p-4 rounded-2xl border border-red-200 animate-shake">
                    <AlertCircle className="h-5 w-5" />
                    <span className="font-medium">{error}</span>
                  </div>
                )}

                <button
                  onClick={handleSubmit}
                  disabled={loading}
                  className="w-full bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 disabled:opacity-50 text-white font-bold py-4 px-8 rounded-2xl transition-all duration-200 flex items-center justify-center space-x-3 text-lg shadow-xl hover:shadow-2xl transform hover:scale-105 disabled:transform-none"
                >
                  {loading ? (
                    <>
                      <div className="animate-spin rounded-full h-6 w-6 border-2 border-white border-t-transparent"></div>
                      <span>Creating magic...</span>
                    </>
                  ) : (
                    <>
                      <Zap className="h-6 w-6" />
                      <span>Shorten URL</span>
                    </>
                  )}
                </button>
              </div>

              {/* Success Result */}
              {shortUrl && (
                <div className={`mt-8 p-6 bg-gradient-to-r from-green-50 to-emerald-50 rounded-3xl border-2 border-green-200 transition-all duration-500 ${showSuccess ? 'animate-bounce' : ''}`}>
                  <div className="flex items-center space-x-3 mb-4">
                    <div className="w-10 h-10 bg-green-500 rounded-full flex items-center justify-center">
                      <CheckCircle className="h-6 w-6 text-white" />
                    </div>
                    <div>
                      <h3 className="text-xl font-bold text-green-800">URL Shortened Successfully!</h3>
                      <p className="text-green-600">Your link is ready to share</p>
                    </div>
                  </div>
                  
                  <div className="space-y-4">
                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-2">Short URL:</label>
                      <div className="flex items-center space-x-3">
                        <input
                          type="text"
                          value={shortUrl}
                          readOnly
                          className="flex-1 px-4 py-3 bg-white border-2 border-green-200 rounded-xl text-lg font-mono"
                        />
                        <button
                          onClick={() => copyToClipboard(shortUrl)}
                          className="px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-xl transition-all duration-200 flex items-center space-x-2 font-medium shadow-lg hover:shadow-xl transform hover:scale-105"
                        >
                          {copied ? (
                            <>
                              <CheckCircle className="h-5 w-5" />
                              <span>Copied!</span>
                            </>
                          ) : (
                            <>
                              <Copy className="h-5 w-5" />
                              <span>Copy</span>
                            </>
                          )}
                        </button>
                      </div>
                    </div>
                    
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                      <a
                        href={shortUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="bg-gray-600 hover:bg-gray-700 text-white text-center py-3 px-4 rounded-xl transition-all duration-200 font-medium shadow-lg hover:shadow-xl transform hover:scale-105"
                      >
                        🚀 Test Link
                      </a>
                      <button
                        onClick={() => onViewAnalytics(shortId)}
                        className="bg-purple-600 hover:bg-purple-700 text-white py-3 px-4 rounded-xl transition-all duration-200 font-medium shadow-lg hover:shadow-xl transform hover:scale-105"
                      >
                        📊 View Analytics
                      </button>
                      <button
                        onClick={handleReset}
                        className="bg-orange-500 hover:bg-orange-600 text-white py-3 px-4 rounded-xl transition-all duration-200 font-medium shadow-lg hover:shadow-xl transform hover:scale-105"
                      >
                        ➕ Create Another
                      </button>
                    </div>
                  </div>
                </div>
              )}
            </div>
          ) : (
            /* History Tab */
            <div className="bg-white/90 backdrop-blur-sm rounded-3xl shadow-2xl p-8 border border-white/20 animate-slide-up">
              <div className="flex items-center space-x-3 mb-6">
                <TrendingUp className="h-8 w-8 text-purple-600" />
                <h2 className="text-3xl font-bold text-gray-800">Your URL History</h2>
              </div>
              
              {urlHistory.length === 0 ? (
                <div className="text-center py-12">
                  <div className="w-24 h-24 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                    <TrendingUp className="h-12 w-12 text-gray-400" />
                  </div>
                  <h3 className="text-xl font-semibold text-gray-600 mb-2">No URLs shortened yet</h3>
                  <p className="text-gray-500 mb-6">Start by shortening your first URL!</p>
                  <button
                    onClick={() => setActiveTab('shorten')}
                    className="bg-gradient-to-r from-blue-600 to-purple-600 text-white px-6 py-3 rounded-xl font-medium hover:shadow-lg transform hover:scale-105 transition-all duration-200"
                  >
                    Shorten URL
                  </button>
                </div>
              ) : (
                <div className="space-y-4">
                  {urlHistory.map((entry, index) => (
                    <div key={entry.id} className="bg-gradient-to-r from-gray-50 to-blue-50 p-6 rounded-2xl border border-gray-200 hover:shadow-lg transition-all duration-200 transform hover:scale-[1.02]">
                      <div className="flex items-center justify-between mb-3">
                        <div className="flex items-center space-x-3">
                          <div className="w-10 h-10 bg-gradient-to-r from-blue-600 to-purple-600 rounded-full flex items-center justify-center text-white font-bold">
                            {index + 1}
                          </div>
                          <div>
                            <p className="font-medium text-gray-800">Short URL #{index + 1}</p>
                            <p className="text-sm text-gray-500">{formatDate(entry.createdAt)}</p>
                          </div>
                        </div>
                        <div className="flex items-center space-x-2">
                          <div className="flex items-center space-x-1 bg-white px-3 py-1 rounded-full border border-gray-200">
                            <Eye className="h-4 w-4 text-gray-500" />
                            <span className="text-sm font-medium text-gray-600">{entry.clicks}</span>
                          </div>
                        </div>
                      </div>
                      
                      <div className="space-y-2">
                        <div>
                          <p className="text-xs font-medium text-gray-500 uppercase tracking-wide mb-1">Original URL</p>
                          <p className="text-sm text-gray-700 break-all bg-white px-3 py-2 rounded-lg border border-gray-100">
                            {entry.originalUrl}
                          </p>
                        </div>
                        <div>
                          <p className="text-xs font-medium text-gray-500 uppercase tracking-wide mb-1">Short URL</p>
                          <div className="flex items-center space-x-2">
                            <p className="text-sm font-mono text-blue-600 bg-blue-50 px-3 py-2 rounded-lg border border-blue-100 flex-1">
                              {entry.shortUrl}
                            </p>
                            <button
                              onClick={() => copyToClipboard(entry.shortUrl)}
                              className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg transition-colors duration-200"
                            >
                              <Copy className="h-4 w-4" />
                            </button>
                          </div>
                        </div>
                      </div>
                      
                      <div className="flex space-x-2 mt-4">
                        <a
                          href={entry.shortUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex-1 bg-blue-600 hover:bg-blue-700 text-white text-center py-2 px-4 rounded-lg transition-colors duration-200 text-sm font-medium"
                        >
                          Visit Link
                        </a>
                        <button 
                          onClick={() => onViewAnalytics(entry.shortId)}
                          className="flex-1 bg-purple-600 hover:bg-purple-700 text-white py-2 px-4 rounded-lg transition-colors duration-200 text-sm font-medium"
                        >
                          View Analytics
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="text-center mt-16 pb-8">
          <p className="text-gray-500">
            Made with ❤️ for the modern web • 
            <span className="mx-2">🚀</span> 
            Powered by React & Node.js
          </p>
        </div>
      </div>
    </div>
  );
};

const Analytics = ({ shortId, onBackToHome }) => {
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
                  onClick={onBackToHome}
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
              onClick={onBackToHome}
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
              trend: '+12%'
            },
            {
              icon: Users,
              label: 'Unique Visitors',
              value: analytics?.uniqueVisitors || 0,
              color: 'green',
              trend: '+8%'
            },
            {
              icon: TrendingUp,
              label: 'Avg. Daily Clicks',
              value: analytics?.averageClicksPerDay || 0,
              color: 'purple',
              trend: '+15%'
            },
            {
              icon: Globe,
              label: 'Countries',
              value: analytics?.topCountries?.length || 0,
              color: 'orange',
              trend: '+3%'
            }
          ].map((stat, index) => (
            <div key={index} className="bg-white/90 backdrop-blur-sm rounded-2xl p-6 border border-white/20 shadow-lg hover:shadow-xl transition-all duration-200 transform hover:scale-105">
              <div className="flex items-center justify-between mb-4">
                <div className={`w-12 h-12 bg-${stat.color}-100 rounded-xl flex items-center justify-center`}>
                  <stat.icon className={`h-6 w-6 text-${stat.color}-600`} />
                </div>
                <div className="text-xs text-green-600 font-medium">{stat.trend}</div>
              </div>
              <div>
                <p className="text-sm text-gray-600 mb-1">{stat.label}</p>
                <p className="text-3xl font-bold text-gray-800">{stat.value.toLocaleString()}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Charts and Data */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
          {/* Daily Clicks */}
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
      </div>
    </div>
  );
};

const App = () => {
  const [currentView, setCurrentView] = useState('shortener');
  const [currentShortId, setCurrentShortId] = useState('');

  const handleViewAnalytics = (shortId) => {
    setCurrentShortId(shortId);
    setCurrentView('analytics');
  };

  const handleBackToHome = () => {
    setCurrentView('shortener');
    setCurrentShortId('');
  };

  return (
    <div>
      {currentView === 'shortener' ? (
        <UrlShortener onViewAnalytics={handleViewAnalytics} />
      ) : (
        <Analytics 
          shortId={currentShortId} 
          onBackToHome={handleBackToHome}
        />
      )}
    </div>
  );
};

export default App;