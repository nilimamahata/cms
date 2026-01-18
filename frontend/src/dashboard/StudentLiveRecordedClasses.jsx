import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './StudentLiveRecordedClasses.css';

const StudentLiveRecordedClasses = () => {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('live');
  const [searchTerm, setSearchTerm] = useState('');
  const [filterClass, setFilterClass] = useState('All Recorded');
  const [notifications, setNotifications] = useState({});
  const [liveClasses, setLiveClasses] = useState([]);
  const [recordedClasses, setRecordedClasses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Mock data for live classes
  const mockLiveClasses = [
    {
      _id: '1',
      title: 'Introduction to Algebra',
      subject: 'Mathematics',
      teacher: { name: 'Mr. Smith' },
      date: '2023-10-15',
      time: '10:00 AM',
      platform: 'Google Meet',
      link: 'https://meet.google.com/abc-defg-hij'
    },
    {
      _id: '2',
      title: 'Photosynthesis Explained',
      subject: 'Science',
      teacher: { name: 'Ms. Johnson' },
      date: '2023-10-16',
      time: '2:00 PM',
      platform: 'Zoom',
      link: 'https://zoom.us/j/123456789'
    }
  ];

  // Mock data for recorded classes
  const mockRecordedClasses = [
    {
      _id: '1',
      title: 'Basic Geometry Concepts',
      subject: 'Mathematics',
      teacher: { name: 'Mr. Smith' },
      class: '8th',
      createdAt: '2023-10-10T10:00:00Z',
      duration: '45 mins',
      videoUrl: 'https://example.com/video1.mp4',
      thumbnailUrl: 'https://via.placeholder.com/150',
      notesUrl: 'https://example.com/notes1.pdf',
      views: 120,
      comments: 5
    },
    {
      _id: '2',
      title: 'Cell Structure and Function',
      subject: 'Science',
      teacher: { name: 'Ms. Johnson' },
      class: '9th',
      createdAt: '2023-10-12T14:00:00Z',
      duration: '50 mins',
      videoUrl: 'https://example.com/video2.mp4',
      thumbnailUrl: 'https://via.placeholder.com/150',
      notesUrl: 'https://example.com/notes2.pdf',
      views: 95,
      comments: 3
    },
    {
      _id: '3',
      title: 'English Grammar Basics',
      subject: 'English',
      teacher: { name: 'Mrs. Davis' },
      class: '10th',
      createdAt: '2023-10-14T11:00:00Z',
      duration: '40 mins',
      videoUrl: 'https://example.com/video3.mp4',
      thumbnailUrl: 'https://via.placeholder.com/150',
      notesUrl: 'https://example.com/notes3.pdf',
      views: 150,
      comments: 8
    }
  ];

  useEffect(() => {
    const token = JSON.parse(localStorage.getItem("auth")) || "";
    const userType = localStorage.getItem('userType');
    if (token === "" || userType !== 'student') {
      navigate('/login');
      return;
    }

    // Simulate loading mock data
    setTimeout(() => {
      setLiveClasses(mockLiveClasses);
      setRecordedClasses(mockRecordedClasses);
      setLoading(false);
    }, 1000);
  }, [navigate]);

  const handleNotificationToggle = (classId) => {
    setNotifications(prev => ({
      ...prev,
      [classId]: !prev[classId]
    }));
  };

  const filteredRecordedClasses = recordedClasses.filter(cls => {
    const matchesSearch = cls.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         cls.teacher.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesFilter = filterClass === 'All Recorded' || cls.class === filterClass;
    return matchesSearch && matchesFilter;
  });

  if (loading) {
    return <div className="loading">Loading classes...</div>;
  }

  if (error) {
    return <div className="error">Error: {error}</div>;
  }

  return (
    <div className="live-recorded-page">
      <div className="live-page-header">
        <h1>Live & Recorded Classes</h1>
        <p>Access your live sessions and recorded lectures in one place.</p>
      </div>

      <div className="tabs">
        <button
          className={`tab-btn ${activeTab === 'live' ? 'active' : ''}`}
          onClick={() => setActiveTab('live')}
        >
          Live Classes
        </button>
        <button
          className={`tab-btn ${activeTab === 'recorded' ? 'active' : ''}`}
          onClick={() => setActiveTab('recorded')}
        >
          Recorded Classes
        </button>
      </div>

      {activeTab === 'live' && (
        <div className="live-classes-content">
          <div className="calendar-integration">
            <p>📅 Classes are integrated with your calendar. Upcoming live sessions:</p>
          </div>
          <ul className="live-classes-list">
            {liveClasses.map(cls => (
              <li key={cls._id} className="live-class-item">
                <div className="class-info">
                  <h4>{cls.title}</h4>
                  <p>{cls.subject} • {cls.teacher?.name || 'Unknown Teacher'}</p>
                  <p>{new Date(cls.date).toLocaleDateString()} at {cls.time}</p>
                </div>
                <div className="class-actions">
                  <button
                    className="join-btn"
                    onClick={() => window.open(cls.link, '_blank')}
                  >
                    Join via {cls.platform}
                  </button>
                  <label className="notification-toggle">
                    <input
                      type="checkbox"
                      checked={notifications[cls._id] || false}
                      onChange={() => handleNotificationToggle(cls._id)}
                    />
                    Remind me before class
                  </label>
                </div>
              </li>
            ))}
          </ul>
        </div>
      )}

      {activeTab === 'recorded' && (
        <div className="recorded-classes-content">
          <div className="search-filter">
            <input
              type="text"
              placeholder="Search by title or teacher..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="search-input"
            />
            <select
              value={filterClass}
              onChange={(e) => setFilterClass(e.target.value)}
              className="filter-select"
            >
              <option value="All Recorded">All Recorded</option>
              <option value="8th">8th</option>
              <option value="9th">9th</option>
              <option value="10th">10th</option>
              <option value="11th">11th</option>
              <option value="12th">12th</option>
            </select>
          </div>
          <div className="recorded-classes-playlist">
            {filteredRecordedClasses.map(cls => (
              <div key={cls._id} className="playlist-item">
                <img src={cls.thumbnailUrl || 'https://via.placeholder.com/150'} alt={cls.title} className="video-thumbnail" />
                <div className="video-info">
                  <h4>{cls.title}</h4>
                  <p><strong>Subject:</strong> {cls.subject}</p>
                  <p><strong>Uploaded on:</strong> {new Date(cls.createdAt).toLocaleDateString()}</p>
                  <p><strong>Views:</strong> {cls.views}</p>
                  <p><strong>Comments:</strong> {cls.comments}</p>
                  <p><strong>Class:</strong> {cls.class}</p>
                </div>
                <div className="video-actions">
                  <button
                    className="watch-btn"
                    onClick={() => window.open(cls.videoUrl, '_blank')}
                  >
                    ▶️ Watch
                  </button>
                  <button
                    className="download-btn"
                    onClick={() => window.open(cls.notesUrl, '_blank')}
                  >
                    📄 Notes
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default StudentLiveRecordedClasses;