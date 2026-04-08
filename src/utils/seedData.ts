import { collection, addDoc, Timestamp } from 'firebase/firestore';
import { db } from '../firebase/config';

export const seedInitialData = async () => {
  try {
    // Seed Challenges
    const challengesData = [
      {
        title: "Sunset Photography Challenge",
        category: "Photography",
        description: "Capture the perfect golden hour moment. Show us your best sunset photography skills.",
        difficulty: "Intermediate",
        prize: "$500",
        prizePool: 500,
        deadline: "2024-12-31",
        participants: 24,
        status: "Active",
        image: "https://images.unsplash.com/photo-1495616811223-4d98c6e9c869?w=800",
        createdAt: Timestamp.now(),
        views: 156,
        submissions: 12
      },
      {
        title: "UI Design Sprint",
        category: "Design",
        description: "Design a mobile app interface for a food delivery service in 48 hours.",
        difficulty: "Advanced",
        prize: "$1000",
        prizePool: 1000,
        deadline: "2024-12-25",
        participants: 45,
        status: "Active",
        image: "https://images.unsplash.com/photo-1561070791-2526d30994b5?w=800",
        createdAt: Timestamp.now(),
        views: 298,
        submissions: 23
      },
      {
        title: "Code Golf Challenge",
        category: "Programming",
        description: "Write the shortest code possible to solve algorithmic puzzles.",
        difficulty: "Expert",
        prize: "$750",
        prizePool: 750,
        deadline: "2024-12-28",
        participants: 67,
        status: "Active",
        image: "https://images.unsplash.com/photo-1515879218367-8466d910aaa4?w=800",
        createdAt: Timestamp.now(),
        views: 423,
        submissions: 34
      }
    ];

    for (const challenge of challengesData) {
      await addDoc(collection(db, 'challenges'), challenge);
    }

    // Seed Tournaments
    const tournamentsData = [
      {
        title: "Summer Design Championship",
        status: "Active",
        prize: "$5,000",
        participants: 128,
        progress: 65,
        rounds: 4,
        currentRound: 3,
        image: "https://images.unsplash.com/photo-1542744173-8e7e53415bb0?w=800",
        createdAt: Timestamp.now()
      },
      {
        title: "Winter Code Sprint",
        status: "Upcoming",
        prize: "$3,500",
        participants: 0,
        progress: 0,
        rounds: 3,
        currentRound: 0,
        image: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=800",
        createdAt: Timestamp.now()
      }
    ];

    for (const tournament of tournamentsData) {
      await addDoc(collection(db, 'tournaments'), tournament);
    }

    // Seed Live Events
    const liveEventsData = [
      {
        title: "Portfolio Review Session",
        status: "Live Now",
        viewers: 245,
        host: "Sarah Anderson",
        image: "https://images.unsplash.com/photo-1591115765373-5207764f72e7?w=800",
        startTime: Timestamp.now(),
        isLive: true
      },
      {
        title: "Design Masterclass",
        status: "Starting Soon",
        viewers: 0,
        host: "Michael Chen",
        image: "https://images.unsplash.com/photo-1558403194-611308249627?w=800",
        startTime: Timestamp.fromDate(new Date(Date.now() + 3600000)),
        isLive: false
      }
    ];

    for (const event of liveEventsData) {
      await addDoc(collection(db, 'liveEvents'), event);
    }

    // Seed Users for Leaderboard
    const usersData = [
      {
        name: "Alex Rivera",
        email: "alex@example.com",
        points: 1245,
        badges: 8,
        wins: 12,
        isPremium: true,
        avatar: "https://i.pravatar.cc/150?img=1",
        createdAt: Timestamp.now()
      },
      {
        name: "Sarah Chen",
        email: "sarah@example.com",
        points: 1120,
        badges: 7,
        wins: 10,
        isPremium: true,
        avatar: "https://i.pravatar.cc/150?img=2",
        createdAt: Timestamp.now()
      },
      {
        name: "Mike Johnson",
        email: "mike@example.com",
        points: 980,
        badges: 6,
        wins: 8,
        isPremium: false,
        avatar: "https://i.pravatar.cc/150?img=3",
        createdAt: Timestamp.now()
      }
    ];

    for (const user of usersData) {
      await addDoc(collection(db, 'users'), user);
    }

    // Seed Feed Posts
    const feedPostsData = [
      {
        userId: "user1",
        userName: "Emma Wilson",
        avatar: "https://i.pravatar.cc/150?img=5",
        type: "submission",
        challengeTitle: "Sunset Photography Challenge",
        image: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800",
        description: "Just submitted my entry for the sunset challenge! Can't wait to see the results.",
        likes: 24,
        comments: 5,
        shares: 2,
        createdAt: Timestamp.now()
      },
      {
        userId: "user2",
        userName: "John Davis",
        avatar: "https://i.pravatar.cc/150?img=6",
        type: "win",
        challengeTitle: "UI Design Sprint",
        badge: "First Place 🥇",
        description: "Won first place in the UI Design Sprint! Thanks everyone for the support!",
        likes: 89,
        comments: 12,
        shares: 8,
        createdAt: Timestamp.now()
      }
    ];

    for (const post of feedPostsData) {
      await addDoc(collection(db, 'feedPosts'), post);
    }

    // Seed Winners
    const winnersData = [
      {
        name: "Alex Rivera",
        challengeTitle: "Macro Photography Challenge",
        prize: "$500",
        votes: 234,
        image: "https://images.unsplash.com/photo-1516339901601-2e1b62dc0c45?w=800",
        avatar: "https://i.pravatar.cc/150?img=1",
        wonAt: Timestamp.now()
      },
      {
        name: "Sarah Chen",
        challengeTitle: "Abstract Art Contest",
        prize: "$750",
        votes: 189,
        image: "https://images.unsplash.com/photo-1541961017774-22349e4a1262?w=800",
        avatar: "https://i.pravatar.cc/150?img=2",
        wonAt: Timestamp.now()
      }
    ];

    for (const winner of winnersData) {
      await addDoc(collection(db, 'winners'), winner);
    }

    console.log('✅ Initial data seeded successfully!');
  } catch (error) {
    console.error('❌ Error seeding data:', error);
  }
};
