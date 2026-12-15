export function randInt(min: number, max: number): number {
    return min + Math.floor(Math.random() * (max - min + 1));
}

export function pick<T>(items: T[]): T {
    const index = randInt(0, items.length - 1);
    return items[index];
}
