import { UserProfile, Pet, Post, Story, Group, NotificationItem, Conversation, ReactionType, ArchitectureDoc } from '../types';

export const api = {
  // User
  async getCurrentUser(): Promise<UserProfile> {
    const res = await fetch('/api/users/me');
    if (!res.ok) throw new Error('Error al cargar perfil de usuario');
    return res.json();
  },

  async updateUser(updates: Partial<UserProfile>): Promise<UserProfile> {
    const res = await fetch('/api/users/me', {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(updates)
    });
    if (!res.ok) throw new Error('Error al actualizar perfil');
    return res.json();
  },

  // Pets
  async getPets(): Promise<Pet[]> {
    const res = await fetch('/api/pets');
    if (!res.ok) throw new Error('Error al cargar mascotas');
    return res.json();
  },

  async getPet(id: string): Promise<Pet> {
    const res = await fetch(`/api/pets/${id}`);
    if (!res.ok) throw new Error('Error al cargar mascota');
    return res.json();
  },

  async createPet(petData: Partial<Pet>): Promise<Pet> {
    const res = await fetch('/api/pets', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(petData)
    });
    if (!res.ok) throw new Error('Error al registrar mascota');
    return res.json();
  },

  async updatePet(id: string, updates: Partial<Pet>): Promise<Pet> {
    const res = await fetch(`/api/pets/${id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(updates)
    });
    if (!res.ok) throw new Error('Error al actualizar mascota');
    return res.json();
  },

  async lightPetCandle(petId: string): Promise<{ success: boolean; candlesCount: number }> {
    const res = await fetch(`/api/pets/${petId}/candle`, {
      method: 'POST'
    });
    if (!res.ok) throw new Error('Error al encender vela');
    return res.json();
  },

  async addPetMilestone(petId: string, milestone: { title: string; date: string; description: string; icon: string }) {
    const res = await fetch(`/api/pets/${petId}/milestones`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(milestone)
    });
    if (!res.ok) throw new Error('Error al añadir hito');
    return res.json();
  },

  async addMedicalRecord(petId: string, record: any): Promise<{ record: any; pet: Pet }> {
    const res = await fetch(`/api/pets/${petId}/medical-records`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(record)
    });
    if (!res.ok) {
      const errorData = await res.json().catch(() => ({}));
      throw new Error(errorData.error || 'Error al guardar historial médico');
    }
    return res.json();
  },

  async toggleMedicalReminder(petId: string, recordId: string): Promise<{ record: any; pet: Pet }> {
    const res = await fetch(`/api/pets/${petId}/medical-records/${recordId}/toggle-reminder`, {
      method: 'PUT'
    });
    if (!res.ok) throw new Error('Error al actualizar recordatorio');
    return res.json();
  },

  async deleteMedicalRecord(petId: string, recordId: string): Promise<{ success: boolean; pet: Pet }> {
    const res = await fetch(`/api/pets/${petId}/medical-records/${recordId}`, {
      method: 'DELETE'
    });
    if (!res.ok) throw new Error('Error al eliminar registro médico');
    return res.json();
  },

  // Posts
  async getPosts(params?: { filter?: string; category?: string; petId?: string }): Promise<Post[]> {
    const query = new URLSearchParams(params as Record<string, string>).toString();
    const res = await fetch(`/api/posts${query ? `?${query}` : ''}`);
    if (!res.ok) throw new Error('Error al cargar publicaciones');
    return res.json();
  },

  async createPost(postData: Partial<Post>): Promise<Post> {
    const res = await fetch('/api/posts', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(postData)
    });
    if (!res.ok) throw new Error('Error al crear publicación');
    return res.json();
  },

  async reactToPost(postId: string, reaction: ReactionType) {
    const res = await fetch(`/api/posts/${postId}/react`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ reaction })
    });
    if (!res.ok) throw new Error('Error al reaccionar');
    return res.json();
  },

  async candlePost(postId: string) {
    const res = await fetch(`/api/posts/${postId}/candle`, {
      method: 'POST'
    });
    if (!res.ok) throw new Error('Error al encender vela en la publicación');
    return res.json();
  },

  async addComment(postId: string, content: string) {
    const res = await fetch(`/api/posts/${postId}/comment`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ content })
    });
    if (!res.ok) throw new Error('Error al enviar comentario');
    return res.json();
  },

  // Stories
  async getStories(): Promise<Story[]> {
    const res = await fetch('/api/stories');
    if (!res.ok) throw new Error('Error al cargar historias');
    return res.json();
  },

  async createStory(storyData: { petId?: string; mediaUrl: string; caption: string }): Promise<Story> {
    const res = await fetch('/api/stories', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(storyData)
    });
    if (!res.ok) throw new Error('Error al crear historia');
    return res.json();
  },

  // Groups
  async getGroups(): Promise<Group[]> {
    const res = await fetch('/api/groups');
    if (!res.ok) throw new Error('Error al cargar grupos');
    return res.json();
  },

  async joinGroup(id: string): Promise<{ isJoined: boolean; membersCount: number }> {
    const res = await fetch(`/api/groups/${id}/join`, {
      method: 'POST'
    });
    if (!res.ok) throw new Error('Error al unirse al grupo');
    return res.json();
  },

  async createGroup(groupData: Partial<Group>): Promise<Group> {
    const res = await fetch('/api/groups', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(groupData)
    });
    if (!res.ok) throw new Error('Error al crear grupo');
    return res.json();
  },

  // Notifications
  async getNotifications(): Promise<NotificationItem[]> {
    const res = await fetch('/api/notifications');
    if (!res.ok) throw new Error('Error al cargar notificaciones');
    return res.json();
  },

  async markNotificationRead(id: string) {
    await fetch(`/api/notifications/${id}/read`, { method: 'POST' });
  },

  async markAllNotificationsRead() {
    await fetch('/api/notifications/mark-all-read', { method: 'POST' });
  },

  // Conversations
  async getConversations(): Promise<Conversation[]> {
    const res = await fetch('/api/conversations');
    if (!res.ok) throw new Error('Error al cargar conversaciones');
    return res.json();
  },

  async sendMessage(conversationId: string, text: string) {
    const res = await fetch(`/api/conversations/${conversationId}/messages`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ text })
    });
    if (!res.ok) throw new Error('Error al enviar mensaje');
    return res.json();
  },

  // AI Memorial Assistant
  async generateAIMemorial(data: {
    petName: string;
    species: string;
    breed?: string;
    traits?: string[];
    memorableMoments?: string;
    type?: 'tribute' | 'bio';
  }): Promise<{ tribute: string; source: string }> {
    const res = await fetch('/api/ai/memorial-tribute', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data)
    });
    if (!res.ok) throw new Error('Error al generar homenaje con IA');
    return res.json();
  },

  // AI Pet Image Validation
  async validatePetImage(imageBase64: string, mimeType?: string): Promise<{
    isValid: boolean;
    detectedType: 'animal' | 'person' | 'object' | 'unknown';
    animalSpecies: string | null;
    message: string;
  }> {
    const res = await fetch('/api/ai/validate-pet-image', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ imageBase64, mimeType })
    });
    if (!res.ok) {
      const err = await res.json().catch(() => ({}));
      throw new Error(err.message || 'Error al validar imagen con IA');
    }
    return res.json();
  },

  // System Architecture
  async getArchitectureDoc(): Promise<any> {
    const res = await fetch('/api/architecture');
    if (!res.ok) throw new Error('Error al cargar especificaciones de arquitectura');
    return res.json();
  },

  // Pet Passport
  async addPassportStamp(petId: string, stampData: Partial<any>): Promise<{ stamp: any; pet: Pet }> {
    const res = await fetch(`/api/pets/${petId}/passport-stamps`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(stampData)
    });
    if (!res.ok) throw new Error('Error al guardar sello en el pasaporte');
    return res.json();
  },

  async generatePassportAI(data: {
    petName: string;
    species: string;
    breed?: string;
    country: string;
    landmarkName: string;
    city: string;
    style: string;
    landmarkImageUrl?: string;
  }): Promise<{ success: boolean; travelStory: string; photoUrl: string; visaNumber: string }> {
    const res = await fetch('/api/ai/generate-passport-image', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data)
    });
    if (!res.ok) throw new Error('Error al generar la experiencia de viaje');
    return res.json();
  }
};
