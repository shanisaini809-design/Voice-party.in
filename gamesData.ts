export interface Game {
  id: string;
  name: string;
  image: string;
  players: number;
  tags: string[];
}

export const activeGames: Game[] = [
  {
    id: 'mystery-box',
    name: 'Blind Box',
    image: 'https://images.unsplash.com/photo-1612036782180-6f0b6ce79b44?w=500&q=80',
    players: 18500,
    tags: ['Gacha', 'Luck']
  },
  {
    id: 'card-clash',
    name: 'Card Clash',
    image: 'https://images.unsplash.com/photo-1511512578047-dfb367046420?w=500&q=80',
    players: 5200,
    tags: ['Card', 'Multiplayer']
  },
  {
    id: 'g1',
    name: 'Ludo King',
    image: 'https://images.unsplash.com/photo-1610890716171-6b1bb98ffaed?w=500&q=80',
    players: 12450,
    tags: ['Board', 'Multiplayer']
  },
  {
    id: 'g2',
    name: 'Teen Patti',
    image: 'https://images.unsplash.com/photo-1517815428172-23c21a1b181c?w=500&q=80',
    players: 8900,
    tags: ['Card', 'Casino']
  },
  {
    id: 'g3',
    name: 'Carrom',
    image: 'https://images.unsplash.com/photo-1608821950005-cb6d525fc0aa?w=500&q=80',
    players: 4500,
    tags: ['Board', 'Classic']
  },
  {
    id: 'g4',
    name: 'UNO',
    image: 'https://images.unsplash.com/photo-1628191140046-818a7a85e505?w=500&q=80',
    players: 3200,
    tags: ['Card', 'Fun']
  },
  {
    id: 'g5',
    name: 'Dominoes',
    image: 'https://images.unsplash.com/photo-1588720817088-7243c2c8fce4?w=500&q=80',
    players: 1800,
    tags: ['Board', 'Logic']
  }
];
