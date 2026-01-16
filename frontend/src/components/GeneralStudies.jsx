import React, { useEffect, useState } from "react";
import axios from "axios";
import "../css/GeneralStudies.css";

const BACKEND_URL = "http://localhost:5001/api";

const GeneralStudies = () => {
  const [section, setSection] = useState("current");
  const [date, setDate] = useState(new Date().toISOString().split("T")[0]);

  const [news, setNews] = useState([]);
  const [dailyTopics, setDailyTopics] = useState([]);
  const [quiz, setQuiz] = useState([]);

  const [answers, setAnswers] = useState({});
  const [score, setScore] = useState(null);
  const [loading, setLoading] = useState(false);

  // ================= CURRENT AFFAIRS =================
const fetchCurrentAffairs = async () => {
  setLoading(true);
  try {
    const res = await axios.get(
      `${BACKEND_URL}/current-affairs?date=${date}`
    );
    setNews(res.data.data || []);
  } catch (err) {
    console.error("Current affairs error:", err);
    setNews([]);
  }
  setLoading(false);
};


  // ================= DAILY TOPICS =================
  const fetchDailyTopics = async () => {
    setLoading(true);
    try {
      const res = await axios.get(`${BACKEND_URL}/daily-topics`);
      const filtered = (res.data.data || []).filter(
        t => t.publishDate === date
      );
      setDailyTopics(filtered);
    } catch (err) {
      console.error("Daily topic error:", err);
      setDailyTopics([]);
    }
    setLoading(false);
  };

  // ================= QUIZ =================
  const fetchQuiz = async () => {
    try {
      const res = await axios.get(`${BACKEND_URL}/quizzes?date=${date}`);
      setQuiz(res.data.data || []);
    } catch (err) {
      console.error("Quiz error:", err);
      setQuiz([]);
    }
  };

  // ================= EFFECT =================
  useEffect(() => {
    setAnswers({});
    setScore(null);

    if (section === "current") {
      fetchCurrentAffairs();
    } else {
      fetchDailyTopics();
    }

    fetchQuiz();
  }, [section, date]);

  // ================= QUIZ LOGIC =================
  const selectAnswer = (key, value) => {
    setAnswers(prev => ({ ...prev, [key]: value }));
  };

  const submitQuiz = () => {
    let total = 0;

  quiz.forEach(q => {
  if (!Array.isArray(q.question)) return;

  q.question.forEach((ques, i) => {

        const key = `${q.id}-${i}`;
        if (answers[key] === ques.answer) {
          total++;
        }
      });
    });

    setScore(total);
  };

  // ================= UI =================
  return (
    <div className="general-studies-container">
      <h1>General Studies</h1>

      {/* Tabs */}
      <div className="section-tabs">
        <button
          className={section === "current" ? "active" : ""}
          onClick={() => setSection("current")}
        >
          Current Affairs
        </button>
        <button
          className={section === "daily" ? "active" : ""}
          onClick={() => setSection("daily")}
        >
          Daily Topic
        </button>
      </div>

      {/* Date */}
      <div className="date-picker">
        <label>Select Date:</label>
        <input
          type="date"
          value={date}
          onChange={e => setDate(e.target.value)}
        />
      </div>

      {loading && <p className="loading">Loading...</p>}

      {/* ================= CURRENT AFFAIRS ================= */}
{section === "current" &&
  news.map(item => (
    <div key={item.id} className="content-item">
      <h3>{item.title}</h3>

      {item.description?.map((block, i) =>
        block.children?.map((child, j) => (
          <p key={`${i}-${j}`}>{child.text}</p>
        ))
      )}
    </div>
  ))}


      {/* ================= DAILY TOPIC ================= */}
      {section === "daily" &&
        dailyTopics.map(topic => (
          <div key={topic.id} className="content-item">
            <h3>{topic.title}</h3>

            {topic.description?.map((block, i) =>
              block.children?.map((child, j) => (
                <p key={`${i}-${j}`}>{child.text}</p>
              ))
            )}
          </div>
        ))}

      {/* ================= QUIZ ================= */}
      <div className="quiz-section">
        <h2>Quiz</h2>

{quiz.map(q => (
  <div key={q.id}>
    {Array.isArray(q.question) &&
      q.question.map((ques, i) => {

                const key = `${q.id}-${i}`;

                return (
                  <div key={key} className="quiz-question">
                    <h4>{ques.questionText}</h4>

                      {["A", "B", "C", "D"].map(letter => (

                      <button
                        key={letter}
                        className={`quiz-option ${
                          answers[key]
                            ? letter === ques.answer
                              ? "correct"
                              : answers[key] === letter
                              ? "incorrect"
                              : ""
                            : ""
                        }`}
                        onClick={() => selectAnswer(key, letter)}
                        disabled={answers[key]}
                      >
                        {ques[`option${letter}`]}
                      </button>
                    ))}
                  </div>
                );
              })}
          </div>
        ))}

        {quiz.length > 0 && (
          <button className="submit-btn" onClick={submitQuiz}>
            Submit Quiz
          </button>
        )}

        {score !== null && (
          <h3>
            Your Score: {score}
          </h3>
        )}
      </div>
    </div>
  );
};

export default GeneralStudies;
