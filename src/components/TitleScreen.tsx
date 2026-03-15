import React from 'react';
import { type GameMode } from '../utils/logic';

interface TitleScreenProps {
    onStart: (mode: GameMode) => void;
}

const TitleScreen: React.FC<TitleScreenProps> = ({ onStart }) => {
    const [mode, setMode] = React.useState<GameMode>('normal');
    const [showRules, setShowRules] = React.useState(false);

    return (
        <div className="glass-card animate-in text-center">
            <h1 style={{ fontSize: '2.5rem', marginBottom: '0.5rem', background: 'linear-gradient(to right, #6366f1, #ec4899)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
                じゃんけんポーカー
            </h1>
            <p style={{ color: 'var(--text-muted)', marginBottom: '2rem', fontSize: '1.1rem' }}>
                5手で最強の役を作れ
            </p>

            <div className="grid" style={{ marginBottom: '2rem' }}>
                <p style={{ fontSize: '0.9rem', marginBottom: '0.5rem', color: 'var(--text-muted)' }}>モード選択</p>
                <div style={{ display: 'flex', gap: '0.5rem' }}>
                    <button
                        className={mode === 'normal' ? '' : 'secondary-button'}
                        style={{ flex: 1 }}
                        onClick={() => setMode('normal')}
                    >
                        ノーマル
                    </button>
                    <button
                        className={mode === 'super' ? '' : 'secondary-button'}
                        style={{ flex: 1, border: mode === 'super' ? 'none' : '1px solid var(--secondary)' }}
                        onClick={() => setMode('super')}
                    >
                        スーパー
                    </button>
                </div>
                <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>
                    {mode === 'normal' ? '勝ち: 10pt / あいこ: 3pt' : 'ポイント2倍！ 勝ち: 20pt / あいこ: 6pt'}
                </p>
            </div>

            <div className="grid">
                <button
                    style={{ padding: '1.2rem', fontSize: '1.2rem' }}
                    onClick={() => onStart(mode)}
                >
                    ゲーム開始
                </button>
                <button
                    className="secondary-button"
                    onClick={() => setShowRules(!showRules)}
                >
                    ルール説明
                </button>
            </div>

            {showRules && (
                <div className="animate-in" style={{ marginTop: '2rem', textAlign: 'left', fontSize: '0.9rem', padding: '1rem', background: 'rgba(0,0,0,0.2)', borderRadius: '12px' }}>
                    <p><strong>基本ルール:</strong></p>
                    <ul style={{ paddingLeft: '1.2rem' }}>
                        <li>全5ターンのじゃんけん勝負！</li>
                        <li>CPUはランダムに手を出します。</li>
                        <li>5回の手の組み合わせでポーカー役が成立。</li>
                    </ul>
                    <p><strong>ポーカー役:</strong></p>
                    <ul style={{ paddingLeft: '1.2rem' }}>
                        <li>ファイブカード: 同じ手5回 (50pt)</li>
                        <li>フォーカード: 同じ手4回 (30pt)</li>
                        <li>フルハウス: 3枚 + 2枚 (25pt)</li>
                        <li>スリーカード: 3枚 (15pt)</li>
                        <li>ツーペア: 2組のペア (10pt)</li>
                        <li>ワンペア: 1組のペア (5pt)</li>
                    </ul>
                </div>
            )}
        </div>
    );
};

export default TitleScreen;
