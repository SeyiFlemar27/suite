import { useState, useEffect } from 'react';
import { realtimeService } from '../services/realtimeService';

// Real-time hook for challenges
export const useRealtimeChallenges = () => {
  const [challenges, setChallenges] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);
    const unsubscribe = realtimeService.subscribeToChallenges((data) => {
      setChallenges(data);
      setLoading(false);
    });

    return () => unsubscribe();
  }, []);

  return { challenges, loading };
};

// Real-time hook for a single challenge
export const useRealtimeChallenge = (id: string) => {
  const [challenge, setChallenge] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);
    const unsubscribe = realtimeService.subscribeToChallenge(id, (data) => {
      setChallenge(data);
      setLoading(false);
    });

    return () => unsubscribe();
  }, [id]);

  return { challenge, loading };
};

// Real-time hook for comments
export const useRealtimeComments = (challengeId: string) => {
  const [comments, setComments] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);
    const unsubscribe = realtimeService.subscribeToComments(challengeId, (data) => {
      setComments(data);
      setLoading(false);
    });

    return () => unsubscribe();
  }, [challengeId]);

  return { comments, loading };
};

// Real-time hook for tournaments
export const useRealtimeTournaments = () => {
  const [tournaments, setTournaments] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);
    const unsubscribe = realtimeService.subscribeToTournaments((data) => {
      setTournaments(data);
      setLoading(false);
    });

    return () => unsubscribe();
  }, []);

  return { tournaments, loading };
};

// Real-time hook for live events
export const useRealtimeLiveEvents = () => {
  const [events, setEvents] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);
    const unsubscribe = realtimeService.subscribeToLiveEvents((data) => {
      setEvents(data);
      setLoading(false);
    });

    return () => unsubscribe();
  }, []);

  return { events, loading };
};

// Real-time hook for leaderboard
export const useRealtimeLeaderboard = (timeframe: string = 'all') => {
  const [leaderboard, setLeaderboard] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);
    const unsubscribe = realtimeService.subscribeToLeaderboard(timeframe, (data) => {
      setLeaderboard(data);
      setLoading(false);
    });

    return () => unsubscribe();
  }, [timeframe]);

  return { leaderboard, loading };
};

// Real-time hook for user profile
export const useRealtimeUserProfile = (userId: string) => {
  const [profile, setProfile] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!userId) return;
    
    setLoading(true);
    const unsubscribe = realtimeService.subscribeToUserProfile(userId, (data) => {
      setProfile(data);
      setLoading(false);
    });

    return () => unsubscribe();
  }, [userId]);

  return { profile, loading };
};

// Real-time hook for feed posts
export const useRealtimeFeed = () => {
  const [posts, setPosts] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);
    const unsubscribe = realtimeService.subscribeToFeed((data) => {
      setPosts(data);
      setLoading(false);
    });

    return () => unsubscribe();
  }, []);

  return { posts, loading };
};

// Real-time hook for submissions
export const useRealtimeSubmissions = (challengeId: string) => {
  const [submissions, setSubmissions] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);
    const unsubscribe = realtimeService.subscribeToSubmissions(challengeId, (data) => {
      setSubmissions(data);
      setLoading(false);
    });

    return () => unsubscribe();
  }, [challengeId]);

  return { submissions, loading };
};

// Real-time hook for user's challenges
export const useRealtimeUserChallenges = (userId: string) => {
  const [challenges, setChallenges] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!userId) return;
    
    setLoading(true);
    const unsubscribe = realtimeService.subscribeToUserChallenges(userId, (data) => {
      setChallenges(data);
      setLoading(false);
    });

    return () => unsubscribe();
  }, [userId]);

  return { challenges, loading };
};

// Real-time hook for winners
export const useRealtimeWinners = () => {
  const [winners, setWinners] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);
    const unsubscribe = realtimeService.subscribeToWinners((data) => {
      setWinners(data);
      setLoading(false);
    });

    return () => unsubscribe();
  }, []);

  return { winners, loading };
};

// Real-time hook for notifications
export const useRealtimeNotifications = (userId: string) => {
  const [notifications, setNotifications] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!userId) return;
    
    setLoading(true);
    const unsubscribe = realtimeService.subscribeToNotifications(userId, (data) => {
      setNotifications(data);
      setLoading(false);
    });

    return () => unsubscribe();
  }, [userId]);

  return { notifications, loading };
};
