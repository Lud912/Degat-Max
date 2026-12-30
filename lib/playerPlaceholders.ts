export interface PlaceholderPlayer {
  id: string;
  name: string;
  emoji?: string;
}

export interface PlaceholderCouple {
  player1Id: string;
  player2Id: string;
}

function hashSeed(value: string): number {
  let hash = 2166136261;
  for (let index = 0; index < value.length; index += 1) {
    hash ^= value.charCodeAt(index);
    hash = Math.imul(hash, 16777619);
  }
  return hash >>> 0;
}

function pickIndex(seed: number, salt: number, length: number): number {
  return length === 0 ? 0 : ((seed + Math.imul(salt, 0x9e3779b1)) >>> 0) % length;
}

function distinctName(first: string, second: string, secondPlayer: PlaceholderPlayer): string {
  if (first !== second) return second;
  if (secondPlayer.emoji) return `${second} (${secondPlayer.emoji})`;
  return `${second} — un autre joueur`;
}

export function resolvePlayerPlaceholders(
  text: string,
  players: PlaceholderPlayer[],
  couples: PlaceholderCouple[],
  seedKey: string,
  currentPlayerId?: string,
): string {
  const namedPlayers = players.filter((player) => player.name.trim().length > 0);
  const seed = hashSeed(`${seedKey}|${players.map((player) => player.id).join('|')}`);
  const firstIndex = pickIndex(seed, 1, namedPlayers.length);
  const firstPlayer = namedPlayers[firstIndex];
  const secondOffset = pickIndex(seed, 2, Math.max(namedPlayers.length - 1, 1));
  const secondIndex = namedPlayers.length > 1 && secondOffset >= firstIndex
    ? secondOffset + 1
    : secondOffset;
  const secondPlayer = namedPlayers.length > 1 ? namedPlayers[secondIndex] : undefined;
  const currentPlayer = currentPlayerId
    ? namedPlayers.find((player) => player.id === currentPlayerId)
    : undefined;

  const firstName = firstPlayer?.name.trim() || 'un joueur';
  let secondName = secondPlayer
    ? distinctName(firstName, secondPlayer.name.trim(), secondPlayer)
    : 'un autre joueur';
  if (players.length > 1 && secondName === firstName) secondName = `${secondName} 2`;

  const playerName = currentPlayer?.name.trim() || firstName;
  const configuredPairs = couples
    .map((couple) => {
      const first = players.find((player) => player.id === couple.player1Id);
      const second = players.find((player) => player.id === couple.player2Id);
      if (!first?.name.trim() || !second?.name.trim()) return null;
      return `${first.name.trim()} et ${distinctName(first.name.trim(), second.name.trim(), second)}`;
    })
    .filter((pair): pair is string => pair !== null);
  const coupleName = configuredPairs.length > 0
    ? configuredPairs[pickIndex(seed, 3, configuredPairs.length)]
    : 'un couple';

  return text
    .replace(/\{j1\}/g, firstName)
    .replace(/\{j2\}/g, secondName)
    .replace(/\{player\}/g, playerName)
    .replace(/\{target\}/g, secondName)
    .replace(/\{couple\}/g, coupleName);
}
