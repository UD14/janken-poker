export type Hand = 'rock' | 'paper' | 'scissors';
export type Result = 'win' | 'draw' | 'lose';
export type GameMode = 'normal' | 'super';

export const ROUND_POINTS = {
    normal: { win: 10, draw: 3, lose: 0 },
    super: { win: 20, draw: 6, lose: 0 },
} as const;

export const HAND_NAMES: Record<Hand, string> = {
    rock: 'グー',
    scissors: 'チョキ',
    paper: 'パー',
};

export const POKER_HANDS = [
    { name: 'ファイブカード', score: 50, priority: 7 },
    { name: 'フォーカード', score: 30, priority: 6 },
    { name: 'フルハウス', score: 25, priority: 5 },
    { name: 'スリーカード', score: 15, priority: 4 },
    { name: 'ツーペア', score: 10, priority: 3 },
    { name: 'ワンペア', score: 5, priority: 2 },
    { name: 'ハイカード', score: 0, priority: 1 },
] as const;

export type PokerHandName = (typeof POKER_HANDS)[number]['name'];

/**
 * じゃんけんの勝敗を判定
 */
export function judgeRound(player: Hand, cpu: Hand): Result {
    if (player === cpu) return 'draw';
    if (
        (player === 'rock' && cpu === 'scissors') ||
        (player === 'scissors' && cpu === 'paper') ||
        (player === 'paper' && cpu === 'rock')
    ) {
        return 'win';
    }
    return 'lose';
}

/**
 * ポーカー役を判定
 */
export function evaluatePokerHand(hands: Hand[]): { name: PokerHandName; score: number } {
    const counts: Record<Hand, number> = { rock: 0, scissors: 0, paper: 0 };
    hands.forEach((h) => counts[h]++);

    const values = Object.values(counts).sort((a, b) => b - a);

    if (values[0] === 5) return { name: 'ファイブカード', score: 50 };
    if (values[0] === 4) return { name: 'フォーカード', score: 30 };
    if (values[0] === 3 && values[1] === 2) return { name: 'フルハウス', score: 25 };
    if (values[0] === 3) return { name: 'スリーカード', score: 15 };
    if (values[0] === 2 && values[1] === 2) return { name: 'ツーペア', score: 10 };
    if (values[0] === 2) return { name: 'ワンペア', score: 5 };

    return { name: 'ハイカード', score: 0 };
}

/**
 * CPUの手をランダムに決定
 */
export function getRandomHand(): Hand {
    const hands: Hand[] = ['rock', 'scissors', 'paper'];
    return hands[Math.floor(Math.random() * hands.length)];
}
