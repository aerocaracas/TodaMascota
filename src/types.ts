export type PetSpecies = 'dog' | 'cat' | 'bird' | 'rabbit' | 'hamster' | 'horse' | 'reptile' | 'other';

export interface PassportStamp {
  id: string;
  country: string;
  countryCode: string;
  flag: string;
  landmarkName: string;
  city: string;
  photoUrl: string;
  date: string;
  style: string;
  visaNumber: string;
  travelStory?: string;
}

export interface Pet {
  id: string;
  userId: string;
  name: string;
  species: PetSpecies;
  breed: string;
  birthDate: string;
  passingDate?: string;
  isMemorial: boolean; // True if in Rainbow Bridge
  avatar: string;
  coverPhoto: string;
  bio: string;
  memorialMessage?: string;
  personalityTraits: string[];
  favoriteThings: {
    food?: string;
    toy?: string;
    activity?: string;
    place?: string;
  };
  stats: {
    candlesCount: number;
    memoriesCount: number;
    followersCount: number;
  };
  milestones: {
    id: string;
    title: string;
    date: string;
    description: string;
    icon: string;
  }[];
  healthNotes?: {
    date: string;
    title: string;
    note: string;
  }[];
  medicalRecords?: MedicalRecord[];
  passportStamps?: PassportStamp[];
}

export type MedicalRecordType =
  | 'vaccine'
  | 'deworming'
  | 'checkup'
  | 'surgery'
  | 'medication'
  | 'dental'
  | 'lab'
  | 'other';

export interface MedicalReminder {
  id: string;
  title: string;
  scheduledDate: string; // YYYY-MM-DD
  scheduledTime?: string; // HH:mm
  notes?: string;
  isCompleted: boolean;
  notifyInTodaMascota: boolean;
  alertDaysBefore?: number;
}

export interface MedicalRecord {
  id: string;
  title: string;
  type: MedicalRecordType;
  date: string;
  veterinarian?: string;
  clinic?: string;
  diagnosis?: string;
  treatment?: string;
  medications?: string;
  weightKg?: number;
  cost?: string;
  notes?: string;
  reminder?: MedicalReminder;
}

export type ReactionType = 'paw' | 'love' | 'rainbow' | 'hug';

export interface Comment {
  id: string;
  postId: string;
  authorId: string;
  authorName: string;
  authorAvatar: string;
  authorPetName?: string;
  content: string;
  timestamp: string;
  likes: number;
  userLiked?: boolean;
}

export type PostCategory = 'memory' | 'adventure' | 'health' | 'tribute' | 'funny' | 'adoption';

export interface Post {
  id: string;
  authorId: string;
  authorName: string;
  authorAvatar: string;
  authorHandle: string;
  petId?: string;
  petName?: string;
  petSpecies?: PetSpecies;
  petAvatar?: string;
  isMemorialPost: boolean;
  category: PostCategory;
  content: string;
  mediaUrls: string[];
  candleCount: number;
  hasUserCandled?: boolean;
  reactions: {
    paw: number;
    love: number;
    rainbow: number;
    hug: number;
    userReaction?: ReactionType | null;
  };
  comments: Comment[];
  commentsCount: number;
  sharesCount: number;
  timestamp: string;
  isPinned?: boolean;
  location?: string;
}

export interface Story {
  id: string;
  petId?: string;
  petName: string;
  userName: string;
  userAvatar: string;
  petAvatar: string;
  mediaUrl: string;
  caption: string;
  isMemorial: boolean;
  timestamp: string;
  isViewed?: boolean;
}

export interface Group {
  id: string;
  name: string;
  category: string;
  description: string;
  coverImage: string;
  icon: string;
  membersCount: number;
  postsCount: number;
  isJoined: boolean;
  rules: string[];
  tags: string[];
  location?: string;
}

export interface UserProfile {
  id: string;
  name: string;
  handle: string;
  avatar: string;
  coverPhoto: string;
  bio: string;
  location: string;
  joinDate: string;
  pets: Pet[];
  stats: {
    petsCount: number;
    memoriesShared: number;
    candlesLit: number;
    friendsCount: number;
  };
  settings: {
    theme: 'light' | 'dark' | 'warm';
    seniorMode: boolean; // Larger text, high contrast, simplified navigation
    fontSize: 'normal' | 'large' | 'extra-large';
    autoPlayMedia: boolean;
    notifyCandles: boolean;
    notifyComments: boolean;
    privacyLevel: 'public' | 'friends' | 'private';
  };
}

export interface NotificationItem {
  id: string;
  type: 'reaction' | 'comment' | 'candle' | 'anniversary' | 'group' | 'milestone';
  actorName: string;
  actorAvatar: string;
  petName?: string;
  text: string;
  targetId?: string;
  timestamp: string;
  isRead: boolean;
}

export interface ChatMessage {
  id: string;
  senderId: string;
  senderName: string;
  senderAvatar: string;
  recipientId: string;
  text: string;
  timestamp: string;
  petTag?: string;
  mediaUrl?: string;
}

export interface Conversation {
  id: string;
  participantId: string;
  participantName: string;
  participantAvatar: string;
  participantPetName?: string;
  lastMessage: string;
  lastMessageTime: string;
  unreadCount: number;
  messages: ChatMessage[];
}

export interface ArchitectureDoc {
  title: string;
  overview: string;
  pillars: {
    name: string;
    description: string;
    technologies: string[];
    sla: string;
  }[];
  c4Model: {
    layer: string;
    components: string[];
    rationale: string;
  }[];
  databaseSchema: {
    table: string;
    description: string;
    indexes: string[];
  }[];
  scalabilityStrategy: string[];
  securityAndPrivacy: string[];
}
