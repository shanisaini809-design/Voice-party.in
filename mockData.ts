import { Room, User, Seat } from '../types';

export const currentUser: User = {
  id: 'u1',
  username: 'PartyKing',
  avatar: 'https://i.pravatar.cc/150?u=u1',
  level: 15,
  vip: true,
};

export const trendingRooms: Room[] = [
  {
    id: 'r1',
    name: 'Late Night Vibes 🌙',
    host: { id: 'h1', username: 'DJ_Neon', avatar: 'https://i.pravatar.cc/150?u=h1', level: 42, vip: true },
    theme: 'neon',
    onlineUsers: 124,
    tags: ['Music', 'Chill'],
    coverImage: 'https://images.unsplash.com/photo-1514525253161-7a46d19cd819?w=500&q=80',
  },
  {
    id: 'r2',
    name: 'Gaming Squad 🎮',
    host: { id: 'h2', username: 'ProGamer', avatar: 'https://i.pravatar.cc/150?u=h2', level: 25, vip: false },
    theme: 'gaming',
    onlineUsers: 56,
    tags: ['Gaming', 'BGMI'],
    coverImage: 'https://images.unsplash.com/photo-1542751371-adc38448a05e?w=500&q=80',
  },
  {
    id: 'r3',
    name: 'Royal Mehfil 👑',
    host: { id: 'h3', username: 'QueenBee', avatar: 'https://i.pravatar.cc/150?u=h3', level: 99, vip: true },
    theme: 'royal',
    onlineUsers: 342,
    tags: ['Poetry', 'Talk'],
    coverImage: 'https://images.unsplash.com/photo-1519671482749-fd098f3910c8?w=500&q=80',
    isPrivate: true,
    password: '123',
  },
  {
    id: 'r4',
    name: 'Space Explorers 🚀',
    host: { id: 'h4', username: 'Astro', avatar: 'https://i.pravatar.cc/150?u=h4', level: 12, vip: false },
    theme: 'space',
    onlineUsers: 89,
    tags: ['Sci-Fi', 'Movies'],
    coverImage: 'https://images.unsplash.com/photo-1462331940025-496dfbfc7564?w=500&q=80',
  },
  {
    id: 'r5',
    name: 'Music Lovers 🎧',
    host: { id: 'h5', username: 'Melody', avatar: 'https://i.pravatar.cc/150?u=h5', level: 18, vip: false },
    theme: 'neon',
    onlineUsers: 45,
    tags: ['Music', 'Singing'],
    coverImage: 'https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?w=500&q=80',
  },
  {
    id: 'r6',
    name: 'Morning Coffee ☕',
    host: { id: 'h6', username: 'Sunny', avatar: 'https://i.pravatar.cc/150?u=h6', level: 8, vip: false },
    theme: 'luxury',
    onlineUsers: 23,
    tags: ['Chat', 'Morning'],
    coverImage: 'https://images.unsplash.com/photo-1497935586351-b67a49e012bf?w=500&q=80',
  },
  {
    id: 'r7',
    name: 'Fitness Freaks 💪',
    host: { id: 'h7', username: 'GymBro', avatar: 'https://i.pravatar.cc/150?u=h7', level: 33, vip: true },
    theme: 'gaming',
    onlineUsers: 112,
    tags: ['Fitness', 'Health'],
    coverImage: 'https://images.unsplash.com/photo-1517836357463-d25dfeac3438?w=500&q=80',
  },
  {
    id: 'r8',
    name: 'Tech Talk 💻',
    host: { id: 'h8', username: 'DevGuy', avatar: 'https://i.pravatar.cc/150?u=h8', level: 50, vip: true },
    theme: 'space',
    onlineUsers: 210,
    tags: ['Coding', 'Tech'],
    coverImage: 'https://images.unsplash.com/photo-1518770660439-4636190af475?w=500&q=80',
  },
];

import { Post } from '../types';


