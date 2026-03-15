import React from 'react';
import { type Hand, type Result, HAND_NAMES, type GameMode } from '../utils/logic';

interface GameScreenProps {
    mode: GameMode;
    turn: number;
    playerHistory: Hand[];
    cpuHistory: Hand[];
    roundResults: Result[];
    currentScore: number;
    onPlay: (hand: Hand) => void;
}

const HAND_ICONS: Record<Hand, string> = {
    rock: '✊',
    scissors: '✌️',
    paper: '✋',
};

const GameScreen: React.FC<GameScreenProps> = ({
    mode,
    turn,
    playerHistory,
    cpuHistory,
    roundResults,
    currentScore,
    onPlay,
}) => {
    // Placeholder for future animation logic

    return (
        <div className="glass-card animate-in flex-center" style={{ flexDirection: 'column', gap: '1.5rem', minHeight: '80vh' }}>
            <div style={{ width: '100%', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>
                    MODE: <span style={{ color: mode === 'super' ? 'var(--secondary)' : 'var(--primary)', fontWeight: 'bold' }}>{mode.toUpperCase()}</span>
                </span>
                <span style={{ fontSize: '1.2rem', fontWeight: '800' }}>{turn} / 5</span>
                <span style={{ fontSize: '1rem', fontWeight: '800', color: 'var(--accent)' }}>SCORE: {currentScore}</span>
            </div>

            {/* Battle Area */}
            <div className="flex-center" style={{ width: '100%', justifyContent: 'space-around', margin: '1rem 0' }}>
                <div className="text-center">
                    <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)', marginBottom: '0.5rem' }}>YOU</p>
                    <div style={{ fontSize: '4rem' }}>{playerHistory[turn - 1] ? HAND_ICONS[playerHistory[turn - 1]] : '❓'}</div>
                </div>
                <div style={{ fontSize: '1.5rem', fontWeight: 'bold', color: 'var(--text-muted)' }}>VS</div>
                <div className="text-center">
                    <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)', marginBottom: '0.5rem' }}>CPU</p>
                    <div style={{ fontSize: '4rem' }}>{cpuHistory[turn - 1] ? HAND_ICONS[cpuHistory[turn - 1]] : '❓'}</div>
                </div>
            </div>

            {/* Result Message */}
            <div style={{ height: '2rem', display: 'flex', alignItems: 'center' }}>
                {roundResults[turn - 1] && (
                    <div className={`status-badge badge-${roundResults[turn - 1]} animate-in`} style={{ fontSize: '1rem', padding: '0.5rem 1.5rem' }}>
                        {roundResults[turn - 1] === 'win' ? 'WIN!' : roundResults[turn - 1] === 'draw' ? 'DRAW' : 'LOSE...'}
                    </div>
                )}
            </div>

            {/* Controls */}
            <div style={{ width: '100%' }}>
                <p style={{ fontSize: '0.9rem', color: 'var(--text-muted)', marginBottom: '1rem', textAlign: 'center' }}>手を選んでください</p>
                <div style={{ display: 'flex', gap: '1rem' }}>
                    {(['rock', 'scissors', 'paper'] as Hand[]).map((h) => (
                        <button
                            key={h}
                            style={{ flex: 1, height: '100px', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: '0.5rem' }}
                            onClick={() => onPlay(h)}
                            disabled={!!playerHistory[turn - 1]} // アニメーション中や選択済みを想定
                        >
                            <span style={{ fontSize: '2rem' }}>{HAND_ICONS[h]}</span>
                            <span style={{ fontSize: '0.8rem' }}>{HAND_NAMES[h]}</span>
                        </button>
                    ))}
                </div>
            </div>

            {/* History Area */}
            <div style={{ width: '100%', marginTop: 'auto' }}>
                <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)', marginBottom: '0.5rem' }}>あなたの履歴</p>
                <div style={{ display: 'flex', gap: '0.5rem', justifyContent: 'flex-start' }}>
                    {[...Array(5)].map((_, i) => (
                        <div
                            key={i}
                            style={{
                                width: '18%',
                                aspectRatio: '1',
                                background: 'rgba(255,255,255,0.05)',
                                borderRadius: '12px',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                fontSize: '1.5rem',
                                border: playerHistory[i] ? '1px solid var(--primary)' : '1px dashed var(--glass-border)'
                            }}
                        >
                            {playerHistory[i] ? HAND_ICONS[playerHistory[i]] : ''}
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default GameScreen;
