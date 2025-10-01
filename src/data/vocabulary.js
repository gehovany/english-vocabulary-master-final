// Sistema de Vocabulário com 6000 palavras mais comuns
// Organizado em blocos de 150 novas + 150 de revisão das 3 lições anteriores

export const vocabularyData = {
  // Lição 1: Primeiras 150 palavras (sem revisão)
  lesson1: {
    id: 1,
    title: "Lesson 1: Foundation Words",
    newWords: [
      { rank: 1, word: "the", example: "The book is on *the* table.", meaning: "artigo definido (o/a/os/as)", getyarn: "https://getyarn.io/yarn-find?text=the", youglish: "https://youglish.com/pronounce/the/english" },
      { rank: 2, word: "be", example: "I want to *be* happy.", meaning: "ser; estar", getyarn: "https://getyarn.io/yarn-find?text=be", youglish: "https://youglish.com/pronounce/be/english" },
      { rank: 3, word: "to", example: "We walk *to* school.", meaning: "a; para", getyarn: "https://getyarn.io/yarn-find?text=to", youglish: "https://youglish.com/pronounce/to/english" },
      { rank: 4, word: "of", example: "The color *of* the sky is blue.", meaning: "de", getyarn: "https://getyarn.io/yarn-find?text=of", youglish: "https://youglish.com/pronounce/of/english" },
      { rank: 5, word: "and", example: "I like cats *and* dogs.", meaning: "e", getyarn: "https://getyarn.io/yarn-find?text=and", youglish: "https://youglish.com/pronounce/and/english" },
      { rank: 6, word: "a", example: "She has *a* beautiful smile.", meaning: "um/uma (artigo indefinido)", getyarn: "https://getyarn.io/yarn-find?text=a", youglish: "https://youglish.com/pronounce/a/english" },
      { rank: 7, word: "in", example: "The keys are *in* the drawer.", meaning: "em; dentro de", getyarn: "https://getyarn.io/yarn-find?text=in", youglish: "https://youglish.com/pronounce/in/english" },
      { rank: 8, word: "that", example: "I know *that* you are right.", meaning: "que; aquele/aquela", getyarn: "https://getyarn.io/yarn-find?text=that", youglish: "https://youglish.com/pronounce/that/english" },
      { rank: 9, word: "have", example: "I *have* two sisters.", meaning: "ter", getyarn: "https://getyarn.io/yarn-find?text=have", youglish: "https://youglish.com/pronounce/have/english" },
      { rank: 10, word: "I", example: "*I* am learning English.", meaning: "eu", getyarn: "https://getyarn.io/yarn-find?text=I", youglish: "https://youglish.com/pronounce/I/english" },
      { rank: 11, word: "it", example: "*It* is raining today.", meaning: "isso; ele/ela (neutro)", getyarn: "https://getyarn.io/yarn-find?text=it", youglish: "https://youglish.com/pronounce/it/english" },
      { rank: 12, word: "for", example: "This gift is *for* you.", meaning: "para", getyarn: "https://getyarn.io/yarn-find?text=for", youglish: "https://youglish.com/pronounce/for/english" },
      { rank: 13, word: "not", example: "I am *not* tired.", meaning: "não", getyarn: "https://getyarn.io/yarn-find?text=not", youglish: "https://youglish.com/pronounce/not/english" },
      { rank: 14, word: "on", example: "The cup is *on* the table.", meaning: "em; sobre", getyarn: "https://getyarn.io/yarn-find?text=on", youglish: "https://youglish.com/pronounce/on/english" },
      { rank: 15, word: "with", example: "I went *with* my friend.", meaning: "com", getyarn: "https://getyarn.io/yarn-find?text=with", youglish: "https://youglish.com/pronounce/with/english" },
      { rank: 16, word: "he", example: "*He* is my brother.", meaning: "ele", getyarn: "https://getyarn.io/yarn-find?text=he", youglish: "https://youglish.com/pronounce/he/english" },
      { rank: 17, word: "as", example: "She works *as* a teacher.", meaning: "como; enquanto", getyarn: "https://getyarn.io/yarn-find?text=as", youglish: "https://youglish.com/pronounce/as/english" },
      { rank: 18, word: "you", example: "*You* are very kind.", meaning: "você; vocês", getyarn: "https://getyarn.io/yarn-find?text=you", youglish: "https://youglish.com/pronounce/you/english" },
      { rank: 19, word: "do", example: "What *do* you want?", meaning: "fazer; auxiliar", getyarn: "https://getyarn.io/yarn-find?text=do", youglish: "https://youglish.com/pronounce/do/english" },
      { rank: 20, word: "at", example: "We meet *at* the park.", meaning: "em; no/na", getyarn: "https://getyarn.io/yarn-find?text=at", youglish: "https://youglish.com/pronounce/at/english" },
      { rank: 21, word: "this", example: "*This* is my house.", meaning: "este/esta; isso", getyarn: "https://getyarn.io/yarn-find?text=this", youglish: "https://youglish.com/pronounce/this/english" },
      { rank: 22, word: "but", example: "I like tea *but* not coffee.", meaning: "mas; porém", getyarn: "https://getyarn.io/yarn-find?text=but", youglish: "https://youglish.com/pronounce/but/english" },
      { rank: 23, word: "his", example: "*His* car is red.", meaning: "dele; seu", getyarn: "https://getyarn.io/yarn-find?text=his", youglish: "https://youglish.com/pronounce/his/english" },
      { rank: 24, word: "by", example: "The book was written *by* Shakespeare.", meaning: "por; até", getyarn: "https://getyarn.io/yarn-find?text=by", youglish: "https://youglish.com/pronounce/by/english" },
      { rank: 25, word: "from", example: "I am *from* Brazil.", meaning: "de; desde", getyarn: "https://getyarn.io/yarn-find?text=from", youglish: "https://youglish.com/pronounce/from/english" },
      { rank: 26, word: "they", example: "*They* are my friends.", meaning: "eles/elas", getyarn: "https://getyarn.io/yarn-find?text=they", youglish: "https://youglish.com/pronounce/they/english" },
      { rank: 27, word: "we", example: "*We* love pizza.", meaning: "nós", getyarn: "https://getyarn.io/yarn-find?text=we", youglish: "https://youglish.com/pronounce/we/english" },
      { rank: 28, word: "say", example: "What did you *say*?", meaning: "dizer; falar", getyarn: "https://getyarn.io/yarn-find?text=say", youglish: "https://youglish.com/pronounce/say/english" },
      { rank: 29, word: "her", example: "*Her* name is Maria.", meaning: "dela; sua", getyarn: "https://getyarn.io/yarn-find?text=her", youglish: "https://youglish.com/pronounce/her/english" },
      { rank: 30, word: "she", example: "*She* is a doctor.", meaning: "ela", getyarn: "https://getyarn.io/yarn-find?text=she", youglish: "https://youglish.com/pronounce/she/english" },
      { rank: 31, word: "or", example: "Coffee *or* tea?", meaning: "ou", getyarn: "https://getyarn.io/yarn-find?text=or", youglish: "https://youglish.com/pronounce/or/english" },
      { rank: 32, word: "an", example: "He is *an* engineer.", meaning: "um/uma (antes de vogal)", getyarn: "https://getyarn.io/yarn-find?text=an", youglish: "https://youglish.com/pronounce/an/english" },
      { rank: 33, word: "will", example: "I *will* help you.", meaning: "auxiliar do futuro", getyarn: "https://getyarn.io/yarn-find?text=will", youglish: "https://youglish.com/pronounce/will/english" },
      { rank: 34, word: "my", example: "*My* dog is friendly.", meaning: "meu/minha", getyarn: "https://getyarn.io/yarn-find?text=my", youglish: "https://youglish.com/pronounce/my/english" },
      { rank: 35, word: "one", example: "I have *one* apple.", meaning: "um/uma (número)", getyarn: "https://getyarn.io/yarn-find?text=one", youglish: "https://youglish.com/pronounce/one/english" },
      { rank: 36, word: "all", example: "*All* students passed the test.", meaning: "todo/toda; todos/todas", getyarn: "https://getyarn.io/yarn-find?text=all", youglish: "https://youglish.com/pronounce/all/english" },
      { rank: 37, word: "would", example: "I *would* like some water.", meaning: "auxiliar condicional", getyarn: "https://getyarn.io/yarn-find?text=would", youglish: "https://youglish.com/pronounce/would/english" },
      { rank: 38, word: "there", example: "*There* is a cat in the garden.", meaning: "há; lá", getyarn: "https://getyarn.io/yarn-find?text=there", youglish: "https://youglish.com/pronounce/there/english" },
      { rank: 39, word: "their", example: "*Their* house is beautiful.", meaning: "deles/delas; seu/sua", getyarn: "https://getyarn.io/yarn-find?text=their", youglish: "https://youglish.com/pronounce/their/english" },
      { rank: 40, word: "what", example: "*What* is your name?", meaning: "o que; que", getyarn: "https://getyarn.io/yarn-find?text=what", youglish: "https://youglish.com/pronounce/what/english" },
      { rank: 41, word: "so", example: "I am *so* happy!", meaning: "tão; então", getyarn: "https://getyarn.io/yarn-find?text=so", youglish: "https://youglish.com/pronounce/so/english" },
      { rank: 42, word: "up", example: "Please stand *up*.", meaning: "para cima; acima", getyarn: "https://getyarn.io/yarn-find?text=up", youglish: "https://youglish.com/pronounce/up/english" },
      { rank: 43, word: "out", example: "Let's go *out* tonight.", meaning: "fora; para fora", getyarn: "https://getyarn.io/yarn-find?text=out", youglish: "https://youglish.com/pronounce/out/english" },
      { rank: 44, word: "if", example: "*If* it rains we stay home.", meaning: "se", getyarn: "https://getyarn.io/yarn-find?text=if", youglish: "https://youglish.com/pronounce/if/english" },
      { rank: 45, word: "about", example: "Tell me *about* your trip.", meaning: "sobre; cerca de", getyarn: "https://getyarn.io/yarn-find?text=about", youglish: "https://youglish.com/pronounce/about/english" },
      { rank: 46, word: "who", example: "*Who* is that person?", meaning: "quem", getyarn: "https://getyarn.io/yarn-find?text=who", youglish: "https://youglish.com/pronounce/who/english" },
      { rank: 47, word: "get", example: "I need to *get* some milk.", meaning: "conseguir; obter", getyarn: "https://getyarn.io/yarn-find?text=get", youglish: "https://youglish.com/pronounce/get/english" },
      { rank: 48, word: "which", example: "*Which* color do you prefer?", meaning: "qual; que", getyarn: "https://getyarn.io/yarn-find?text=which", youglish: "https://youglish.com/pronounce/which/english" },
      { rank: 49, word: "go", example: "Let's *go* to the beach.", meaning: "ir", getyarn: "https://getyarn.io/yarn-find?text=go", youglish: "https://youglish.com/pronounce/go/english" },
      { rank: 50, word: "me", example: "Can you help *me*?", meaning: "me; mim", getyarn: "https://getyarn.io/yarn-find?text=me", youglish: "https://youglish.com/pronounce/me/english" }
      // ... continuaria até 150 palavras
    ],
    reviewWords: [], // Primeira lição não tem revisão
    story: {
      title: "My English Words (Ultra Irish Version)",
      text: `Ah, Jaysus, *I* want *to* learn English, *so* *I* bleedin' *do*! Sure, *my* friend, *who*'s *from* England, says *it*'s *not* *so* hard *at* *all*, *at* *all*, *at* *all*. Ah, *he* says *that* *if* *I* learn *the* most common words, *I*'ll *be* able *to* understand a fair bit, *so* *I* feckin' *will*. Right *so*, *I* *have* meself *a* grand list *of* words, don't *I* now? *The* first *one* *is* "*the*", *and* sure as shite, *I* see *it* everywhere *I* bleedin' look! 'Tis *an* article, *and* *I* don't know *what* *that* means exactly, *but* *I*'ll learn *it*, *so* *I* feckin' *will*. *His* name *is* Tom, *a* grand oul' fellow, *so* *he* *is*. *He* said *to* *me*, "*You* should study *it*, *you* bleedin' should." *I* look *at* *it* every single day, *so* *I* bleedin' *do*. *There* *are* words like "*be*", "*to*", "*of*", *and* "*a*", "*in*" - *they*'re *all* very short indeed, *so* *they* are. *I*'d like *to* make sentences *with* them, *so* *I* feckin' *would*. *For* example, "*I* am *at* home, *so* *I* bleedin' am." *Or*, "*She*'s *my* friend, *she* feckin' *is*." *Her* name *is* Sarah, *a* lovely lass, *so* *she* *is*. *She* helps *me* *out*, *she* bleedin' does. *We* practice together, *so* *we* feckin' *do*. *She* says *to* *me*, "*Do* *not* give *up* now, don't *you* dare!" *And* *I* won't, *I* feckin' won't indeed. *I* want *to* *go* *out* *and* visit London *one* day, *so* *I* bleedin' *do*. *I*'ll *get* *to* see *all* *the* places *I* read *about* *in* books, *so* *I* feckin' *will*. *I* wonder *which* places *I*'ll see first, *so* *I* bleedin' *do*. *By* then, *I* hope *my* English *is* grand *as* anything. *Their* culture *is* interesting, *so* *it* feckin' *is*. *As* *they* say over there, practice makes perfect, *so* *it* does. *So* *I*'ll practice *on* *my* own, *so* *I* feckin' *will*, *and* that's *the* truth *of* *it*!`,
      audioFile: "story_1_strong_irish_male.wav",
      voiceType: "male_irish"
    }
  },

  // Lição 2: Palavras 151-300 + revisão das primeiras 50
  lesson2: {
    id: 2,
    title: "Lesson 2: Building Vocabulary",
    newWords: [
      { rank: 51, word: "time", example: "What *time* is it?", meaning: "tempo; hora", getyarn: "https://getyarn.io/yarn-find?text=time", youglish: "https://youglish.com/pronounce/time/english" },
      { rank: 52, word: "could", example: "*Could* you help me?", meaning: "poderia; conseguia", getyarn: "https://getyarn.io/yarn-find?text=could", youglish: "https://youglish.com/pronounce/could/english" },
      { rank: 53, word: "no", example: "*No*, I don't want that.", meaning: "não", getyarn: "https://getyarn.io/yarn-find?text=no", youglish: "https://youglish.com/pronounce/no/english" },
      { rank: 54, word: "make", example: "Let's *make* dinner.", meaning: "fazer; criar", getyarn: "https://getyarn.io/yarn-find?text=make", youglish: "https://youglish.com/pronounce/make/english" },
      { rank: 55, word: "than", example: "She is taller *than* me.", meaning: "do que; que", getyarn: "https://getyarn.io/yarn-find?text=than", youglish: "https://youglish.com/pronounce/than/english" }
      // ... continuaria até completar 150 palavras novas (51-200)
    ],
    reviewWords: [
      // Revisão das primeiras 50 palavras da lição 1
      { rank: 1, word: "the", example: "The book is on *the* table.", meaning: "artigo definido (o/a/os/as)", getyarn: "https://getyarn.io/yarn-find?text=the", youglish: "https://youglish.com/pronounce/the/english", isReview: true },
      { rank: 2, word: "be", example: "I want to *be* happy.", meaning: "ser; estar", getyarn: "https://getyarn.io/yarn-find?text=be", youglish: "https://youglish.com/pronounce/be/english", isReview: true }
      // ... continuaria com as 50 primeiras palavras
    ],
    story: {
      title: "Learning More Words",
      text: "Story incorporating words 51-200 plus review of 1-50...",
      audioFile: "story_2_irish_female.wav",
      voiceType: "female_irish"
    }
  }

  // ... continuaria até lesson 40 (6000 palavras / 150 = 40 lições)
};

export const getWordsForLesson = (lessonId) => {
  const lesson = vocabularyData[`lesson${lessonId}`];
  if (!lesson) return null;
  
  return {
    ...lesson,
    allWords: [...lesson.newWords, ...lesson.reviewWords]
  };
};

export const getTotalProgress = (completedLessons) => {
  return {
    totalWords: completedLessons * 150,
    totalLessons: completedLessons,
    maxLessons: 40,
    percentage: (completedLessons / 40) * 100
  };
};
