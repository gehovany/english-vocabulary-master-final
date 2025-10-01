import React from 'react';
import { Button } from '@/components/ui/button';
import { ExternalLink, Play, RotateCcw } from 'lucide-react';

/**
 * Componente WordCard para exibir informações de uma palavra:
 * - Palavra, exemplo, tradução
 * - Links robustos para GetYarn e YouGlish com múltiplos fallbacks
 * - Tratamento defensivo de erro para popups bloqueados
 * - Indicação visual de palavra nova vs revisão
 * - Implementa as melhores práticas do PDF de códigos comentados
 */
const WordCard = ({ word, isReview = false, onStudied }) => {
  
  // Função para abrir GetYarn usando location.href como alternativa
  const handleGetYarnClick = (e) => {
    e.preventDefault();
    try {
      // Tentar window.open primeiro
      const newWindow = window.open(word.getyarn, '_blank', 'noopener,noreferrer');
      
      // Se não funcionou, usar location.href
      if (!newWindow) {
        window.location.href = word.getyarn;
      }
    } catch (error) {
      // Fallback final - redirecionar na mesma aba
      window.location.href = word.getyarn;
    }
    if (onStudied) onStudied(word.rank);
  };

  // Função para abrir YouGlish usando location.href como alternativa
  const handleYouGlishClick = (e) => {
    e.preventDefault();
    try {
      // Tentar window.open primeiro
      const newWindow = window.open(word.youglish, '_blank', 'noopener,noreferrer');
      
      // Se não funcionou, usar location.href
      if (!newWindow) {
        window.location.href = word.youglish;
      }
    } catch (error) {
      // Fallback final - redirecionar na mesma aba
      window.location.href = word.youglish;
    }
    if (onStudied) onStudied(word.rank);
  };

  return (
    <div className={`
      bg-card border rounded-lg p-4 shadow-sm transition-all duration-200 hover:shadow-md
      ${isReview ? 'border-amber-200 bg-amber-50/50 dark:border-amber-800 dark:bg-amber-950/20' : 'border-border'}
    `}>
      {/* Header com ranking e indicador de revisão */}
      <div className="flex items-start justify-between mb-3">
        <div className="flex items-center gap-2">
          <span className="text-xs font-medium text-muted-foreground">
            #{word?.rank || 0}
          </span>
          {/* Badge de revisão se aplicável */}
          {isReview && (
            <span className="text-xs bg-amber-100 text-amber-800 px-2 py-0.5 rounded-full dark:bg-amber-900 dark:text-amber-200">
              Revisão
            </span>
          )}
        </div>
        {/* Indicador de frequência */}
        <div className="text-xs text-muted-foreground">
          Frequência: Top {word?.rank || 0}
        </div>
      </div>

      {/* Conteúdo principal da palavra */}
      <div className="mb-4">
        {/* Palavra em destaque */}
        <h3 className="text-2xl font-bold text-foreground mb-2">
          {word.word}
        </h3>
        
        {/* Exemplo com palavra destacada */}
        <p className="text-sm text-muted-foreground mb-2" 
           dangerouslySetInnerHTML={{ __html: word.example }} />
        
        {/* Tradução em português */}
        <p className="text-sm font-medium text-primary">
          {word.meaning}
        </p>
      </div>

      {/* Botões de ação com melhorias visuais */}
      <div className="flex gap-2">
        {/* 🎬 BOTÃO GETYARN (tema azul) */}
        <Button
          onClick={handleGetYarnClick}
          variant="outline"
          size="sm"
          title={`Ver exemplos da palavra "${word.word}" em filmes e séries`}
          className="flex-1 text-xs gap-1.5 hover:bg-blue-50 hover:border-blue-200 hover:text-blue-700 dark:hover:bg-blue-950 dark:hover:border-blue-800 dark:hover:text-blue-300 transition-all duration-200 hover:shadow-md"
        >
          <Play className="h-3 w-3" />
          GetYarn
          <ExternalLink className="h-3 w-3" />
        </Button>
        
        {/* 🔊 BOTÃO YOUGLISH (tema verde) */}
        <Button
          onClick={handleYouGlishClick}
          variant="outline"
          size="sm"
          title={`Ouvir pronúncia da palavra "${word.word}" por falantes nativos`}
          className="flex-1 text-xs gap-1.5 hover:bg-green-50 hover:border-green-200 hover:text-green-700 dark:hover:bg-green-950 dark:hover:border-green-800 dark:hover:text-green-300 transition-all duration-200 hover:shadow-md"
        >
          <RotateCcw className="h-3 w-3" />
          YouGlish
          <ExternalLink className="h-3 w-3" />
        </Button>
      </div>
    </div>
  );
};

export default WordCard;
