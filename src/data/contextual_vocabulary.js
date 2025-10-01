// Sistema Contextualizado - Palavras em Expressões Reais (2-25 palavras)
// ENGLISH VOCABULARY MASTER - DADOS EXPANDIDOS
// 3 Lições com 150 palavras cada + sistema de revisão

// Lista das 450 palavras mais comuns
const top450Words = [
  // 1-150: Lição 1
  "the", "of", "and", "a", "to", "in", "is", "you", "that", "it",
  "he", "for", "was", "on", "are", "as", "not", "but", "what", "all",
  "were", "when", "we", "there", "can", "an", "your", "which", "their", "said",
  "if", "do", "into", "has", "more", "her", "two", "like", "him", "see",
  "time", "could", "no", "make", "than", "first", "been", "its", "water", "long",
  "little", "very", "after", "words", "called", "just", "where", "most", "know", "get",
  "through", "back", "much", "before", "think", "also", "around", "another", "came", "come",
  "work", "three", "word", "must", "because", "does", "part", "even", "place", "well",
  "such", "his", "they", "at", "be", "this", "from", "I", "have", "or",
  "by", "one", "had", "will", "each", "about", "how", "up", "out", "them",
  "then", "she", "many", "some", "so", "these", "would", "who", "now", "people",
  "my", "made", "over", "did", "down", "only", "way", "find", "use", "may",
  "other", "good", "new", "write", "our", "used", "me", "man", "too", "any",
  "day", "same", "right", "look", "here", "take", "why", "things", "help", "put",
  "years", "different", "away", "again", "off", "went", "old", "number", "great", "tell",
  
  // 151-300: Lição 2 (novas)
  "men", "say", "small", "every", "found", "still", "between", "name", "should", "home",
  "big", "give", "air", "line", "set", "own", "under", "read", "last", "never",
  "us", "left", "end", "along", "while", "might", "next", "sound", "below", "saw",
  "something", "thought", "both", "few", "those", "always", "show", "large", "often", "together",
  "asked", "house", "don't", "world", "going", "want", "school", "important", "until", "form",
  "food", "keep", "children", "feet", "land", "side", "without", "boy", "once", "animal",
  "life", "enough", "took", "sometimes", "four", "head", "above", "kind", "began", "almost",
  "live", "page", "got", "earth", "need", "far", "hand", "high", "year", "mother",
  "light", "country", "father", "let", "night", "picture", "being", "study", "second", "soon",
  "story", "since", "white", "ever", "paper", "hard", "near", "sentence", "better", "best",
  "across", "during", "today", "however", "sure", "knew", "it's", "try", "told", "young",
  "sun", "thing", "whole", "hear", "example", "heard", "several", "change", "answer", "room",
  "sea", "against", "top", "turned", "learn", "point", "city", "play", "toward", "five",
  "himself", "usually", "money", "seen", "didn't", "car", "morning", "I'm", "body", "upon",
  "family", "later", "turn", "move", "face", "door", "cut", "done", "group", "true",
  
  // 301-450: Lição 3 (novas)
  "half", "red", "fish", "plants", "living", "black", "eat", "short", "United", "run",
  "book", "gave", "order", "open", "ground", "cold", "really", "table", "remember", "tree",
  "course", "front", "American", "space", "inside", "ago", "sad", "early", "I'll", "learned",
  "brought", "close", "nothing", "though", "idea", "before", "lived", "became", "add", "become",
  "grow", "draw", "yet", "less", "wind", "behind", "cannot", "letter", "among", "able",
  "dog", "shown", "mean", "English", "rest", "perhaps", "certain", "six", "feel", "fire",
  "ready", "green", "yes", "built", "special", "ran", "full", "town", "complete", "oh",
  "person", "hot", "anything", "hold", "state", "list", "stood", "hundred", "ten", "fast",
  "felt", "kept", "notice", "can't", "strong", "voice", "probably", "area", "horse", "matter",
  "base", "damage", "distance", "heart", "sit", "hope", "snow", "brought", "heat", "full",
  "free", "mind", "final", "fell", "doesn't", "act", "why", "ask", "men", "change",
  "went", "light", "kind", "off", "need", "house", "picture", "try", "us", "again",
  "animal", "point", "mother", "world", "near", "build", "self", "earth", "father", "head",
  "stand", "own", "page", "should", "country", "found", "answer", "school", "grow", "study",
  "still", "learn", "plant", "cover", "food", "sun", "four", "between", "state", "keep"
];

