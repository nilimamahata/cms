import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './TeacherLiveRecordedClasses.css';

const TeacherLiveRecordedClasses = () => {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('live');
  const [recordedFilter, setRecordedFilter] = useState('All Recorded');
  const [showScheduleModal, setShowScheduleModal] = useState(false);
  const [showUploadModal, setShowUploadModal] = useState(false);
  const [showVideoModal, setShowVideoModal] = useState(false);
  const [selectedVideo, setSelectedVideo] = useState(null);
  const [upcomingClasses, setUpcomingClasses] = useState([]);
  const [recordedClasses, setRecordedClasses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [scheduleForm, setScheduleForm] = useState({
    title: '',
    subject: '',
    class: '',
    date: '',
    time: '',
    platform: '',
    link: ''
  });
  const [uploadForm, setUploadForm] = useState({
    title: '',
    subject: '',
    class: '',
    description: '',
    videoUrl: '',
    thumbnailUrl: '',
    notesUrl: '',
    duration: ''
  });

  const API_BASE_URL = 'http://localhost:5000/api'; // Adjust if needed

  // Analytics data
  const analytics = {
    totalLiveSessions: 24,
    totalRecordings: 67,
    avgViews: 310,
    avgRating: 4.8,
  };

  useEffect(() => {
    const token = JSON.parse(localStorage.getItem("auth")) || "";
    const userType = localStorage.getItem('userType');
    if (token === "" || userType !== 'teacher') {
      navigate('/login');
      return;
    }

    fetchData();
  }, [navigate]);

  const fetchData = async () => {
    try {
      const token = JSON.parse(localStorage.getItem("auth"));
      const headers = { Authorization: `Bearer ${token}` };

      const [schedulesRes, lessonsRes] = await Promise.all([
        fetch(`${API_BASE_URL}/schedules`, { headers }),
        fetch(`${API_BASE_URL}/lessons`, { headers })
      ]);

      if (!schedulesRes.ok || !lessonsRes.ok) {
        throw new Error('Failed to fetch data');
      }

      const schedulesData = await schedulesRes.json();
      const lessonsData = await lessonsRes.json();

      setUpcomingClasses(schedulesData.data.schedules || []);
      setRecordedClasses(lessonsData.data.lessons || []);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleScheduleLiveClass = async (e) => {
    e.preventDefault();
    try {
      const token = JSON.parse(localStorage.getItem("auth"));
      const response = await fetch(`${API_BASE_URL}/schedules`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`
        },
        body: JSON.stringify(scheduleForm)
      });

      if (!response.ok) {
        throw new Error('Failed to schedule class');
      }

      alert('Class scheduled successfully!');
      setShowScheduleModal(false);
      setScheduleForm({
        title: '',
        subject: '',
        class: '',
        date: '',
        time: '',
        platform: '',
        link: ''
      });
      fetchData(); // Refresh data
    } catch (err) {
      alert(`Error: ${err.message}`);
    }
  };

  const handleUploadRecordedClass = async (e) => {
    e.preventDefault();
    try {
      const token = JSON.parse(localStorage.getItem("auth"));
      const response = await fetch(`${API_BASE_URL}/lessons`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`
        },
        body: JSON.stringify(uploadForm)
      });

      if (!response.ok) {
        throw new Error('Failed to upload lesson');
      }

      alert('Lesson uploaded successfully!');
      setShowUploadModal(false);
      setUploadForm({
        title: '',
        subject: '',
        class: '',
        description: '',
        videoUrl: '',
        thumbnailUrl: '',
        notesUrl: '',
        duration: ''
      });
      fetchData(); // Refresh data
    } catch (err) {
      alert(`Error: ${err.message}`);
    }
  };

  const handleGoLiveNow = () => {
    // Placeholder for going live
    alert('Going live now...');
  };

  const handleEditClass = (id) => {
    alert(`Edit class ${id}`);
  };

  const handleCancelClass = (id) => {
    setUpcomingClasses(upcomingClasses.filter(cls => cls.id !== id));
  };

  const handleStartNow = (id) => {
    alert(`Starting class ${id} now`);
  };

  const handleEditRecorded = (id) => {
    alert(`Edit recorded class ${id}`);
  };

  const handleDeleteRecorded = (id) => {
    setRecordedClasses(recordedClasses.filter(cls => cls.id !== id));
  };

  const handleViewAnalytics = (id) => {
    alert(`View analytics for class ${id}`);
  };

  const handleCopyLink = (url) => {
    navigator.clipboard.writeText(url);
    alert('Link copied to clipboard!');
  };

  const handleVideoClick = (video) => {
    setSelectedVideo(video);
    setShowVideoModal(true);
  };

  const filteredRecordedClasses = recordedClasses.filter(cls => {
    if (recordedFilter === 'All Recorded') return true;
    return cls.class === recordedFilter;
  });

  return (
    <div className="teacher-live-recorded-page">
      <div className="T-L-page-header">
        <h1>Live & Recorded Classes</h1>
        <div className="T-L-action-buttons">
          <button className="T-L-action-btn schedule-btn" onClick={() => setShowScheduleModal(true)}>
            Schedule Live Class
          </button>
          <button className="T-L-action-btn upload-btn" onClick={() => setShowUploadModal(true)}>
            Upload Recorded Class
          </button>
          <button className="T-L-action-btn go-live-btn" onClick={handleGoLiveNow}>
            Go Live Now
          </button>
        </div>
      </div>

      <div className="T-L-tabs">
        <button
          className={`T-L-tab-btn ${activeTab === 'live' ? 'active' : ''}`}
          onClick={() => setActiveTab('live')}
        >
          Live Classes
        </button>
        <button
          className={`T-L-tab-btn ${activeTab === 'recorded' ? 'active' : ''}`}
          onClick={() => setActiveTab('recorded')}
        >
          Recorded Classes
        </button>
      </div>

      {activeTab === 'live' && (
        <div className="T-L-live-classes-section">
          <h2>Upcoming Live Classes</h2>
          {upcomingClasses.length > 0 ? (
            <div className="T-L-classes-grid">
              {upcomingClasses.map(cls => (
                <div key={cls.id} className="T-L-class-card">
                  <h3>{cls.subject}</h3>
                  <p><strong>Date & Time:</strong> {cls.date} | {cls.time}</p>
                  <p><strong>Duration:</strong> {cls.duration}</p>
                  <p><strong>Class:</strong> {cls.class}</p>
                  <p><strong>Join Link:</strong> <a href={cls.joinLink} target="_blank" rel="noopener noreferrer">{cls.joinLink}</a></p>
                  <div className="T-L-card-actions">
                    <button onClick={() => handleEditClass(cls.id)}>Edit</button>
                    <button onClick={() => handleCancelClass(cls.id)}>Cancel</button>
                    <button onClick={() => handleStartNow(cls.id)}>Start Now</button>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="T-L-no-classes">
              <div className="T-L-illustration"></div>
              <p>No live sessions scheduled yet. Click ‘Schedule Live Class’ to start teaching live!</p>
            </div>
          )}
        </div>
      )}

      {activeTab === 'recorded' && (
        <div className="T-L-recorded-classes-section">
          <h2>Recorded Classes</h2>
          <div className="T-L-filter-tabs">
            {['All Recorded', '8th', '9th', '10th', '11th', '12th'].map(filter => (
              <button
                key={filter}
                className={`T-L-filter-btn ${recordedFilter === filter ? 'active' : ''}`}
                onClick={() => setRecordedFilter(filter)}
              >
                {filter}
              </button>
            ))}
          </div>
          <div className="T-L-recorded-grid">
            {filteredRecordedClasses.map(cls => (
              <div key={cls.id} className="T-L-recorded-card">
             {/*  <img src={cls.thumbnail} alt={cls.title} className="T-L-card-thumbnail" onClick={() => handleVideoClick(cls)} />   */}
                <div className="T-L-card-content">
                  <h3>{cls.title}</h3>
                  <p><strong>Subject:</strong> {cls.subject}</p>
                  <p><strong>Uploaded on:</strong> {cls.uploadedOn}</p>
                  <p><strong>Views:</strong> {cls.views}</p>
                  <p><strong>Comments:</strong> {cls.comments}</p>
                  <p><strong>Class:</strong> {cls.class}</p>
                  <div className="T-L-card-actions">
                    <button onClick={() => handleEditRecorded(cls.id)}>Edit</button>
                    <button onClick={() => handleDeleteRecorded(cls.id)}>Delete</button>
                    <button onClick={() => handleViewAnalytics(cls.id)}>View Analytics</button>
                    <button onClick={() => handleCopyLink(cls.videoUrl)}>Copy Link</button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Analytics Section */}
      <div className="T-L-analytics-section">
        <h3>Analytics Snapshot</h3>
        <div className="T-L-analytics-cards">
          <div className="T-L-analytics-card">
            <h4>Total Live Sessions Conducted</h4>
            <p>{analytics.totalLiveSessions}</p>
          </div>
          <div className="T-L-analytics-card">
            <h4>Total Recordings Uploaded</h4>
            <p>{analytics.totalRecordings}</p>
          </div>
          <div className="T-L-analytics-card">
            <h4>Average Views per Class</h4>
            <p>{analytics.avgViews}</p>
          </div>
          <div className="T-L-analytics-card">
            <h4>Avg Student Rating</h4>
            <p>★{analytics.avgRating}</p>
          </div>
        </div>
      </div>

      {/* Modals */}
      {showScheduleModal && (
        <div className="T-L-modal">
          <div className="T-L-modal-content">
            <h2>Schedule Live Class</h2>
            <form className="T-L-modal-form" onSubmit={handleScheduleLiveClass}>
              <label>Subject: <input type="text" value={scheduleForm.subject} onChange={(e) => setScheduleForm({...scheduleForm, subject: e.target.value})} placeholder="e.g., Physics" required /></label>
              <label>Class: <select value={scheduleForm.class} onChange={(e) => setScheduleForm({...scheduleForm, class: e.target.value})} required><option value="">Select Class</option><option>Class 8</option><option>Class 9</option><option>Class 10</option><option>Class 11</option><option>Class 12</option></select></label>
              <label>Topic Title: <input type="text" value={scheduleForm.title} onChange={(e) => setScheduleForm({...scheduleForm, title: e.target.value})} placeholder="e.g., Reflection of Light" required /></label>
              <label>Date: <input type="date" value={scheduleForm.date} onChange={(e) => setScheduleForm({...scheduleForm, date: e.target.value})} required /></label>
              <label>Time: <input type="time" value={scheduleForm.time} onChange={(e) => setScheduleForm({...scheduleForm, time: e.target.value})} required /></label>
              <label>Duration: <input type="text" value={scheduleForm.duration} onChange={(e) => setScheduleForm({...scheduleForm, duration: e.target.value})} placeholder="e.g., 45 mins" required /></label>
              <label>Meeting Type: <select value={scheduleForm.platform} onChange={(e) => setScheduleForm({...scheduleForm, platform: e.target.value})} required><option value="">Select Platform</option><option>Jitsi</option><option>Google Meet</option><option>YouTube Live</option></select></label>
              <label>Join Link: <input type="url" value={scheduleForm.link} onChange={(e) => setScheduleForm({...scheduleForm, link: e.target.value})} placeholder="https://meet.google.com/..." required /></label>
              <label><input type="checkbox" /> Auto-record</label>
              <label>Notes/Description: <textarea value={scheduleForm.description} onChange={(e) => setScheduleForm({...scheduleForm, description: e.target.value})} placeholder="Optional notes"></textarea></label>
              <div className="T-L-modal-actions">
                <button type="submit">Schedule</button>
                <button type="button" onClick={() => setShowScheduleModal(false)}>Cancel</button>
              </div>
            </form>
          </div>
        </div>
      )}

      {showUploadModal && (
        <div className="T-L-modal">
          <div className="T-L-modal-content">
            <h2>Upload Recorded Class</h2>
            <form className="T-L-modal-form" onSubmit={handleUploadRecordedClass}>
              <label>Video URL: <input type="url" value={uploadForm.videoUrl} onChange={(e) => setUploadForm({...uploadForm, videoUrl: e.target.value})} placeholder="https://example.com/video.mp4" required /></label>
              <label>Thumbnail URL: <input type="url" value={uploadForm.thumbnailUrl} onChange={(e) => setUploadForm({...uploadForm, thumbnailUrl: e.target.value})} placeholder="https://example.com/thumbnail.jpg" /></label>
              <label>Class: <select value={uploadForm.class} onChange={(e) => setUploadForm({...uploadForm, class: e.target.value})} required><option value="">Select Class</option><option>Class 8</option><option>Class 9</option><option>Class 10</option><option>Class 11</option><option>Class 12</option></select></label>
              <label>Subject: <input type="text" value={uploadForm.subject} onChange={(e) => setUploadForm({...uploadForm, subject: e.target.value})} placeholder="e.g., Physics" required /></label>
              <label>Topic Title: <input type="text" value={uploadForm.title} onChange={(e) => setUploadForm({...uploadForm, title: e.target.value})} placeholder="e.g., Reflection of Light – Lecture 1" required /></label>
              <label>Description: <textarea value={uploadForm.description} onChange={(e) => setUploadForm({...uploadForm, description: e.target.value})} placeholder="Brief description" required></textarea></label>
              <label>Notes URL: <input type="url" value={uploadForm.notesUrl} onChange={(e) => setUploadForm({...uploadForm, notesUrl: e.target.value})} placeholder="https://example.com/notes.pdf" /></label>
              <label>Duration: <input type="text" value={uploadForm.duration} onChange={(e) => setUploadForm({...uploadForm, duration: e.target.value})} placeholder="e.g., 45 mins" /></label>
              <div className="T-L-modal-actions">
                <button type="submit">Upload</button>
                <button type="button" onClick={() => setShowUploadModal(false)}>Cancel</button>
              </div>
            </form>
          </div>
        </div>
      )}

      {showVideoModal && selectedVideo && (
        <div className="T-L-modal">
          <div className="T-L-modal-content video-modal">
            <h2>{selectedVideo.title}</h2>
            <video controls className="T-L-video-player">
              <source src={selectedVideo.videoUrl} type="video/mp4" />
              Your browser does not support the video tag.
            </video>
            <p><strong>Description:</strong> {selectedVideo.description}</p>
            <div className="T-L-video-analytics">
              <p>Views: {selectedVideo.views} | Likes: {selectedVideo.likes} | Comments: {selectedVideo.comments}</p>
            </div>
            <div className="T-L-video-actions">
              <button onClick={() => window.open(selectedVideo.notesUrl, '_blank')}>Download Notes</button>
              <button onClick={() => setShowVideoModal(false)}>Close</button>
            </div>
            {/* Comment section placeholder */}
            <div className="T-L-comments-section">
              <h4>Comments</h4>
              <p>Comments would be displayed here...</p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default TeacherLiveRecordedClasses;
