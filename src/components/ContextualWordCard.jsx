import React, { useState } from 'react';

const ContextualWordCard = ({ wordData, onStudied }) => {
  const [currentExpression, setCurrentExpression] = useState(0);
  const [showAllExpressions, setShowAllExpressions] = useState(false);

  if (!wordData || !wordData.expressions) {
    return null;
  }

  // IMPLEMENTAÇÃO CORRIGIDA DOS LINKS EXTERNOS
  const handleGetYarnClick = (expression) => {
    try {
      // Usar a expressão completa para GetYarn
      const searchText = encodeURIComponent(expression.text);
      const getYarnUrl = `https://getyarn.io/yarn-find?text=${searchText}`;
      
      console.log('🎬 Abrindo GetYarn:', getYarnUrl);
      
      // Abrir em nova aba
      const newWindow = window.open(getYarnUrl, '_blank', 'noopener,noreferrer');
      
      // Fallback se popup blocker ativo
      if (!newWindow) {
        window.location.href = getYarnUrl;
      }
      
      if (onStudied) onStudied(wordData.rank);
    } catch (error) {
      console.error('Erro ao abrir GetYarn:', error);
      // Fallback direto
      window.location.href = `https://getyarn.io/yarn-find?text=${encodeURIComponent(expression.text)}`;
    }
  };

  const handleYouGlishClick = (expression) => {
    try {
      // Usar apenas a palavra principal para YouGlish (mais efetivo)
      const word = encodeURIComponent(wordData.word);
      const youGlishUrl = `https://youglish.com/pronounce/${word}/english`;
      
      console.log('🎧 Abrindo YouGlish:', youGlishUrl);
      
      // Abrir em nova aba
      const newWindow = window.open(youGlishUrl, '_blank', 'noopener,noreferrer');
      
      // Fallback se popup blocker ativo
      if (!newWindow) {
        window.location.href = youGlishUrl;
      }
      
      if (onStudied) onStudied(wordData.rank);
    } catch (error) {
      console.error('Erro ao abrir YouGlish:', error);
      // Fallback direto
      window.location.href = `https://youglish.com/pronounce/${encodeURIComponent(wordData.word)}/english`;
    }
  };

  const renderHighlightedText = (text, highlighted) => {
    if (!highlighted || highlighted.length === 0) {
      return text;
    }

    let result = text;
    highlighted.forEach(word => {
      const regex = new RegExp(`\\*\\*${word}\\*\\*`, 'gi');
      result = result.replace(regex, `<mark class="bg-yellow-200 px-1 rounded font-semibold">${word}</mark>`);
    });

    return <span dangerouslySetInnerHTML={{ __html: result }} />;
  };

  const currentExp = wordData.expressions[currentExpression];

  return (
    <div className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition-all duration-200 border border-gray-200">
      {/* Header com palavra e ranking */}
      <div className="flex justify-between items-start mb-4">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="text-xs bg-blue-100 text-blue-800 px-2 py-1 rounded-full font-medium">
              #{wordData.rank}
            </span>
            <span className="text-xs bg-green-100 text-green-800 px-2 py-1 rounded-full">
              {wordData.frequency || wordData.frequencyScore || '99%'} freq
            </span>
          </div>
          <h3 className="text-2xl font-bold text-gray-800 mb-1">
            {wordData.word}
          </h3>
          <p className="text-sm text-gray-600 italic">
            {wordData.meaning_pt || wordData.meaning}
          </p>
        </div>
      </div>

      {/* Expressão atual em destaque */}
      <div className="mb-4 p-4 bg-gradient-to-r from-blue-50 to-indigo-50 rounded-lg border-l-4 border-blue-400">
        <div className="flex justify-between items-start mb-2">
          <span className="text-xs bg-blue-200 text-blue-800 px-2 py-1 rounded-full">
            {currentExp.category}
          </span>
          <span className="text-xs text-gray-500">
            {currentExpression + 1} of {wordData.expressions.length}
          </span>
        </div>
        
        <p className="text-lg leading-relaxed text-gray-800 mb-3">
          {renderHighlightedText(currentExp.text, currentExp.highlighted)}
        </p>

        {/* Botões de navegação entre expressões */}
        <div className="flex justify-between items-center mb-3">
          <button
            onClick={() => setCurrentExpression(prev => 
              prev > 0 ? prev - 1 : wordData.expressions.length - 1
            )}
            className="text-sm bg-gray-100 hover:bg-gray-200 px-3 py-1 rounded-full transition-colors"
          >
            ← Previous
          </button>
          
          <button
            onClick={() => setShowAllExpressions(!showAllExpressions)}
            className="text-sm bg-indigo-100 hover:bg-indigo-200 text-indigo-700 px-3 py-1 rounded-full transition-colors"
          >
            {showAllExpressions ? 'Hide All' : 'Show All'}
          </button>
          
          <button
            onClick={() => setCurrentExpression(prev => 
              prev < wordData.expressions.length - 1 ? prev + 1 : 0
            )}
            className="text-sm bg-gray-100 hover:bg-gray-200 px-3 py-1 rounded-full transition-colors"
          >
            Next →
          </button>
        </div>

        {/* Links GetYarn e YouGlish CORRIGIDOS */}
        <div className="flex gap-2">
          <button
            onClick={() => handleGetYarnClick(currentExp)}
            className="flex-1 bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 hover:shadow-md active:scale-95"
            title={`Ver exemplos de "${currentExp.text}" em filmes e séries`}
            type="button"
          >
            🎬 GetYarn
          </button>
          
          <button
            onClick={() => handleYouGlishClick(currentExp)}
            className="flex-1 bg-green-500 hover:bg-green-600 text-white px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 hover:shadow-md active:scale-95"
            title={`Ouvir pronúncia de "${wordData.word}" por falantes nativos`}
            type="button"
          >
            🎧 YouGlish
          </button>
        </div>
      </div>

      {/* Todas as expressões (quando expandido) */}
      {showAllExpressions && (
        <div className="space-y-3">
          <h4 className="text-sm font-semibold text-gray-700 border-b pb-1">
            All Expressions for "{wordData.word}":
          </h4>
          
          {wordData.expressions.map((expression, index) => (
            <div 
              key={index} 
              className={`p-3 rounded-lg border ${
                index === currentExpression 
                  ? 'bg-blue-50 border-blue-200' 
                  : 'bg-gray-50 border-gray-200'
              }`}
            >
              <div className="flex justify-between items-start mb-2">
                <span className="text-xs bg-gray-200 text-gray-700 px-2 py-1 rounded-full">
                  {expression.category}
                </span>
                <button
                  onClick={() => setCurrentExpression(index)}
                  className="text-xs text-blue-600 hover:text-blue-800"
                  type="button"
                >
                  Select
                </button>
              </div>
              
              <p className="text-sm text-gray-700 mb-2">
                {renderHighlightedText(expression.text, expression.highlighted)}
              </p>
              
              <div className="flex gap-2">
                <button
                  onClick={() => handleGetYarnClick(expression)}
                  className="text-xs bg-blue-100 hover:bg-blue-200 text-blue-700 px-2 py-1 rounded transition-colors active:scale-95"
                  type="button"
                >
                  🎬 GetYarn
                </button>
                <button
                  onClick={() => handleYouGlishClick(expression)}
                  className="text-xs bg-green-100 hover:bg-green-200 text-green-700 px-2 py-1 rounded transition-colors active:scale-95"
                  type="button"
                >
                  🎧 YouGlish
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Estatísticas da palavra */}
      <div className="mt-4 pt-3 border-t border-gray-200">
        <div className="flex justify-between text-xs text-gray-500">
          <span>{wordData.expressions.length} expressions</span>
          <span>Rank #{wordData.rank} of 6000</span>
        </div>
      </div>
    </div>
  );
};

export default ContextualWordCard;
