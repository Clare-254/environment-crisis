import React, { useState } from 'react';

const MediaGallery = () => {
  const [selectedFilter, setSelectedFilter] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');
  const [showUploadModal, setShowUploadModal] = useState(false);
  const [uploadFile, setUploadFile] = useState(null);
  const [uploadTitle, setUploadTitle] = useState('');
  const [uploadCategory, setUploadCategory] = useState('Climate Change');

  // Sample media data - replace with API calls
  const mediaItems = [
    { id: 1, type: 'image', url:  require('../assets/images/forest conservation week.jpg'), title: 'Forest Restoration Project', category: 'Forest Conservation', uploaded_at: '2026-03-01' },
    { id: 2, type: 'video', url: require('../assets/videos/saveearth.mp4'), title: 'Environmental Awareness Campaign', category: 'Climate Change', uploaded_at: '2026-03-02' },
    { id: 3, type: 'image', url: require('../assets/images/ocean cleanup.jpg'), title: 'Community Beach Cleanup', category: 'Pollution', uploaded_at: '2026-03-03' },
    { id: 4, type: 'audio', url: require('../assets/audio/AGreenFuture podcast.mp3'), title: 'Nature Sounds - Rainforest', category: 'Wildlife', uploaded_at: '2026-03-04' },
    { id: 5, type: 'image', url: require('../assets/images/mountains.jpg'), title: 'Mountain Landscape', category: 'Forest Conservation', uploaded_at: '2026-03-05' },
    { id: 6, type: 'video', url: require('../assets/videos/oceanconservation.mp4'), title: 'Ocean Conservation Documentary', category: 'Water Conservation', uploaded_at: '2026-03-06' },
    { id: 7, type: 'image', url: require('../assets/images/waterprogram.jpg'), title: 'Clean Water Initiative', category: 'Water Conservation', uploaded_at: '2026-03-07' },
    { id: 8, type: 'audio', url: require('../assets/audio/WaterPollutionSolutions podcast.mp3'), title: 'Environmental Podcast Episode', category: 'Climate Change', uploaded_at: '2026-03-08' },
    { id: 9, type: 'document', url: require('../assets/documents/2024-climate-action-results-report.pdf'), title: 'Climate Action Report 2024', category: 'Climate Change', uploaded_at: '2026-03-09' }
  ];

  const filters = [
    { id: 'all', label: 'All Media', icon: '📁' },
    { id: 'image', label: 'Photos', icon: '🖼️' },
    { id: 'video', label: 'Videos', icon: '🎥' },
    { id: 'audio', label: 'Audio', icon: '🎵' },
    { id: 'document', label: 'Documents', icon: '📄' }
  ];

  const filteredMedia = mediaItems.filter(item => {
    const matchesFilter = selectedFilter === 'all' || item.type === selectedFilter;
    const matchesSearch = item.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         item.category.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesFilter && matchesSearch;
  });

  const getMediaIcon = (type) => {
    const icons = {
      image: '🖼️',
      video: '🎥',
      audio: '🎵',
      document: '📄'
    };
    return icons[type] || '📁';
  };

  const renderMediaItem = (item) => {
    switch (item.type) {
      case 'image':
        return (
          <div className="group relative overflow-hidden rounded-lg">
            <img
              src={item.url}
              alt={item.title}
              className="w-full h-64 object-cover transform group-hover:scale-105 transition-transform duration-300"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
              <div className="absolute bottom-0 left-0 right-0 p-4 text-white">
                <h3 className="font-semibold">{item.title}</h3>
                <p className="text-sm text-gray-200">{item.category}</p>
              </div>
            </div>
          </div>
        );
      case 'video':
        return (
          <div className="relative h-64 rounded-lg overflow-hidden group">
            <video
              src={item.url}
              className="w-full h-full object-cover"
              controls={true}
              preload="metadata"
              playsInline
            />
            <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-30 transition-all duration-300 flex items-center justify-center pointer-events-none">
              <div className="text-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <div className="text-5xl mb-2">▶️</div>
                <p className="text-white font-medium">{item.title}</p>
              </div>
            </div>
          </div>
        );
      case 'audio':
        return (
          <div className="bg-white h-64 rounded-lg shadow-md p-4 group hover:shadow-lg transition-shadow">
            <div className="flex flex-col h-full">
              <div className="flex items-center justify-center mb-4">
                <div className="text-6xl text-eco-green group-hover:scale-110 transition-transform">🎵</div>
              </div>
              <div className="flex-1 text-center">
                <h3 className="font-semibold text-gray-800 mb-2">{item.title}</h3>
                <p className="text-sm text-gray-600 mb-4">{item.category}</p>
                <audio
                  src={item.url}
                  controls
                  className="w-full"
                  preload="metadata"
                />
              </div>
            </div>
          </div>
        );
      case 'document':
        return (
          <div className="bg-white h-64 rounded-lg shadow-md p-4 group hover:shadow-lg transition-shadow">
            <div className="flex flex-col h-full">
              <div className="flex items-center justify-center mb-4">
                <div className="text-6xl text-blue-500 group-hover:scale-110 transition-transform">📄</div>
              </div>
              <div className="flex-1 text-center">
                <h3 className="font-semibold text-gray-800 mb-2">{item.title}</h3>
                <p className="text-sm text-gray-600 mb-4">{item.category}</p>
                <div className="space-y-2">
                  <a
                    href={item.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block w-full bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600 transition-colors"
                  >
                    📖 View Document
                  </a>
                  <a
                    href={item.url}
                    download
                    className="block w-full bg-gray-500 text-white px-4 py-2 rounded hover:bg-gray-600 transition-colors"
                  >
                    ⬇️ Download
                  </a>
                </div>
              </div>
            </div>
          </div>
        );
      default:
        return null;
    }
  };

  const formatDate = (dateString) => {
    const options = { year: 'numeric', month: 'short', day: 'numeric' };
    return new Date(dateString).toLocaleDateString(undefined, options);
  };

  const handleFileUpload = (event) => {
    const file = event.target.files[0];
    if (file) {
      setUploadFile(file);
      // Auto-fill title with filename (without extension)
      const title = file.name.split('.').slice(0, -1).join('.');
      setUploadTitle(title);
    }
  };

  const handleUploadSubmit = () => {
    if (uploadFile && uploadTitle) {
      // Create new media item
      const newMediaItem = {
        id: mediaItems.length + 1,
        type: uploadFile.type.startsWith('image/') ? 'image' : 
              uploadFile.type.startsWith('video/') ? 'video' : 
              uploadFile.type.startsWith('audio/') ? 'audio' : 'document',
        url: URL.createObjectURL(uploadFile),
        title: uploadTitle,
        category: uploadCategory,
        uploaded_at: new Date().toISOString().split('T')[0]
      };
      
      // Add to media items (in real app, this would be an API call)
      mediaItems.push(newMediaItem);
      
      // Reset form
      setUploadFile(null);
      setUploadTitle('');
      setShowUploadModal(false);
      
      alert('Media uploaded successfully!');
    }
  };

  const getFileTypeIcon = (file) => {
    if (file.type.startsWith('image/')) return '🖼️';
    if (file.type.startsWith('video/')) return '🎥';
    if (file.type.startsWith('audio/')) return '🎵';
    return '📄';
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="eco-gradient text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Media Gallery</h1>
          <p className="text-xl text-green-100">
            Explore photos, videos, audio, and documents from environmental events
          </p>
        </div>
      </div>

      {/* Filters and Search */}
      <div className="sticky top-16 z-40 bg-white shadow-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          {/* Filter Tabs */}
          <div className="flex flex-wrap gap-2 mb-4">
            {filters.map((filter) => (
              <button
                key={filter.id}
                onClick={() => setSelectedFilter(filter.id)}
                className={`px-4 py-2 rounded-full font-medium transition-colors ${
                  selectedFilter === filter.id
                    ? 'eco-gradient text-white'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                <span className="mr-2">{filter.icon}</span>
                {filter.label}
              </button>
            ))}
          </div>

          {/* Search Bar */}
          <div className="relative max-w-md">
            <input
              type="text"
              placeholder="Search media by title or category..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full px-4 py-3 pl-12 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-eco-green focus:border-transparent"
            />
            <span className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400">
              🔍
            </span>
          </div>
        </div>
      </div>

      {/* Results Count */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <p className="text-gray-600">
          Showing {filteredMedia.length} of {mediaItems.length} media items
        </p>
      </div>

      {/* Media Grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-16">
        {filteredMedia.length > 0 ? (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filteredMedia.map((item) => (
              <div key={item.id} className="bg-white rounded-lg overflow-hidden shadow-lg card-hover">
                {renderMediaItem(item)}
                <div className="p-4">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-2xl">{getMediaIcon(item.type)}</span>
                    <span className="text-sm text-gray-500">{formatDate(item.uploaded_at)}</span>
                  </div>
                  <h3 className="font-semibold text-gray-800 mb-1">{item.title}</h3>
                  <p className="text-sm text-gray-600">{item.category}</p>
                  <div className="mt-3 flex items-center space-x-3 text-sm">
                    <button className="text-eco-green hover:text-eco-dark font-medium">View</button>
                    <button className="text-gray-500 hover:text-eco-green">Download</button>
                    <button className="text-gray-500 hover:text-eco-green">Share</button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-16">
            <div className="text-6xl mb-4">🔍</div>
            <h3 className="text-2xl font-semibold text-gray-700 mb-2">No media found</h3>
            <p className="text-gray-500 mb-6">
              Try adjusting your search or filters to find what you're looking for.
            </p>
            <button
              onClick={() => {
                setSearchTerm('');
                setSelectedFilter('all');
              }}
              className="eco-gradient text-white px-6 py-3 rounded-lg font-semibold hover:opacity-90 transition-opacity"
            >
              Clear Filters
            </button>
          </div>
        )}
      </div>

      {/* Upload Section */}
      <section className="py-16 bg-white">
        <div className="max-w-4xl mx-auto text-center px-4">
          <h2 className="text-3xl font-bold text-eco-dark mb-4">
            Share Your Environmental Media
          </h2>
          <p className="text-lg text-gray-600 mb-8">
            Contribute to our gallery by sharing photos, videos, and documents from environmental events
          </p>
          <button 
            onClick={() => setShowUploadModal(true)}
            className="eco-gradient text-white px-8 py-4 rounded-lg font-semibold hover:opacity-90 transition-opacity"
          >
            Upload Media
          </button>
        </div>
      </section>

      {/* Upload Modal */}
      {showUploadModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-8 max-w-md w-full mx-4">
            <h2 className="text-2xl font-bold text-eco-dark mb-6">Upload Media</h2>
            
            <div className="space-y-4">
              {/* File Upload */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Choose File
                </label>
                <input
                  type="file"
                  onChange={handleFileUpload}
                  accept="image/*,video/*,audio/*,.pdf,.doc,.docx"
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-eco-green"
                />
                {uploadFile && (
                  <div className="mt-2 flex items-center text-sm text-gray-600">
                    <span className="text-xl mr-2">{getFileTypeIcon(uploadFile)}</span>
                    <span>{uploadFile.name}</span>
                  </div>
                )}
              </div>

              {/* Title */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Title
                </label>
                <input
                  type="text"
                  value={uploadTitle}
                  onChange={(e) => setUploadTitle(e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-eco-green"
                  placeholder="Enter media title"
                />
              </div>

              {/* Category */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Category
                </label>
                <select
                  value={uploadCategory}
                  onChange={(e) => setUploadCategory(e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-eco-green"
                >
                  <option value="Climate Change">Climate Change</option>
                  <option value="Wildlife">Wildlife</option>
                  <option value="Pollution">Pollution</option>
                  <option value="Forest Conservation">Forest Conservation</option>
                  <option value="Water Conservation">Water Conservation</option>
                </select>
              </div>
            </div>

            {/* Buttons */}
            <div className="flex space-x-4 mt-6">
              <button
                onClick={handleUploadSubmit}
                disabled={!uploadFile || !uploadTitle}
                className="flex-1 eco-gradient text-white px-4 py-2 rounded-lg font-semibold hover:opacity-90 transition-opacity disabled:opacity-50 disabled:cursor-not-allowed"
              >
                Upload
              </button>
              <button
                onClick={() => {
                  setShowUploadModal(false);
                  setUploadFile(null);
                  setUploadTitle('');
                }}
                className="flex-1 bg-gray-500 text-white px-4 py-2 rounded-lg font-semibold hover:bg-gray-600 transition-colors"
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default MediaGallery;
