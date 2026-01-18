import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import './Schedule.css';

const Schedule = () => {
  const navigate = useNavigate();
  const [currentWeek, setCurrentWeek] = useState(new Date());
  const [filterSubject, setFilterSubject] = useState('All');
  const [events, setEvents] = useState([]);

  useEffect(() => {
    const token = JSON.parse(localStorage.getItem("auth")) || "";
    const userType = localStorage.getItem('userType');
    if (token === "" || userType !== 'student') {
      navigate('/login');
    } else {
      fetchSchedules();
    }
  }, [navigate]);

  const fetchSchedules = async () => {
    try {
      const token = JSON.parse(localStorage.getItem("auth"));
      const response = await fetch('/api/schedules', {
        method: 'GET',
        headers: {
          'Authorization': `Bearer ${token}`,
        },
      });

      if (response.ok) {
        const data = await response.json();
        setEvents(data.data.schedules);
      } else {
        console.error('Failed to fetch schedules');
      }
    } catch (error) {
      console.error('Error fetching schedules:', error);
    }
  };

  const getWeekDates = (date) => {
    const startOfWeek = new Date(date);
    startOfWeek.setDate(date.getDate() - date.getDay());
    const week = [];
    for (let i = 0; i < 7; i++) {
      const day = new Date(startOfWeek);
      day.setDate(startOfWeek.getDate() + i);
      week.push(day);
    }
    return week;
  };

  const weekDates = getWeekDates(currentWeek);

  const filteredEvents = events.filter(event => {
    const eventDate = new Date(event.date);
    const isInWeek = eventDate >= weekDates[0] && eventDate <= weekDates[6];
    const matchesSubject = filterSubject === 'All' || event.subject === filterSubject;
    return isInWeek && matchesSubject;
  });

  const getEventsForDate = (date) => {
    return filteredEvents.filter(event => event.date === date.toISOString().split('T')[0]);
  };

  const getEventIcon = (type) => {
    switch (type) {
      case 'live-class': return '🟢';
      case 'assignment': return '🟠';
      case 'test': return '🔵';
      default: return '📅';
    }
  };

  const handleSyncCalendar = () => {
    alert("Syncing with Google Calendar... (This is a placeholder for actual integration)");
  };

  const navigateWeek = (direction) => {
    const newWeek = new Date(currentWeek);
    newWeek.setDate(currentWeek.getDate() + (direction * 7));
    setCurrentWeek(newWeek);
  };

  const subjects = ['All', 'Mathematics', 'Physics', 'Science', 'English', 'Social Studies'];

  return (
    <div className="schedule-page">
      <div className="schedule-header">
        <h1>Calendar & Schedule</h1>
        <p>Unified view of classes, tests, and due dates</p>
        <div className="schedule-controls">
          <button onClick={() => navigateWeek(-1)} className="nav-btn">Previous Week</button>
          <span className="current-week">
            {weekDates[0].toLocaleDateString()} - {weekDates[6].toLocaleDateString()}
          </span>
          <button onClick={() => navigateWeek(1)} className="nav-btn">Next Week</button>
        </div>
        <div className="schedule-filters">
          <select value={filterSubject} onChange={(e) => setFilterSubject(e.target.value)}>
            {subjects.map(subject => (
              <option key={subject} value={subject}>{subject}</option>
            ))}
          </select>
          <button onClick={handleSyncCalendar} className="sync-btn">Sync with Google Calendar</button>
        </div>
      </div>

      <div className="calendar-grid">
        {weekDates.map((date, index) => (
          <div key={index} className="calendar-day">
            <div className="day-header">
              <h3>{date.toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' })}</h3>
            </div>
            <div className="day-events">
              {getEventsForDate(date).map(event => (
                <div key={event.id} className={`event-item ${event.type}`}>
                  <span className="event-icon">{getEventIcon(event.type)}</span>
                  <div className="event-details">
                    <h4>{event.title}</h4>
                    <p>{event.time}</p>
                    {event.type === 'live-class' && (
                      <a href={event.link} target="_blank" rel="noopener noreferrer" className="join-link">
                        Join {event.platform}
                      </a>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>

      <div className="legend">
        <h3>Legend</h3>
        <div className="legend-items">
          <div className="legend-item">
            <span className="legend-icon">🟢</span>
            <span>Live Class</span>
          </div>
          <div className="legend-item">
            <span className="legend-icon">🟠</span>
            <span>Assignment</span>
          </div>
          <div className="legend-item">
            <span className="legend-icon">🔵</span>
            <span>Test</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Schedule;
