import { useState, useRef, useEffect } from 'react';

export const useGameLogic = (gameAreaRef, inputRef, createParticles) => {
  const [words, setWords] = useState([]);
  const [currentInput, setCurrentInput] = useState('');
  const [score, setScore] = useState(0);
  const [wpm, setWpm] = useState(0);
  const [accuracy, setAccuracy] = useState(100);
  const [combo, setCombo] = useState(0);
  const [gameStarted, setGameStarted] = useState(false);
  const [gameOver, setGameOver] = useState(false);
  const [difficulty, setDifficulty] = useState('medium');
  const [totalTyped, setTotalTyped] = useState(0);
  const [correctTyped, setCorrectTyped] = useState(0);

  const startTimeRef = useRef(null);
  const wordIdCounter = useRef(0);

  const startGame = () => {
    setWords([]);
    setCurrentInput('');
    setScore(0);
    setWpm(0);
    setAccuracy(100);
    setCombo(0);
    setTotalTyped(0);
    setCorrectTyped(0);
    setGameOver(false);
    setGameStarted(true);
    startTimeRef.current = Date.now();
    inputRef.current?.focus();
  };

  const resetGame = () => {
    setGameStarted(false);
    setGameOver(false);
    setWords([]);
    setCurrentInput('');
    setScore(0);
    setCombo(0);
  };

  // Calculate WPM
  useEffect(() => {
    if (!gameStarted || !startTimeRef.current || gameOver) return;

    const interval = setInterval(() => {
      const timeElapsed = (Date.now() - startTimeRef.current) / 1000 / 60;
      if (timeElapsed > 0 && correctTyped > 0) {
        const wordsTyped = correctTyped / 5;
        setWpm(Math.round(wordsTyped / timeElapsed));
      }
    }, 1000);

    return () => clearInterval(interval);
  }, [gameStarted, correctTyped, gameOver]);

  const handleInputChange = (e, createParticles) => {
    const input = e.target.value;
    setCurrentInput(input);
    setTotalTyped(prev => prev + 1);

    const matchingWord = words.find(word => {
      const wordStart = word.text.toLowerCase().substring(0, input.length);
      return wordStart === input.toLowerCase();
    });

    if (matchingWord) {
      setCorrectTyped(prev => prev + 1);
      
      setWords(prev => prev.map(word => 
        word.id === matchingWord.id 
          ? { ...word, matched: input, glow: 1 }
          : word
      ));

      if (input.toLowerCase() === matchingWord.text.toLowerCase()) {
        const points = matchingWord.text.length * 10 * (combo + 1);
        setScore(prev => prev + points);
        const newCombo = combo + 1;
        setCombo(newCombo);
        
        if (createParticles) {
          createParticles(matchingWord.x + 50, matchingWord.y + 20, '#f97316');
        }
        
        setWords(prev => prev.filter(word => word.id !== matchingWord.id));
        setCurrentInput('');
      }
    } else if (input.length > 0) {
      setCombo(0);
    }

    if (totalTyped > 0) {
      setAccuracy(Math.round((correctTyped / totalTyped) * 100));
    }
  };

  return {
    words,
    setWords,
    currentInput,
    setCurrentInput,
    score,
    wpm,
    accuracy,
    combo,
    setCombo,
    gameStarted,
    setGameStarted,
    gameOver,
    setGameOver,
    difficulty,
    setDifficulty,
    totalTyped,
    setTotalTyped,
    correctTyped,
    setCorrectTyped,
    wordIdCounter,
    startTimeRef,
    startGame,
    resetGame,
    handleInputChange
  };
};
