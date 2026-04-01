import React from 'react';
import { type Hand, type Result, type PokerHandName, type GameMode, evaluatePokerHand, ROUND_POINTS } from '../utils/logic';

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
    mode,
    playerHistory,
    cpuHistory,
    roundResults,
    pokerHand,
    totalRoundScore,
    totalScore,
    onRestart,
    onBackToTitle,
}) => {
    // CPUのポーカー役とスコアを判定
    const cpuPokerHand = evaluatePokerHand(cpuHistory);
    
    // CPUのラウンドポイント計算（プレイヤーの逆）
    const cpuRoundPoints = roundResults.reduce((sum, r) => {
        if (r === 'lose') return sum + ROUND_POINTS[mode].win;
        if (r === 'draw') return sum + ROUND_POINTS[mode].draw;
        return sum;
    }, 0);
    const cpuTotalScore = cpuRoundPoints + cpuPokerHand.score;

    // 最終勝敗
    const gameResult = totalScore > cpuTotalScore ? 'win' : totalScore < cpuTotalScore ? 'lose' : 'draw';

    return (
        <div className="glass-card animate-in text-center" style={{ gap: '1.2rem', display: 'flex', flexDirection: 'column', width: '100%', maxWidth: '100%' }}>
            <div className={`status-badge badge-${gameResult}`} style={{ fontSize: '1.5rem', padding: '0.8rem', alignSelf: 'center', width: '100%' }}>
                {gameResult === 'win' ? '🏆 YOU WIN!' : gameResult === 'draw' ? '🤝 DRAW' : '💀 YOU LOSE...'}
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
                    <p style={{ fontSize: '1rem', fontWeight: '800', color: 'var(--secondary)' }}>{cpuTotalScore} pt</p>
                </div>
            </div>

            <div className="grid" style={{ gap: '0.4rem' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', padding: '0.4rem 1rem', borderBottom: '1px solid rgba(255,255,255,0.05)', fontSize: '0.8rem', color: 'var(--text-muted)' }}>
                    <span>SCORE BREAKDOWN</span>
                    <span>YOU vs CPU</span>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', padding: '0.6rem 1rem', background: 'rgba(255,255,255,0.03)', borderRadius: '8px', fontSize: '0.9rem' }}>
                    <span>ラウンド</span>
                    <span>{totalRoundScore} vs {cpuRoundPoints}</span>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', padding: '0.6rem 1rem', background: 'rgba(255,255,255,0.03)', borderRadius: '8px', fontSize: '0.9rem' }}>
                    <span>役ボーナス</span>
                    <span>{pokerHand.score} vs {cpuPokerHand.score}</span>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', padding: '0.8rem 1rem', background: 'var(--primary)', borderRadius: '12px', marginTop: '0.4rem', fontWeight: 'bold', fontSize: '1.1rem' }}>
                    <span>TOTAL</span>
                    <span>{totalScore} vs {cpuTotalScore}</span>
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
