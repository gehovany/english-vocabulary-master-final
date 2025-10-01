import React, { useState, useEffect } from 'react';
import AudioPlayer from './components/AudioPlayer';
import ContextualWordCard from './components/ContextualWordCard';
import { lessons, getContextualLesson, contextualConfig } from './data/contextual_vocabulary';
import './App.css';

function App() {
  const [currentLesson, setCurrentLesson] = useState(1);
  const [studiedWords, setStudiedWords] = useState(new Set());
  const [showStats, setShowStats] = useState(false);

  // Carregar progresso do localStorage
  useEffect(() => {
    const saved = localStorage.getItem('contextual-english-progress');
    if (saved) {
      const data = JSON.parse(saved);
      setStudiedWords(new Set(data.studiedWords || []));
      setCurrentLesson(data.currentLesson || 1);
    }
  }, []);

  // Salvar progresso
  useEffect(() => {
    localStorage.setItem('contextual-english-progress', JSON.stringify({
      studiedWords: Array.from(studiedWords),
      currentLesson,
      lastAccess: new Date().toISOString()
    }));
  }, [studiedWords, currentLesson]);

  const lessonData = getContextualLesson(currentLesson);
  
  if (!lessonData) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-gray-800 mb-4">Lesson not found</h2>
          <p className="text-gray-600">Please select a valid lesson.</p>
        </div>
      </div>
    );
  }

  const handleWordStudied = (wordRank) => {
    setStudiedWords(prev => new Set([...prev, wordRank]));
  };

  // Calcular palavras novas e de revisão
  const newWords = lessonData.words.filter(word => word.isNew || (!word.isNew && !word.isReview));
  const reviewWords = lessonData.words.filter(word => word.isReview);
  
  const totalWords = lessonData.words.length;
  const studiedInLesson = lessonData.words.filter(word => studiedWords.has(word.rank)).length;
  const progressPercentage = totalWords > 0 ? (studiedInLesson / totalWords) * 100 : 0;

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      {/* Header */}
      <header className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex justify-between items-center">
            <div>
              <h1 className="text-2xl font-bold text-gray-900">
                English Vocabulary Master
              </h1>
              <p className="text-sm text-gray-600">
                Contextual Learning - 450 Most Common Words
              </p>
            </div>
            
            <div className="flex items-center gap-4">
              <button
                onClick={() => setShowStats(!showStats)}
                className="bg-indigo-100 hover:bg-indigo-200 text-indigo-700 px-4 py-2 rounded-lg font-medium transition-colors"
              >
                📊 Stats
              </button>
              
              <div className="text-right">
                <div className="text-sm font-medium text-gray-900">
                  Lesson {currentLesson}
                </div>
                <div className="text-xs text-gray-500">
                  {studiedInLesson}/{totalWords} words
                </div>
              </div>
            </div>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Progress Bar */}
        <div className="mb-8 bg-white rounded-lg shadow-sm p-6">
          <div className="flex justify-between items-center mb-2">
            <h2 className="text-lg font-semibold text-gray-800">
              {lessonData.title}
            </h2>
            <span className="text-sm text-gray-600">
              {progressPercentage.toFixed(1)}% Complete
            </span>
          </div>
          
          <div className="w-full bg-gray-200 rounded-full h-3 mb-4">
            <div 
              className="bg-gradient-to-r from-blue-500 to-indigo-600 h-3 rounded-full transition-all duration-300"
              style={{ width: `${progressPercentage}%` }}
            ></div>
          </div>

          <p className="text-sm text-gray-600 mb-4">{lessonData.subtitle}</p>

          {/* Lesson Info */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
            <div className="bg-blue-50 rounded-lg p-3">
              <div className="text-2xl font-bold text-blue-600">
                {lessonData.newWords}
              </div>
              <div className="text-xs text-blue-800">New Words</div>
            </div>
            
            <div className="bg-green-50 rounded-lg p-3">
              <div className="text-2xl font-bold text-green-600">
                {lessonData.reviewWords}
              </div>
              <div className="text-xs text-green-800">Review Words</div>
            </div>
            
            <div className="bg-purple-50 rounded-lg p-3">
              <div className="text-2xl font-bold text-purple-600">
                {lessonData.totalExpressions}
              </div>
              <div className="text-xs text-purple-800">Expressions</div>
            </div>
            
            <div className="bg-orange-50 rounded-lg p-3">
              <div className="text-2xl font-bold text-orange-600">
                {lessonData.estimatedTime}
              </div>
              <div className="text-xs text-orange-800">Est. Time</div>
            </div>
          </div>
        </div>

        {/* Stats Panel */}
        {showStats && (
          <div className="mb-8 bg-white rounded-lg shadow-sm p-6">
            <h3 className="text-lg font-semibold text-gray-800 mb-4">Learning Statistics</h3>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="text-center">
                <div className="text-3xl font-bold text-indigo-600 mb-2">
                  {studiedWords.size}
                </div>
                <div className="text-sm text-gray-600">Total Words Studied</div>
              </div>
              
              <div className="text-center">
                <div className="text-3xl font-bold text-green-600 mb-2">
                  {currentLesson}
                </div>
                <div className="text-sm text-gray-600">Current Lesson</div>
              </div>
              
              <div className="text-center">
                <div className="text-3xl font-bold text-purple-600 mb-2">
                  {((studiedWords.size / contextualConfig.totalWords) * 100).toFixed(1)}%
                </div>
                <div className="text-sm text-gray-600">Overall Progress</div>
              </div>
            </div>
          </div>
        )}

        {/* Audio Player */}
        <div className="mb-8">
          <AudioPlayer 
            audioFile={lessonData.audioFile}
            storyText={lessonData.storyText}
            title={lessonData.audioTitle}
            subtitle={lessonData.audioSubtitle}
          />
        </div>

        {/* Navigation */}
        <div className="mb-8 flex justify-center gap-4">
          <button
            onClick={() => setCurrentLesson(prev => Math.max(1, prev - 1))}
            disabled={currentLesson === 1}
            className="bg-gray-500 hover:bg-gray-600 disabled:bg-gray-300 text-white px-6 py-2 rounded-lg font-medium transition-colors"
          >
            ← Previous Lesson
          </button>
          
          <span className="flex items-center px-4 py-2 bg-white rounded-lg shadow-sm font-medium">
            Lesson {currentLesson} of {contextualConfig.totalLessons}
          </span>
          
          <button
            onClick={() => setCurrentLesson(prev => Math.min(contextualConfig.totalLessons, prev + 1))}
            disabled={currentLesson === contextualConfig.totalLessons}
            className="bg-indigo-500 hover:bg-indigo-600 disabled:bg-gray-300 text-white px-6 py-2 rounded-lg font-medium transition-colors"
          >
            Next Lesson →
          </button>
        </div>

        {/* New Words Section */}
        {newWords.length > 0 && (
          <div className="mb-8">
            <h2 className="text-xl font-bold text-gray-800 mb-6 flex items-center gap-2">
              🆕 New Words - Contextual Expressions
              <span className="text-sm bg-blue-100 text-blue-800 px-2 py-1 rounded-full">
                {newWords.length} words
              </span>
            </h2>
            
            <div className="grid gap-6 md:grid-cols-1 lg:grid-cols-2">
              {newWords.map((word) => (
                <ContextualWordCard
                  key={word.rank}
                  wordData={word}
                  onStudied={handleWordStudied}
                />
              ))}
            </div>
          </div>
        )}

        {/* Review Words Section */}
        {reviewWords.length > 0 && (
          <div className="mb-8">
            <h2 className="text-xl font-bold text-gray-800 mb-6 flex items-center gap-2">
              🔄 Review Words
              <span className="text-sm bg-green-100 text-green-800 px-2 py-1 rounded-full">
                {reviewWords.length} words
              </span>
            </h2>
            
            <div className="grid gap-6 md:grid-cols-1 lg:grid-cols-2">
              {reviewWords.map((word) => (
                <ContextualWordCard
                  key={`review-${word.rank}`}
                  wordData={word}
                  onStudied={handleWordStudied}
                />
              ))}
            </div>
          </div>
        )}

        {/* Lesson Completion */}
        {progressPercentage === 100 && (
          <div className="bg-green-50 border border-green-200 rounded-lg p-6 text-center">
            <div className="text-4xl mb-4">🎉</div>
            <h3 className="text-xl font-bold text-green-800 mb-2">
              Lesson {currentLesson} Complete!
            </h3>
            <p className="text-green-700 mb-4">
              Congratulations! You've studied all words in this lesson.
            </p>
            {currentLesson < contextualConfig.totalLessons && (
              <button
                onClick={() => setCurrentLesson(prev => prev + 1)}
                className="bg-green-600 hover:bg-green-700 text-white px-6 py-3 rounded-lg font-medium transition-colors"
              >
                Continue to Lesson {currentLesson + 1} →
              </button>
            )}
          </div>
        )}
      </div>

      {/* Footer */}
      <footer className="bg-white border-t mt-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="text-center text-gray-600">
            <p className="mb-2">
              <strong>English Vocabulary Master</strong> - Contextual Learning System
            </p>
            <p className="text-sm">
              Learning {contextualConfig.totalWords} most common words through real expressions and contexts
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;
