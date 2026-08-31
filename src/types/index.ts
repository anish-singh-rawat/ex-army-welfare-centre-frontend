export type UserRole = 'USER' | 'ADMIN';
export type GroupType = 'FREE' | 'PAID';
export type MembershipStatus = 'ACTIVE' | 'EXPIRED' | 'REVOKED';

export interface User {
  _id: string;
  id?: string;
  fullName: string;
  mobile: string;
  email?: string;
  role: UserRole;
  profileImage?: string;
  createdAt: string;
}

export interface Group {
  _id: string;
  id?: string;
  name: string;
  description: string;
  image?: string;
  type: GroupType;
  membershipFee: number;
  isActive: boolean;
  lastMessage?: string;
  lastMessageAt?: string;
  hasAccess?: boolean;
  membershipLabel?: string;
}

export interface GroupMessage {
  _id: string;
  groupId: string;
  senderId: User | string;
  text: string;
  image?: string;
  createdAt: string;
}

export interface Membership {
  _id: string;
  userId: User | string;
  groupId: Group | string;
  status: MembershipStatus;
  startedAt: string;
  expiresAt?: string;
}

export interface Conversation {
  _id: string;
  userId: User;
  adminId: User;
  lastMessage?: string;
  lastMessageAt?: string;
}

export interface DirectMessage {
  _id: string;
  conversationId: string;
  senderId: string;
  receiverId: string;
  message: string;
  createdAt: string;
  readAt?: string;
}

export interface AppContent {
  businessName: string;
  tagline: { en: string; hi: string };
  about: { en: string; hi: string };
  incomeTax: { en: string; hi: string };
  jobAlert: { en: string; hi: string };
  services: string[];
  contactNumber: string;
  whatsappLink: string;
  whatsappChannel: string;
  membershipFeeHint: number;
}

export interface DashboardStats {
  totalUsers: number;
  freeGroups: number;
  paidGroups: number;
  activeMemberships: number;
}