// Função para gerar expressões contextualizadas para uma palavra
function generateExpressions(word, rank) {
  const expressions = [];
  
  // Expressões baseadas na frequência e contexto da palavra
  const commonExpressions = {
    // Artigos e preposições
    "the": [
      { text: `**the** book is on **the** table`, category: "daily_life", highlighted: ["the"], getyarn: `https://getyarn.io/yarn-find?text=${encodeURIComponent("the book is on the table")}`, youglish: `https://youglish.com/pronounce/${encodeURIComponent("the book is on the table")}/english?` },
      { text: `Where is **the** bathroom?`, category: "questions", highlighted: ["the"], getyarn: `https://getyarn.io/yarn-find?text=${encodeURIComponent("where is the bathroom")}`, youglish: `https://youglish.com/pronounce/${encodeURIComponent("where is the bathroom")}/english?` },
      { text: `I love **the** way you smile`, category: "emotions", highlighted: ["the"], getyarn: `https://getyarn.io/yarn-find?text=${encodeURIComponent("I love the way you smile")}`, youglish: `https://youglish.com/pronounce/${encodeURIComponent("I love the way you smile")}/english?` }
    ],
    "of": [
      { text: `A cup **of** coffee, please`, category: "daily_life", highlighted: ["of"], getyarn: `https://getyarn.io/yarn-find?text=${encodeURIComponent("a cup of coffee please")}`, youglish: `https://youglish.com/pronounce/${encodeURIComponent("a cup of coffee please")}/english?` },
      { text: `One **of** my friends`, category: "relationships", highlighted: ["of"], getyarn: `https://getyarn.io/yarn-find?text=${encodeURIComponent("one of my friends")}`, youglish: `https://youglish.com/pronounce/${encodeURIComponent("one of my friends")}/english?` },
      { text: `The end **of** the story`, category: "narrative", highlighted: ["of"], getyarn: `https://getyarn.io/yarn-find?text=${encodeURIComponent("the end of the story")}`, youglish: `https://youglish.com/pronounce/${encodeURIComponent("the end of the story")}/english?` }
    ],
    "and": [
      { text: `You **and** me together`, category: "relationships", highlighted: ["and"], getyarn: `https://getyarn.io/yarn-find?text=${encodeURIComponent("you and me together")}`, youglish: `https://youglish.com/pronounce/${encodeURIComponent("you and me together")}/english?` },
      { text: `Coffee **and** cake`, category: "food", highlighted: ["and"], getyarn: `https://getyarn.io/yarn-find?text=${encodeURIComponent("coffee and cake")}`, youglish: `https://youglish.com/pronounce/${encodeURIComponent("coffee and cake")}/english?` },
      { text: `Come **and** see this`, category: "invitations", highlighted: ["and"], getyarn: `https://getyarn.io/yarn-find?text=${encodeURIComponent("come and see this")}`, youglish: `https://youglish.com/pronounce/${encodeURIComponent("come and see this")}/english?` }
    ]
  };

  // Se a palavra tem expressões definidas, use-as
  if (commonExpressions[word]) {
    return commonExpressions[word];
  }

  // Caso contrário, gere expressões genéricas
  return [
    { 
      text: `I **${word}** every day`, 
      category: "daily_routine", 
      highlighted: [word],
      getyarn: `https://getyarn.io/yarn-find?text=${encodeURIComponent(`I ${word} every day`)}`,
      youglish: `https://youglish.com/pronounce/${encodeURIComponent(`I ${word} every day`)}/english?`
    },
    { 
      text: `**${word}** is important`, 
      category: "opinions", 
      highlighted: [word],
      getyarn: `https://getyarn.io/yarn-find?text=${encodeURIComponent(`${word} is important`)}`,
      youglish: `https://youglish.com/pronounce/${encodeURIComponent(`${word} is important`)}/english?`
    },
    { 
      text: `Let's talk about **${word}**`, 
      category: "conversation", 
      highlighted: [word],
      getyarn: `https://getyarn.io/yarn-find?text=${encodeURIComponent(`let's talk about ${word}`)}`,
      youglish: `https://youglish.com/pronounce/${encodeURIComponent(`let's talk about ${word}`)}/english?`
    }
  ];
}

