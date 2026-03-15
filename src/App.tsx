import { useState, useCallback } from 'react';
import TitleScreen from './components/TitleScreen';
import GameScreen from './components/GameScreen';
import ResultScreen from './components/ResultScreen';
import { type Hand, type Result, type GameMode, judgeRound, evaluatePokerHand, getRandomHand, ROUND_POINTS } from './utils/logic';

type AppState = 'TITLE' | 'GAME' | 'RESULT';

function App() {
  const [state, setState] = useState<AppState>('TITLE');
  const [mode, setMode] = useState<GameMode>('normal');
  const [turn, setTurn] = useState(1);
  const [playerHistory, setPlayerHistory] = useState<Hand[]>([]);
  const [cpuHistory, setCpuHistory] = useState<Hand[]>([]);
  const [roundResults, setRoundResults] = useState<Result[]>([]);
  const [score, setScore] = useState(0);

  const startGame = (selectedMode: GameMode) => {
    setMode(selectedMode);
    setTurn(1);
    setPlayerHistory([]);
    setCpuHistory([]);
    setRoundResults([]);
    setScore(0);
    setState('GAME');
  };

  const handlePlay = useCallback((playerHand: Hand) => {
    const cpuHand = getRandomHand();
    const result = judgeRound(playerHand, cpuHand);
    const points = ROUND_POINTS[mode][result];

    const newPlayerHistory = [...playerHistory, playerHand];
    const newCpuHistory = [...cpuHistory, cpuHand];
    const newRoundResults = [...roundResults, result];
    const newScore = score + points;

    setPlayerHistory(newPlayerHistory);
    setCpuHistory(newCpuHistory);
    setRoundResults(newRoundResults);
    setScore(newScore);

    // 0.8秒待ってから次へ（結果を見せるため）
    setTimeout(() => {
      if (turn < 5) {
        setTurn(turn + 1);
      } else {
        setState('RESULT');
      }
    }, 800);
  }, [mode, turn, playerHistory, cpuHistory, roundResults, score]);

  const pokerHand = evaluatePokerHand(playerHistory);
  const totalScore = score + pokerHand.score;

  return (
    <div id="game-container">
      {state === 'TITLE' && <TitleScreen onStart={startGame} />}

      {state === 'GAME' && (
        <GameScreen
          mode={mode}
          turn={turn}
          playerHistory={playerHistory}
          cpuHistory={cpuHistory}
          roundResults={roundResults}
          currentScore={score}
          onPlay={handlePlay}
        />
      )}

      {state === 'RESULT' && (
        <ResultScreen
          mode={mode}
          playerHistory={playerHistory}
          cpuHistory={cpuHistory}
          roundResults={roundResults}
          pokerHand={pokerHand}
          totalRoundScore={score}
          totalScore={totalScore}
          onRestart={() => startGame(mode)}
          onBackToTitle={() => setState('TITLE')}
        />
      )}
    </div>
  );
}

export default App;
