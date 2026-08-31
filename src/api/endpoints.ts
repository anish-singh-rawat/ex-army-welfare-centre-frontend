import { api } from './client';
import {
  AppContent,
  Conversation,
  DashboardStats,
  DirectMessage,
  Group,
  GroupMessage,
  Membership,
  User,
} from '../types';

export const AuthApi = {
  register: (body: Record<string, string>) =>
    api.post<{ token: string; user: User }>('/auth/register', body).then((r) => r.data),
  login: (body: { mobile: string; password: string }) =>
    api.post<{ token: string; user: User }>('/auth/login', body).then((r) => r.data),
  me: () => api.get<{ user: User }>('/auth/me').then((r) => r.data.user),
  logout: () => api.post('/auth/logout'),
};

export const GroupsApi = {
  list: (q?: string) =>
    api.get<{ groups: Group[] }>('/groups', { params: { q } }).then((r) => r.data.groups),
  get: (id: string) => api.get<{ group: Group }>(`/groups/${id}`).then((r) => r.data.group),
  create: (body: Partial<Group>) =>
    api.post<{ group: Group }>('/groups', body).then((r) => r.data.group),
  update: (id: string, body: Partial<Group>) =>
    api.put<{ group: Group }>(`/groups/${id}`, body).then((r) => r.data.group),
  remove: (id: string) => api.delete(`/groups/${id}`),
  messages: (groupId: string) =>
    api.get<{ messages: GroupMessage[] }>(`/groups/${groupId}/messages`).then((r) => r.data.messages),
  sendMessage: (groupId: string, text: string) =>
    api.post<{ message: GroupMessage }>(`/groups/${groupId}/messages`, { text }).then((r) => r.data.message),
};

export const MessagesApi = {
  remove: (id: string) => api.delete(`/messages/${id}`),
};

export const UsersApi = {
  get: (id: string) =>
    api.get<{ user: User; memberships: Membership[] }>(`/users/${id}`).then((r) => r.data),
  update: (id: string, body: Partial<User>) =>
    api.put<{ user: User }>(`/users/${id}`, body).then((r) => r.data.user),
};

export const MembershipsApi = {
  list: (params?: Record<string, string>) =>
    api.get<{ memberships: Membership[] }>('/memberships', { params }).then((r) => r.data.memberships),
  grant: (userId: string, groupId: string) =>
    api.post<{ membership: Membership }>('/memberships', { userId, groupId }).then((r) => r.data.membership),
  revoke: (id: string) => api.delete(`/memberships/${id}`),
};

export const AdminApi = {
  dashboard: () =>
    api.get<{ stats: DashboardStats }>('/admin/dashboard').then((r) => r.data.stats),
  users: (q?: string) =>
    api.get<{ users: Array<User & { memberships: Membership[] }> }>('/admin/users', { params: { q } }).then(
      (r) => r.data.users
    ),
  admins: () => api.get<{ admins: User[] }>('/admin/admins').then((r) => r.data.admins),
  promote: (userId: string) => api.post('/admin/admins', { userId }),
  demote: (id: string) => api.delete(`/admin/admins/${id}`),
  updateContent: (body: Partial<AppContent>) =>
    api.put<{ content: AppContent }>('/admin/content', body).then((r) => r.data.content),
};

export const ContentApi = {
  get: () => api.get<{ content: AppContent }>('/content').then((r) => r.data.content),
  admins: () =>
    api
      .get<{ admins: Array<User & { isAvailable: boolean }> }>('/admins')
      .then((r) => r.data.admins),
};

export const ChatApi = {
  conversations: () =>
    api.get<{ conversations: Conversation[] }>('/conversations').then((r) => r.data.conversations),
  create: (adminId: string, userId?: string) =>
    api
      .post<{ conversation: Conversation }>('/conversations', { adminId, userId })
      .then((r) => r.data.conversation),
  messages: (id: string) =>
    api.get<{ messages: DirectMessage[] }>(`/conversations/${id}/messages`).then((r) => r.data.messages),
  send: (id: string, message: string) =>
    api
      .post<{ message: DirectMessage }>(`/conversations/${id}/messages`, { message })
      .then((r) => r.data.message),
};