// Gerar dados das palavras para cada lição
function generateLessonWords(startRank, endRank, isReview = false) {
  const words = [];
  
  for (let i = startRank; i <= endRank; i++) {
    const word = top450Words[i - 1];
    if (word) {
      const expressions = generateExpressions(word, i);
      
      words.push({
        rank: i,
        word: word,
        meaning_pt: getPortugueseMeaning(word),
        frequency: `${(100 - (i - 1) * 0.01).toFixed(2)}%`,
        expressions: expressions,
        isNew: !isReview,
        isReview: isReview
      });
    }
  }
  
  return words;
}

// Função para obter significado em português (simplificada)
function getPortugueseMeaning(word) {
  const meanings = {
    "the": "artigo definido (o, a, os, as)",
    "of": "preposição (de, do, da)",
    "and": "conjunção (e)",
    "a": "artigo indefinido (um, uma)",
    "to": "preposição (para, a)",
    "in": "preposição (em, dentro)",
    "is": "verbo ser/estar (é, está)",
    "you": "pronome (você, tu)",
    "that": "pronome/conjunção (que, aquele)",
    "it": "pronome (isso, isto)",
    "he": "pronome (ele)",
    "for": "preposição (para, por)",
    "was": "verbo ser/estar passado (era, estava)",
    "on": "preposição (em, sobre)",
    "are": "verbo ser/estar (são, estão)",
    "as": "conjunção/advérbio (como, enquanto)",
    "not": "advérbio de negação (não)",
    "but": "conjunção (mas, porém)",
    "what": "pronome interrogativo (o que, que)",
    "all": "pronome/adjetivo (todo, tudo)",
    "were": "verbo ser/estar passado (eram, estavam)",
    "when": "advérbio/conjunção (quando)",
    "we": "pronome (nós)",
    "there": "advérbio (lá, ali)",
    "can": "verbo modal (poder, conseguir)",
    "an": "artigo indefinido (um, uma)",
    "your": "pronome possessivo (seu, sua)",
    "which": "pronome relativo (que, qual)",
    "their": "pronome possessivo (deles, delas)",
    "said": "verbo dizer passado (disse)",
    "if": "conjunção (se)",
    "do": "verbo auxiliar (fazer)",
    "into": "preposição (para dentro)",
    "has": "verbo ter (tem)",
    "more": "advérbio/adjetivo (mais)",
    "her": "pronome possessivo (dela)",
    "two": "numeral (dois)",
    "like": "verbo/preposição (gostar, como)",
    "him": "pronome (ele)",
    "see": "verbo (ver)",
    "time": "substantivo (tempo, hora)",
    "could": "verbo modal passado (poderia)",
    "no": "advérbio/adjetivo (não, nenhum)",
    "make": "verbo (fazer, criar)",
    "than": "conjunção (que, do que)",
    "first": "adjetivo/advérbio (primeiro)",
    "been": "particípio do verbo ser/estar",
    "its": "pronome possessivo (seu, sua - neutro)",
    "water": "substantivo (água)",
    "long": "adjetivo (longo, comprido)",
    "little": "adjetivo (pequeno, pouco)",
    "very": "advérbio (muito)",
    "after": "preposição/advérbio (depois)",
    "words": "substantivo (palavras)",
    "called": "verbo chamar passado (chamou)",
    "just": "advérbio (apenas, só)",
    "where": "advérbio (onde)",
    "most": "advérbio/adjetivo (mais, maioria)",
    "know": "verbo (saber, conhecer)",
    "get": "verbo (obter, conseguir)",
    "through": "preposição (através)",
    "back": "advérbio/substantivo (de volta, costas)",
    "much": "advérbio/adjetivo (muito)",
    "before": "preposição/advérbio (antes)",
    "think": "verbo (pensar)",
    "also": "advérbio (também)",
    "around": "preposição/advérbio (ao redor)",
    "another": "adjetivo/pronome (outro)",
    "came": "verbo vir passado (veio)",
    "come": "verbo (vir)",
    "work": "substantivo/verbo (trabalho, trabalhar)",
    "three": "numeral (três)",
    "word": "substantivo (palavra)",
    "must": "verbo modal (dever)",
    "because": "conjunção (porque)",
    "does": "verbo auxiliar (faz)",
    "part": "substantivo (parte)",
    "even": "advérbio (até mesmo)",
    "place": "substantivo (lugar)",
    "well": "advérbio/adjetivo (bem)",
    "such": "adjetivo/advérbio (tal)",
    "his": "pronome possessivo (dele)",
    "they": "pronome (eles, elas)",
    "at": "preposição (em, a)",
    "be": "verbo ser/estar (ser)",
    "this": "pronome/adjetivo (este, isso)",
    "from": "preposição (de, desde)",
    "I": "pronome (eu)",
    "have": "verbo (ter)",
    "or": "conjunção (ou)",
    "by": "preposição (por, perto)",
    "one": "numeral/pronome (um, uma)",
    "had": "verbo ter passado (tinha)",
    "will": "verbo modal futuro (irá)",
    "each": "adjetivo/pronome (cada)",
    "about": "preposição (sobre, cerca de)",
    "how": "advérbio (como)",
    "up": "advérbio/preposição (para cima)",
    "out": "advérbio/preposição (fora)",
    "them": "pronome (eles, elas - objeto)",
    "then": "advérbio (então)",
    "she": "pronome (ela)",
    "many": "adjetivo/pronome (muitos)",
    "some": "adjetivo/pronome (alguns)",
    "so": "advérbio/conjunção (tão, então)",
    "these": "pronome/adjetivo (estes)",
    "would": "verbo modal (seria)",
    "who": "pronome (quem)",
    "now": "advérbio (agora)",
    "people": "substantivo (pessoas)",
    "my": "pronome possessivo (meu, minha)",
    "made": "verbo fazer passado (fez)",
    "over": "preposição/advérbio (sobre, acabado)",
    "did": "verbo auxiliar passado (fez)",
    "down": "advérbio/preposição (para baixo)",
    "only": "advérbio/adjetivo (apenas, único)",
    "way": "substantivo (caminho, maneira)",
    "find": "verbo (encontrar)",
    "use": "verbo/substantivo (usar, uso)",
    "may": "verbo modal (pode, talvez)",
    "other": "adjetivo/pronome (outro)",
    "good": "adjetivo (bom)",
    "new": "adjetivo (novo)",
    "write": "verbo (escrever)",
    "our": "pronome possessivo (nosso)",
    "used": "verbo usar passado (usou)",
    "me": "pronome (me, mim)",
    "man": "substantivo (homem)",
    "too": "advérbio (também, demais)",
    "any": "adjetivo/pronome (qualquer)",
    "day": "substantivo (dia)",
    "same": "adjetivo (mesmo)",
    "right": "adjetivo/advérbio (certo, direita)",
    "look": "verbo (olhar)",
    "here": "advérbio (aqui)",
    "take": "verbo (pegar, levar)",
    "why": "advérbio (por que)",
    "things": "substantivo (coisas)",
    "help": "verbo/substantivo (ajudar, ajuda)",
    "put": "verbo (colocar)",
    "years": "substantivo (anos)",
    "different": "adjetivo (diferente)",
    "away": "advérbio (longe)",
    "again": "advérbio (novamente)",
    "off": "advérbio/preposição (desligado, fora)",
    "went": "verbo ir passado (foi)",
    "old": "adjetivo (velho)",
    "number": "substantivo (número)",
    "great": "adjetivo (grande, ótimo)",
    "tell": "verbo (contar, dizer)",
    "men": "substantivo (homens)",
    "say": "verbo (dizer)",
    "small": "adjetivo (pequeno)",
    "every": "adjetivo (cada, todo)",
    "found": "verbo encontrar passado (encontrou)",
    "still": "advérbio/adjetivo (ainda, parado)",
    "between": "preposição (entre)",
    "name": "substantivo (nome)",
    "should": "verbo modal (deveria)",
    "home": "substantivo (casa, lar)",
    "big": "adjetivo (grande)",
    "give": "verbo (dar)",
    "air": "substantivo (ar)",
    "line": "substantivo (linha)",
    "set": "verbo/substantivo (definir, conjunto)",
    "own": "adjetivo/verbo (próprio, possuir)",
    "under": "preposição (sob, embaixo)",
    "read": "verbo (ler)",
    "last": "adjetivo/advérbio (último)",
    "never": "advérbio (nunca)",
    "us": "pronome (nós - objeto)",
    "left": "verbo/adjetivo (deixou, esquerda)",
    "end": "substantivo/verbo (fim, terminar)",
    "along": "preposição/advérbio (ao longo)",
    "while": "conjunção (enquanto)",
    "might": "verbo modal (poderia)",
    "next": "adjetivo/advérbio (próximo)",
    "sound": "substantivo/verbo (som, soar)",
    "below": "preposição/advérbio (abaixo)",
    "saw": "verbo ver passado (viu)",
    "something": "pronome (algo)",
    "thought": "substantivo/verbo (pensamento, pensou)",
    "both": "adjetivo/pronome (ambos)",
    "few": "adjetivo/pronome (poucos)",
    "those": "pronome/adjetivo (aqueles)",
    "always": "advérbio (sempre)",
    "show": "verbo/substantivo (mostrar, show)",
    "large": "adjetivo (grande)",
    "often": "advérbio (frequentemente)",
    "together": "advérbio (juntos)",
    "asked": "verbo perguntar passado (perguntou)",
    "house": "substantivo (casa)",
    "don't": "contração (não)",
    "world": "substantivo (mundo)",
    "going": "verbo ir gerúndio (indo)",
    "want": "verbo (querer)",
    "school": "substantivo (escola)",
    "important": "adjetivo (importante)",
    "until": "preposição/conjunção (até)",
    "form": "substantivo/verbo (forma, formar)",
    "food": "substantivo (comida)",
    "keep": "verbo (manter)",
    "children": "substantivo (crianças)",
    "feet": "substantivo (pés)",
    "land": "substantivo (terra)",
    "side": "substantivo (lado)",
    "without": "preposição (sem)",
    "boy": "substantivo (menino)",
    "once": "advérbio (uma vez)",
    "animal": "substantivo (animal)",
    "life": "substantivo (vida)",
    "enough": "advérbio/adjetivo (suficiente)",
    "took": "verbo pegar passado (pegou)",
    "sometimes": "advérbio (às vezes)",
    "four": "numeral (quatro)",
    "head": "substantivo (cabeça)",
    "above": "preposição/advérbio (acima)",
    "kind": "substantivo/adjetivo (tipo, gentil)",
    "began": "verbo começar passado (começou)",
    "almost": "advérbio (quase)",
    "live": "verbo (viver)",
    "page": "substantivo (página)",
    "got": "verbo obter passado (obteve)",
    "earth": "substantivo (terra)",
    "need": "verbo/substantivo (precisar, necessidade)",
    "far": "advérbio/adjetivo (longe)",
    "hand": "substantivo (mão)",
    "high": "adjetivo/advérbio (alto)",
    "year": "substantivo (ano)",
    "mother": "substantivo (mãe)",
    "light": "substantivo/adjetivo (luz, leve)",
    "country": "substantivo (país)",
    "father": "substantivo (pai)",
    "let": "verbo (deixar)",
    "night": "substantivo (noite)",
    "picture": "substantivo (foto, imagem)",
    "being": "verbo ser gerúndio (sendo)",
    "study": "verbo/substantivo (estudar, estudo)",
    "second": "adjetivo/substantivo (segundo)",
    "soon": "advérbio (em breve)",
    "story": "substantivo (história)",
    "since": "preposição/conjunção (desde)",
    "white": "adjetivo (branco)",
    "ever": "advérbio (sempre, já)",
    "paper": "substantivo (papel)",
    "hard": "adjetivo/advérbio (difícil, duro)",
    "near": "preposição/advérbio (perto)",
    "sentence": "substantivo (frase)",
    "better": "adjetivo/advérbio (melhor)",
    "best": "adjetivo/advérbio (melhor)",
    "across": "preposição/advérbio (através)",
    "during": "preposição (durante)",
    "today": "advérbio/substantivo (hoje)",
    "however": "advérbio (no entanto)",
    "sure": "adjetivo/advérbio (certo)",
    "knew": "verbo saber passado (sabia)",
    "it's": "contração (é)",
    "try": "verbo (tentar)",
    "told": "verbo contar passado (contou)",
    "young": "adjetivo (jovem)",
    "sun": "substantivo (sol)",
    "thing": "substantivo (coisa)",
    "whole": "adjetivo (inteiro)",
    "hear": "verbo (ouvir)",
    "example": "substantivo (exemplo)",
    "heard": "verbo ouvir passado (ouviu)",
    "several": "adjetivo (vários)",
    "change": "verbo/substantivo (mudar, mudança)",
    "answer": "substantivo/verbo (resposta, responder)",
    "room": "substantivo (quarto)",
    "sea": "substantivo (mar)",
    "against": "preposição (contra)",
    "top": "substantivo/adjetivo (topo, superior)",
    "turned": "verbo virar passado (virou)",
    "learn": "verbo (aprender)",
    "point": "substantivo/verbo (ponto, apontar)",
    "city": "substantivo (cidade)",
    "play": "verbo/substantivo (jogar, peça)",
    "toward": "preposição (em direção a)",
    "five": "numeral (cinco)",
    "himself": "pronome reflexivo (ele mesmo)",
    "usually": "advérbio (geralmente)",
    "money": "substantivo (dinheiro)",
    "seen": "verbo ver particípio (visto)",
    "didn't": "contração (não)",
    "car": "substantivo (carro)",
    "morning": "substantivo (manhã)",
    "I'm": "contração (eu sou/estou)",
    "body": "substantivo (corpo)",
    "upon": "preposição (sobre)",
    "family": "substantivo (família)",
    "later": "advérbio (mais tarde)",
    "turn": "verbo/substantivo (virar, vez)",
    "move": "verbo/substantivo (mover, movimento)",
    "face": "substantivo/verbo (rosto, enfrentar)",
    "door": "substantivo (porta)",
    "cut": "verbo/substantivo (cortar, corte)",
    "done": "verbo fazer particípio (feito)",
    "group": "substantivo (grupo)",
    "true": "adjetivo (verdadeiro)",
    "half": "substantivo/adjetivo (metade)",
    "red": "adjetivo/substantivo (vermelho)",
    "fish": "substantivo (peixe)",
    "plants": "substantivo (plantas)",
    "living": "adjetivo/verbo (vivo, vivendo)",
    "black": "adjetivo (preto)",
    "eat": "verbo (comer)",
    "short": "adjetivo (curto)",
    "United": "adjetivo (unido)",
    "run": "verbo (correr)",
    "book": "substantivo (livro)",
    "gave": "verbo dar passado (deu)",
    "order": "substantivo/verbo (ordem, ordenar)",
    "open": "verbo/adjetivo (abrir, aberto)",
    "ground": "substantivo (chão)",
    "cold": "adjetivo (frio)",
    "really": "advérbio (realmente)",
    "table": "substantivo (mesa)",
    "remember": "verbo (lembrar)",
    "tree": "substantivo (árvore)",
    "course": "substantivo (curso)",
    "front": "substantivo/adjetivo (frente)",
    "American": "adjetivo (americano)",
    "space": "substantivo (espaço)",
    "inside": "preposição/advérbio (dentro)",
    "ago": "advérbio (atrás, há)",
    "sad": "adjetivo (triste)",
    "early": "adjetivo/advérbio (cedo)",
    "I'll": "contração (eu vou)",
    "learned": "verbo aprender passado (aprendeu)",
    "brought": "verbo trazer passado (trouxe)",
    "close": "verbo/adjetivo (fechar, perto)",
    "nothing": "pronome (nada)",
    "though": "conjunção (embora)",
    "idea": "substantivo (ideia)",
    "lived": "verbo viver passado (viveu)",
    "became": "verbo tornar-se passado (tornou-se)",
    "add": "verbo (adicionar)",
    "become": "verbo (tornar-se)",
    "grow": "verbo (crescer)",
    "draw": "verbo (desenhar)",
    "yet": "advérbio/conjunção (ainda, mas)",
    "less": "advérbio/adjetivo (menos)",
    "wind": "substantivo (vento)",
    "behind": "preposição/advérbio (atrás)",
    "cannot": "verbo modal (não pode)",
    "letter": "substantivo (carta)",
    "among": "preposição (entre)",
    "able": "adjetivo (capaz)",
    "dog": "substantivo (cachorro)",
    "shown": "verbo mostrar particípio (mostrado)",
    "mean": "verbo/adjetivo (significar, mau)",
    "English": "adjetivo/substantivo (inglês)",
    "rest": "substantivo/verbo (resto, descansar)",
    "perhaps": "advérbio (talvez)",
    "certain": "adjetivo (certo)",
    "six": "numeral (seis)",
    "feel": "verbo (sentir)",
    "fire": "substantivo (fogo)",
    "ready": "adjetivo (pronto)",
    "green": "adjetivo (verde)",
    "yes": "advérbio (sim)",
    "built": "verbo construir passado (construiu)",
    "special": "adjetivo (especial)",
    "ran": "verbo correr passado (correu)",
    "full": "adjetivo (cheio)",
    "town": "substantivo (cidade)",
    "complete": "adjetivo/verbo (completo, completar)",
    "oh": "interjeição (oh)",
    "person": "substantivo (pessoa)",
    "hot": "adjetivo (quente)",
    "anything": "pronome (qualquer coisa)",
    "hold": "verbo (segurar)",
    "state": "substantivo (estado)",
    "list": "substantivo (lista)",
    "stood": "verbo ficar de pé passado (ficou)",
    "hundred": "numeral (cem)",
    "ten": "numeral (dez)",
    "fast": "adjetivo/advérbio (rápido)",
    "felt": "verbo sentir passado (sentiu)",
    "kept": "verbo manter passado (manteve)",
    "notice": "verbo/substantivo (notar, aviso)",
    "can't": "contração (não pode)",
    "strong": "adjetivo (forte)",
    "voice": "substantivo (voz)",
    "probably": "advérbio (provavelmente)",
    "area": "substantivo (área)",
    "horse": "substantivo (cavalo)",
    "matter": "substantivo/verbo (assunto, importar)",
    "base": "substantivo (base)",
    "damage": "substantivo/verbo (dano, danificar)",
    "distance": "substantivo (distância)",
    "heart": "substantivo (coração)",
    "sit": "verbo (sentar)",
    "hope": "verbo/substantivo (esperar, esperança)",
    "snow": "substantivo (neve)",
    "heat": "substantivo (calor)",
    "free": "adjetivo/verbo (livre, libertar)",
    "mind": "substantivo/verbo (mente, importar-se)",
    "final": "adjetivo (final)",
    "fell": "verbo cair passado (caiu)",
    "doesn't": "contração (não)",
    "act": "verbo/substantivo (agir, ato)",
    "ask": "verbo (perguntar)",
    "build": "verbo (construir)",
    "self": "substantivo (eu)",
    "stand": "verbo (ficar de pé)",
    "plant": "substantivo/verbo (planta, plantar)",
    "cover": "verbo/substantivo (cobrir, capa)"
  };
  
  return meanings[word] || `palavra (${word})`;
}