export const mockChats = [
  { id: 1, name: "Alice Queen", avatar: "https://i.pravatar.cc/150?u=a1", lastMessage: "Let's join the music room!", time: "10:42 AM", unread: 2, online: true, isVoice: false },
  { id: 2, name: "DJ Neon", avatar: "https://i.pravatar.cc/150?u=h1", lastMessage: "Thanks for the gifts bro 🎁", time: "Yesterday", unread: 0, online: false, isVoice: false },
  { id: 3, name: "Rahul Singh", avatar: "https://i.pravatar.cc/150?u=r1", lastMessage: "0:14", time: "Tue", unread: 0, online: true, isVoice: true },
  { id: 4, name: "Priya Sharma", avatar: "https://i.pravatar.cc/150?u=p1", lastMessage: "Are you coming online?", time: "Mon", unread: 1, online: false, isVoice: false },
  { id: 5, name: "Ankit", avatar: "https://i.pravatar.cc/150?u=ank1", lastMessage: "Call me back", time: "Sun", unread: 0, online: false, isVoice: false }
];

export const mockRequests = [
  { id: 1, name: "Aman Verma", avatar: "https://i.pravatar.cc/150?u=am1", mutual: 12 },
  { id: 2, name: "Sara Khan", avatar: "https://i.pravatar.cc/150?u=sk1", mutual: 3 },
  { id: 3, name: "Vicky", avatar: "https://i.pravatar.cc/150?u=vk1", mutual: 5 }
];


export type NotificationType = 'message' | 'follower' | 'follow_back' | 'friend_request' | 'friend_accept' | 'room_invite' | 'mention' | 'tag' | 'share' | 'gift' | 'post_like' | 'post_comment' | 'comment_reply' | 'host_room' | 'event' | 'vip_expiry' | 'daily_reward' | 'coin_task' | 'recharge' | 'withdraw';

export interface AppNotification {
  id: string;
  type: NotificationType;
  title: string;
  message: string;
  time: string;
  icon?: string; // or an image URL if user
  isUnread?: boolean;
}

export const mockNotifications: AppNotification[] = [
  { id: 'n1', type: 'message', title: 'New Message', message: 'Alice sent you a message: "Hey, are you joining the room?"', time: 'Just now', icon: 'https://i.pravatar.cc/150?u=a1', isUnread: true },
  { id: 'n2', type: 'follower', title: 'New Follower', message: 'ProGamer started following you.', time: '2m ago', icon: 'https://i.pravatar.cc/150?u=h2', isUnread: true },
  { id: 'n3', type: 'follow_back', title: 'Follow Back', message: 'QueenBee followed you back.', time: '10m ago', icon: 'https://i.pravatar.cc/150?u=h3' },
  { id: 'n4', type: 'friend_request', title: 'Friend Request', message: 'Aman Verma sent you a friend request.', time: '15m ago', icon: 'https://i.pravatar.cc/150?u=am1' },
  { id: 'n5', type: 'friend_accept', title: 'Friend Accepted', message: 'Sara Khan accepted your friend request.', time: '1h ago', icon: 'https://i.pravatar.cc/150?u=sk1' },
  { id: 'n6', type: 'room_invite', title: 'Room Invite', message: 'DJ_Neon invited you to join "Late Night Vibes 🌙".', time: '2h ago', icon: 'https://i.pravatar.cc/150?u=h1' },
  { id: 'n7', type: 'mention', title: 'Mentioned You', message: 'Priya Sharma mentioned you in a comment.', time: '3h ago', icon: 'https://i.pravatar.cc/150?u=p1' },
  { id: 'n8', type: 'tag', title: 'Tagged You', message: 'Vicky tagged you in a new post.', time: 'Yesterday', icon: 'https://i.pravatar.cc/150?u=vk1' },
  { id: 'n9', type: 'share', title: 'Profile Shared', message: 'Someone shared your profile link.', time: 'Yesterday' },
  { id: 'n10', type: 'gift', title: 'New Gift', message: 'You received a Ferrari from Astro!', time: 'Yesterday', icon: 'https://i.pravatar.cc/150?u=h4' },
  { id: 'n11', type: 'post_like', title: 'Post Like', message: 'QueenBee and 23 others liked your post.', time: 'Yesterday', icon: 'https://i.pravatar.cc/150?u=h3' },
  { id: 'n12', type: 'post_comment', title: 'Post Comment', message: 'DJ_Neon commented: "Awesome vibes!"', time: 'Yesterday', icon: 'https://i.pravatar.cc/150?u=h1' },
  { id: 'n13', type: 'comment_reply', title: 'Comment Reply', message: 'Rahul Singh replied to your comment.', time: 'Yesterday', icon: 'https://i.pravatar.cc/150?u=r1' },
  { id: 'n14', type: 'host_room', title: 'Host is Live', message: 'ProGamer just started a new live room!', time: 'Yesterday', icon: 'https://i.pravatar.cc/150?u=h2' },
  { id: 'n15', type: 'event', title: 'Event Started', message: 'Summer Festival PK Battle is now Live!', time: '2 days ago' },
  { id: 'n16', type: 'vip_expiry', title: 'VIP Expiry', message: 'Your VIP status will expire in 3 days.', time: '2 days ago' },
  { id: 'n17', type: 'daily_reward', title: 'Daily Reward', message: 'You claimed 150 coins today.', time: '2 days ago' },
  { id: 'n18', type: 'coin_task', title: 'Task Completed', message: 'You completed the "Listen for 30 mins" task.', time: '2 days ago' },
  { id: 'n19', type: 'recharge', title: 'Recharge Success', message: 'Successfully recharged 1,000 Diamonds.', time: '3 days ago' },
  { id: 'n20', type: 'withdraw', title: 'Withdraw Success', message: 'Your withdrawal of $50 has been processed.', time: '1 week ago' },
];

