import { 
  collection, 
  doc, 
  onSnapshot, 
  addDoc, 
  updateDoc, 
  query, 
  orderBy, 
  where,
  Timestamp,
  limit,
  getDoc
} from 'firebase/firestore';
import { db } from '../firebase/config';

class RealtimeService {
  // ========== CHALLENGES ==========
  subscribeToChallenges(callback: (challenges: any[]) => void) {
    const q = query(collection(db, 'challenges'), orderBy('createdAt', 'desc'));
    
    return onSnapshot(q, (snapshot) => {
      const challenges = snapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      }));
      callback(challenges);
    });
  }

  subscribeToChallenge(challengeId: string, callback: (challenge: any) => void) {
    const docRef = doc(db, 'challenges', challengeId);
    
    return onSnapshot(docRef, (doc) => {
      if (doc.exists()) {
        callback({ id: doc.id, ...doc.data() });
      }
    });
  }

  async createChallenge(challengeData: any) {
    return await addDoc(collection(db, 'challenges'), {
      ...challengeData,
      createdAt: Timestamp.now(),
      updatedAt: Timestamp.now(),
      participants: 0,
      views: 0,
      submissions: 0
    });
  }

  async updateChallenge(challengeId: string, data: any) {
    const docRef = doc(db, 'challenges', challengeId);
    return await updateDoc(docRef, {
      ...data,
      updatedAt: Timestamp.now()
    });
  }

  async joinChallenge(challengeId: string, userId: string) {
    // Add participant
    await addDoc(collection(db, 'participants'), {
      challengeId,
      userId,
      joinedAt: Timestamp.now()
    });
    
    // Update participant count
    const challengeRef = doc(db, 'challenges', challengeId);
    const challengeSnap = await getDoc(challengeRef);
    if (challengeSnap.exists()) {
      const currentCount = challengeSnap.data().participants || 0;
      await updateDoc(challengeRef, {
        participants: currentCount + 1
      });
    }
  }

  async boostChallenge(challengeId: string, userId: string, amount: number) {
    await addDoc(collection(db, 'boosts'), {
      challengeId,
      userId,
      amount,
      boostedAt: Timestamp.now()
    });
  }

  // ========== COMMENTS ==========
  subscribeToComments(challengeId: string, callback: (comments: any[]) => void) {
    const q = query(
      collection(db, 'comments'),
      where('challengeId', '==', challengeId),
      orderBy('createdAt', 'desc')
    );
    
    return onSnapshot(q, (snapshot) => {
      const comments = snapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      }));
      callback(comments);
    });
  }

  async addComment(challengeId: string, userId: string, userName: string, text: string, avatar?: string) {
    return await addDoc(collection(db, 'comments'), {
      challengeId,
      userId,
      userName,
      avatar: avatar || '/api/placeholder/40/40',
      text,
      createdAt: Timestamp.now()
    });
  }

  // ========== SUBMISSIONS ==========
  subscribeToSubmissions(challengeId: string, callback: (submissions: any[]) => void) {
    const q = query(
      collection(db, 'submissions'),
      where('challengeId', '==', challengeId),
      orderBy('submittedAt', 'desc')
    );
    
    return onSnapshot(q, (snapshot) => {
      const submissions = snapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      }));
      callback(submissions);
    });
  }

  async submitEntry(challengeId: string, userId: string, entryData: any) {
    return await addDoc(collection(db, 'submissions'), {
      challengeId,
      userId,
      ...entryData,
      submittedAt: Timestamp.now(),
      votes: 0
    });
  }

  // ========== TOURNAMENTS ==========
  subscribeToTournaments(callback: (tournaments: any[]) => void) {
    const q = query(collection(db, 'tournaments'), orderBy('createdAt', 'desc'));
    
    return onSnapshot(q, (snapshot) => {
      const tournaments = snapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      }));
      callback(tournaments);
    });
  }

  subscribeToTournament(tournamentId: string, callback: (tournament: any) => void) {
    const docRef = doc(db, 'tournaments', tournamentId);
    
    return onSnapshot(docRef, (doc) => {
      if (doc.exists()) {
        callback({ id: doc.id, ...doc.data() });
      }
    });
  }

  // ========== LIVE EVENTS ==========
  subscribeToLiveEvents(callback: (events: any[]) => void) {
    const q = query(collection(db, 'liveEvents'), orderBy('startTime', 'asc'));
    
    return onSnapshot(q, (snapshot) => {
      const events = snapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      }));
      callback(events);
    });
  }

  subscribeToLiveEvent(eventId: string, callback: (event: any) => void) {
    const docRef = doc(db, 'liveEvents', eventId);
    
    return onSnapshot(docRef, (doc) => {
      if (doc.exists()) {
        callback({ id: doc.id, ...doc.data() });
      }
    });
  }

  async joinLiveEvent(eventId: string, userId: string) {
    await addDoc(collection(db, 'eventParticipants'), {
      eventId,
      userId,
      joinedAt: Timestamp.now()
    });
    
    // Update viewer count
    const eventRef = doc(db, 'liveEvents', eventId);
    const eventSnap = await getDoc(eventRef);
    if (eventSnap.exists()) {
      const currentViewers = eventSnap.data().viewers || 0;
      await updateDoc(eventRef, {
        viewers: currentViewers + 1
      });
    }
  }

  // ========== LEADERBOARD ==========
  subscribeToLeaderboard(_timeframe: string, callback: (users: any[]) => void) {
    const q = query(
      collection(db, 'users'), 
      orderBy('points', 'desc'),
      limit(100)
    );
    
    return onSnapshot(q, (snapshot) => {
      const users = snapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      }));
      callback(users);
    });
  }

  // ========== USER PROFILE ==========
  subscribeToUserProfile(userId: string, callback: (profile: any) => void) {
    const docRef = doc(db, 'users', userId);
    
    return onSnapshot(docRef, (doc) => {
      if (doc.exists()) {
        callback({ id: doc.id, ...doc.data() });
      }
    });
  }

  async updateUserProfile(userId: string, data: any) {
    const docRef = doc(db, 'users', userId);
    return await updateDoc(docRef, {
      ...data,
      updatedAt: Timestamp.now()
    });
  }

  async updateUserPremium(userId: string, isPremium: boolean) {
    const docRef = doc(db, 'users', userId);
    return await updateDoc(docRef, {
      isPremium,
      premiumSince: isPremium ? Timestamp.now() : null,
      updatedAt: Timestamp.now()
    });
  }

  // ========== FEED ==========
  subscribeToFeed(callback: (posts: any[]) => void) {
    const q = query(collection(db, 'feedPosts'), orderBy('createdAt', 'desc'), limit(50));
    
    return onSnapshot(q, (snapshot) => {
      const posts = snapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      }));
      callback(posts);
    });
  }

  async createFeedPost(userId: string, postData: any) {
    return await addDoc(collection(db, 'feedPosts'), {
      userId,
      ...postData,
      likes: 0,
      comments: 0,
      shares: 0,
      createdAt: Timestamp.now()
    });
  }

  // ========== USER CHALLENGES ==========
  subscribeToUserChallenges(userId: string, callback: (challenges: any[]) => void) {
    const q = query(
      collection(db, 'participants'),
      where('userId', '==', userId),
      orderBy('joinedAt', 'desc')
    );
    
    return onSnapshot(q, async (snapshot) => {
      const participantData = snapshot.docs.map(doc => doc.data());
      
      // Fetch full challenge data for each
      const challenges = await Promise.all(
        participantData.map(async (p: any) => {
          const challengeDoc = await getDoc(doc(db, 'challenges', p.challengeId));
          if (challengeDoc.exists()) {
            return { id: challengeDoc.id, ...challengeDoc.data() };
          }
          return null;
        })
      );
      
      callback(challenges.filter(c => c !== null));
    });
  }

  // ========== WINNERS ==========
  subscribeToWinners(callback: (winners: any[]) => void) {
    const q = query(collection(db, 'winners'), orderBy('wonAt', 'desc'), limit(20));
    
    return onSnapshot(q, (snapshot) => {
      const winners = snapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      }));
      callback(winners);
    });
  }

  // ========== NOTIFICATIONS ==========
  subscribeToNotifications(userId: string, callback: (notifications: any[]) => void) {
    const q = query(
      collection(db, 'notifications'),
      where('userId', '==', userId),
      orderBy('createdAt', 'desc'),
      limit(50)
    );
    
    return onSnapshot(q, (snapshot) => {
      const notifications = snapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      }));
      callback(notifications);
    });
  }

  async createNotification(userId: string, type: string, message: string, link?: string) {
    return await addDoc(collection(db, 'notifications'), {
      userId,
      type,
      message,
      link: link || '',
      read: false,
      createdAt: Timestamp.now()
    });
  }

  async markNotificationAsRead(notificationId: string) {
    const docRef = doc(db, 'notifications', notificationId);
    return await updateDoc(docRef, {
      read: true,
      readAt: Timestamp.now()
    });
  }
}

// Export singleton instance
export const realtimeService = new RealtimeService();