// Dados das lições
export const lessons = {
  1: {
    id: 1,
    title: "Lesson 1: Essential Foundation Words",
    subtitle: "The most fundamental English words",
    newWords: 150,
    reviewWords: 0,
    totalExpressions: 450,
    estimatedTime: "45-60 minutes",
    audioFile: "story_1_irish_male.wav",
    audioTitle: "Lesson 1: Essential Foundation Words",
    audioSubtitle: "Irish English • 1x",
    storyText: `It is a simple truth of this world that you must find your own way. I want to tell you a story about a man who did just that. For many years, he was just another person in a long line of people, but he had a different idea for his life. He did not want to be like any other; he wanted to make something new. This is the story of his great work.

The first time I saw him, he was looking at the water. He stood there for a long time, and I could see him think. He said, "I have an idea." His words were quiet, but they had a power to them. He wanted to build a special place. He knew it would be hard work, and he would need help. He asked me, "Will you be a part of this?" I said yes, because I could see the look in his eyes. It was a look that said, "I will not give up."

We began our work. Every day was a new challenge. We used our hands and our minds to create something from nothing. We had to learn so many things. We had to find the right way to do each part of the job. Some people came to watch us. They would ask, "What are you doing?" We would tell them about our dream. Some of them would laugh, but others would stay and help. Our little group began to grow. We were a team, and we all had the same goal.

There was a time when we thought we could not go on. The work was too much, and we were very tired. But then, the man came to us. He said, "Look at what we have made. Look at how far we have come." He was right. We had made a place of our own. It was a good place, a place of peace. The sun would shine on it, and the sound of the water was all around. It was more beautiful than we had ever imagined.

Now, people come from all over to see our work. They ask us, "How did you do it?" We tell them that it was not easy. We tell them that we had to work together. We tell them that we had to believe in our dream. We show them what we have built, and they see that it is good. They see that it is a place of hope. And they know that they, too, can do great things.

This is the story of how one man's dream became a reality. It is a story about the power of an idea. It is a story about the importance of working together. It is a story that I will always remember. And it is a story that I will always tell.`,
    words: generateLessonWords(1, 150)
  },
  
  2: {
    id: 2,
    title: "Lesson 2: Building Your Vocabulary",
    subtitle: "New words plus review of foundation words",
    newWords: 150,
    reviewWords: 150,
    totalExpressions: 900,
    estimatedTime: "60-75 minutes",
    audioFile: "story_2_irish_female.wav",
    audioTitle: "Lesson 2: Building Your Vocabulary",
    audioSubtitle: "Irish English • 1x",
    storyText: `The men and women of our town always say that every small thing you do can make a big difference. I found this to be true when I was young. I still remember the day our school had a big event. Between classes, my best friend and I should have been studying, but instead, we went to the old house at the end of the street. We wanted to see what was inside. We gave each other a look, and without a word, we went in.

The air inside was cold and still. We saw a line of old pictures on the wall. We set our bags down and began to look around. My own feet were quiet on the floor. Under a table, I read a name on a book. It was the last book on a high shelf. I never thought I would find something so interesting. We took the book and left the house. Along the way, we saw a few of our friends. They asked us where we had been. We just smiled and said, "We were on an adventure."

Later that night, I thought about the book. I could not get it out of my head. I began to read it. The story was about a boy who lived a long time ago. He went on a journey to find a hidden treasure. He had to cross a large sea and a whole country. He had to learn to read a map and find his own way. The story was so good that I could not put it down. I read for hours, until the sun came up.

The next day, I told my friend about the story. He was as excited as I was. We decided to form our own group of adventurers. We would go on our own journeys and find our own treasures. We made a promise to always be there for each other. We knew that we could do anything if we worked together. We were a team, and we were ready for anything.

Our first adventure was to the top of a high hill near our town. We saw the whole city from there. It was a beautiful sight. We felt like we were on top of the world. We knew that this was just the beginning. We had so many more adventures to go on. We were young and full of life. We were ready to take on the world. And we knew that we would always have each other.

This is the story of how a small book changed my life. It is a story about friendship and adventure. It is a story that I will always remember. And it is a story that I will always tell.`,
    words: [
      ...generateLessonWords(151, 300), // Palavras novas
      ...generateLessonWords(1, 150, true) // Palavras de revisão
    ]
  },
  
  3: {
    id: 3,
    title: "Lesson 3: Advanced Expression",
    subtitle: "Complex ideas with new words plus review",
    newWords: 150,
    reviewWords: 150,
    totalExpressions: 900,
    estimatedTime: "60-75 minutes",
    audioFile: "story_3_irish_male.wav",
    audioTitle: "Lesson 3: Advanced Expression",
    audioSubtitle: "Irish English • 1x",
    storyText: `Half of the red fish in the black pond were living among the short plants. I saw them eat their food and run from the big fish. I read a book that gave me an order to open the ground and plant a tree. It was cold, but I really wanted to do it. I put the table by the tree and tried to remember the course I had learned. The front of the book had an American space inside. I had brought it a long time ago. I was sad that I had not read it earlier. I'll tell you, I learned a lot from that book.

I brought the book close to me and saw that there was nothing though I had an idea. Before I lived here, I became a different person. I wanted to add to my knowledge and become a better person. I wanted to grow and draw a new path for myself. Yet, I felt that I had less time than before. The wind was behind me, and I could not see what was ahead. I wrote a letter to a friend who was among the best I knew. I wanted to know if he was able to help me. He had a dog that was shown in a magazine. I mean, he was a really special person.

I was certain that he would feel the fire in my words. I was ready to build a new life. I saw the green fields and said yes to the challenge. I built a special house with my own hands. I ran to the town to get what I needed. I was full of hope. Oh, what a person I was back then! I was hot with excitement. I would do anything to hold on to that feeling. I stood in my new home and felt a hundred feet tall. I had ten friends who helped me. We worked fast and felt the joy of our work. I kept a list of all the things we did. I noticed that we were strong and our voices were full of hope. I was probably the happiest man in the whole area.

I saw a horse in the distance and thought about the matter. The base of the house was strong, and there was no damage. The distance to the town was not far. My heart was full of hope. I would sit by the fire and watch the snow fall. I brought my family to see the house. The heat from the fire was full of warmth. I was free to live my life as I wanted. My mind was final, and I would not fall. It doesn't matter what others say. I will act on my dreams. That is why I ask you to do the same. The men and women who change the world are the ones who go out and do it. The light of their actions is a kind of hope for us all. You don't need a house or a picture to be happy. You just need to try. We are here to help you. Again and again, we will tell you that you can do it. You are the animal that can change the world. The point is to be a mother or a father to your own dreams. The world is near, and you can build your own self. The earth is your father and your head is your guide. Stand on your own page and you should find your own country. The answer is in your own school of life. Grow and study. Still, you must learn to plant your own cover. The food and the sun are there for you. The four corners of the world are between your hands. The state of your life is in your own keep.`,
    words: [
      ...generateLessonWords(301, 450), // Palavras novas
      ...generateLessonWords(151, 300, true) // Palavras de revisão
    ]
  }
};

// Configurações do sistema
export const contextualConfig = {
  totalWords: 450,
  totalLessons: 3,
  wordsPerLesson: 150,
  expressionsPerWord: 3,
  totalExpressions: 1350
};

// Função para obter dados de uma lição específica
export function getContextualLesson(lessonNumber) {
  return lessons[lessonNumber] || null;
}

export default lessons;
