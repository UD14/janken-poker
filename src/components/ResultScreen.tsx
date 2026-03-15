import React from 'react';
import { type Hand, type Result, type PokerHandName, type GameMode, evaluatePokerHand } from '../utils/logic';

interface ResultScreenProps {
    mode: GameMode;
    playerHistory: Hand[];
    cpuHistory: Hand[];
    roundResults: Result[];
    pokerHand: { name: PokerHandName; score: number };
    totalRoundScore: number;
    totalScore: number;
    onRestart: () => void;
    onBackToTitle: () => void;
}

const HAND_ICONS: Record<Hand, string> = {
    rock: '✊',
    scissors: '✌️',
    paper: '✋',
};

const ResultScreen: React.FC<ResultScreenProps> = ({
    playerHistory,
    cpuHistory,
    roundResults,
    pokerHand,
    totalRoundScore,
    totalScore,
    onRestart,
    onBackToTitle,
}) => {
    const winCount = roundResults.filter((r) => r === 'win').length;
    const drawCount = roundResults.filter((r) => r === 'draw').length;
    const loseCount = roundResults.filter((r) => r === 'lose').length;

    // CPUのポーカー役も判定
    const cpuPokerHand = evaluatePokerHand(cpuHistory);

    return (
        <div className="glass-card animate-in text-center" style={{ gap: '1.2rem', display: 'flex', flexDirection: 'column', width: '100%', maxWidth: '100%' }}>
            <h2 style={{ fontSize: '1.8rem', color: 'var(--accent)', marginBottom: '0.5rem' }}>RESULT</h2>

            {/* Win/Loss Stats */}
            <div style={{ display: 'flex', justifyContent: 'center', gap: '1rem', marginBottom: '0.5rem' }}>
                <div className="flex-center" style={{ flexDirection: 'column' }}>
                    <span style={{ fontSize: '1.2rem', fontWeight: '800', color: '#10b981' }}>{winCount}</span>
                    <span style={{ fontSize: '0.7rem', color: 'var(--text-muted)' }}>WIN</span>
                </div>
                <div className="flex-center" style={{ flexDirection: 'column' }}>
                    <span style={{ fontSize: '1.2rem', fontWeight: '800', color: '#94a3b8' }}>{drawCount}</span>
                    <span style={{ fontSize: '0.7rem', color: 'var(--text-muted)' }}>DRAW</span>
                </div>
                <div className="flex-center" style={{ flexDirection: 'column' }}>
                    <span style={{ fontSize: '1.2rem', fontWeight: '800', color: '#ef4444' }}>{loseCount}</span>
                    <span style={{ fontSize: '0.7rem', color: 'var(--text-muted)' }}>LOSE</span>
                </div>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.75rem' }}>
                {/* Player Result */}
                <div style={{ background: 'rgba(99, 102, 241, 0.1)', borderRadius: '16px', padding: '1rem', border: '1px solid rgba(99, 102, 241, 0.2)' }}>
                    <p style={{ color: 'var(--primary)', fontSize: '0.8rem', fontWeight: 'bold', marginBottom: '0.5rem' }}>YOU</p>
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.25rem', justifyContent: 'center', marginBottom: '0.75rem' }}>
                        {playerHistory.map((h, i) => (
                            <div key={i} style={{ fontSize: '1.2rem', width: '32px', height: '32px', background: 'rgba(255,255,255,0.1)', borderRadius: '6px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                                {HAND_ICONS[h]}
                            </div>
                        ))}
                    </div>
                    <p style={{ fontSize: '0.85rem', fontWeight: 'bold' }}>{pokerHand.name}</p>
                    <p style={{ fontSize: '1rem', fontWeight: '800', color: 'var(--accent)' }}>+{pokerHand.score} pt</p>
                </div>

                {/* CPU Result */}
                <div style={{ background: 'rgba(236, 72, 153, 0.1)', borderRadius: '16px', padding: '1rem', border: '1px solid rgba(236, 72, 153, 0.2)' }}>
                    <p style={{ color: 'var(--secondary)', fontSize: '0.8rem', fontWeight: 'bold', marginBottom: '0.5rem' }}>CPU</p>
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.25rem', justifyContent: 'center', marginBottom: '0.75rem' }}>
                        {cpuHistory.map((h, i) => (
                            <div key={i} style={{ fontSize: '1.2rem', width: '32px', height: '32px', background: 'rgba(255,255,255,0.1)', borderRadius: '6px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                                {HAND_ICONS[h]}
                            </div>
                        ))}
                    </div>
                    <p style={{ fontSize: '0.85rem', fontWeight: 'bold' }}>{cpuPokerHand.name}</p>
                    <p style={{ fontSize: '1rem', fontWeight: '800', color: 'var(--text-muted)' }}>({cpuPokerHand.score} pt)</p>
                </div>
            </div>

            <div className="grid" style={{ gap: '0.5rem' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', padding: '0.6rem 1rem', background: 'rgba(255,255,255,0.03)', borderRadius: '8px', fontSize: '0.9rem' }}>
                    <span>ラウンドポイント</span>
                    <span>{totalRoundScore} pt</span>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', padding: '0.6rem 1rem', background: 'rgba(255,255,255,0.03)', borderRadius: '8px', fontSize: '0.9rem' }}>
                    <span>役ボーナス</span>
                    <span>{pokerHand.score} pt</span>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', padding: '0.8rem 1rem', background: 'var(--primary)', borderRadius: '12px', marginTop: '0.4rem', fontWeight: 'bold', fontSize: '1.1rem' }}>
                    <span>総合スコア</span>
                    <span>{totalScore} pt</span>
                </div>
            </div>

            <div className="grid" style={{ marginTop: '0.5rem', gap: '0.5rem' }}>
                <button onClick={onRestart}>もう一度遊ぶ</button>
                <button className="secondary-button" onClick={onBackToTitle}>タイトルへ戻る</button>
            </div>
        </div>
    );
};

export default ResultScreen;