export const mockPosts: Post[] = [
  {
    id: 'p1',
    author: currentUser,
    content: 'Just vibing in the Neon room! What a night 🌟',
    image: 'https://images.unsplash.com/photo-1542204165-65bf26472b9b?w=500&q=80',
    likes: 1240,
    comments: 89,
    shares: 12,
    timeAgo: '2 hours ago',
    isLikedByMe: true,
    location: 'Mumbai, India',
    hashtags: ['#vibes', '#party', '#neon'],
  },
  {
    id: 'p2',
    author: { id: 'h2', username: 'ProGamer', avatar: 'https://i.pravatar.cc/150?u=h2', level: 25, vip: false },
    content: 'Winner Winner Chicken Dinner! 🎮🏆',
    video: 'https://www.w3schools.com/html/mov_bbb.mp4',
    likes: 856,
    comments: 45,
    shares: 8,
    timeAgo: '5 hours ago',
    hashtags: ['#bgmi', '#gaming', '#winner'],
  },
  {
    id: 'p3',
    author: { id: 'h3', username: 'QueenBee', avatar: 'https://i.pravatar.cc/150?u=h3', level: 99, vip: true },
    content: 'A beautiful evening with beautiful people. Join my Royal Mehfil room now! 👑✨',
    image: 'https://images.unsplash.com/photo-1519671482749-fd098f3910c8?w=500&q=80',
    likes: 5430,
    comments: 320,
    shares: 150,
    timeAgo: '1 day ago',
    location: 'Dubai, UAE',
  }
];




export const shuffleData = () => {
  // Randomize online users
  trendingRooms.forEach(room => {
    room.onlineUsers = Math.floor(Math.random() * 500) + 10;
  });
  // Shuffle rooms
  trendingRooms.sort(() => Math.random() - 0.5);
  // Shuffle posts
  mockPosts.sort(() => Math.random() - 0.5);
  mockChats.sort(() => Math.random() - 0.5);
  mockRequests.sort(() => Math.random() - 0.5);
  
  // Randomize some profile stats on current user
  if (currentUser) {
    currentUser.level = Math.floor(Math.random() * 50) + 10;
  }
};
