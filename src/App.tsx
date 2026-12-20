import React, { useState, useEffect } from 'react';
import {
  Home,
  Heart,
  Sparkles,
  Users,
  BookOpen,
  Settings,
  PlusCircle,
  MessageCircle,
  Loader2,
  Server
} from 'lucide-react';
import { UserProfile, Post, Story, Group, NotificationItem, ReactionType } from './types';
import { api } from './lib/api';
import { Header } from './components/Header';
import { Sidebar } from './components/Sidebar';
import { FeedView } from './components/FeedView';
import { PetProfileView } from './components/PetProfileView';
import { CommunityView } from './components/CommunityView';
import { MemoryBookView } from './components/MemoryBookView';
import { SettingsView } from './components/SettingsView';
import { ArchitectureView } from './components/ArchitectureView';
import { PetPassportView } from './components/PetPassportView';
import { PostCreator } from './components/PostCreator';
import { CreatePetModal } from './components/CreatePetModal';
import { ChatModal } from './components/ChatModal';

export default function App() {
  const [currentUser, setCurrentUser] = useState<UserProfile | null>(null);
  const [posts, setPosts] = useState<Post[]>([]);
  const [stories, setStories] = useState<Story[]>([]);
  const [groups, setGroups] = useState<Group[]>([]);
  const [notifications, setNotifications] = useState<NotificationItem[]>([]);
  const [activeTab, setActiveTab] = useState<string>('dashboard');
  const [activeFilter, setActiveFilter] = useState<string>('all');
  const [selectedPetId, setSelectedPetId] = useState<string | undefined>(undefined);
  const [loading, setLoading] = useState(true);

  // Modals
  const [showCreatePostModal, setShowCreatePostModal] = useState(false);
  const [showCreatePetModal, setShowCreatePetModal] = useState(false);
  const [showChatModal, setShowChatModal] = useState(false);

  useEffect(() => {
    loadInitialData();
  }, []);

  const loadInitialData = async () => {
    setLoading(true);
    try {
      const [user, postsData, storiesData, groupsData, notifsData] = await Promise.all([
        api.getCurrentUser(),
        api.getPosts(),
        api.getStories(),
        api.getGroups(),
        api.getNotifications()
      ]);
      setCurrentUser(user);
      setPosts(postsData);
      setStories(storiesData);
      setGroups(groupsData);
      setNotifications(notifsData);
    } catch (err) {
      console.error('Error loading initial data:', err);
    } finally {
      setLoading(false);
    }
  };

  const reloadPosts = async () => {
    try {
      const data = await api.getPosts({ filter: activeFilter });
      setPosts(data);
    } catch (err) {
      console.error(err);
    }
  };

  const handleFilterChange = async (filter: string) => {
    setActiveFilter(filter);
    try {
      const data = await api.getPosts({ filter });
      setPosts(data);
    } catch (err) {
      console.error(err);
    }
  };

  const handleReact = async (postId: string, reaction: ReactionType) => {
    try {
      const updatedReactions = await api.reactToPost(postId, reaction);
      setPosts((prev) =>
        prev.map((p) => {
          if (p.id === postId) {
            return {
              ...p,
              reactions: updatedReactions
            };
          }
          return p;
        })
      );
    } catch (err) {
      console.error(err);
    }
  };

  const handleCandle = async (postId: string) => {
    try {
      const res = await api.candlePost(postId);
      setPosts((prev) =>
        prev.map((p) => {
          if (p.id === postId) {
            return {
              ...p,
              candleCount: res.candleCount,
              hasUserCandled: res.hasUserCandled
            };
          }
          return p;
        })
      );
      if (currentUser && res.hasUserCandled) {
        setCurrentUser({
          ...currentUser,
          stats: {
            ...currentUser.stats,
            candlesLit: currentUser.stats.candlesLit + 1
          }
        });
      }
    } catch (err) {
      console.error(err);
    }
  };

  const handleAddComment = async (postId: string, text: string) => {
    try {
      const newComment = await api.addComment(postId, text);
      setPosts((prev) =>
        prev.map((p) => {
          if (p.id === postId) {
            return {
              ...p,
              comments: [...p.comments, newComment],
              commentsCount: p.commentsCount + 1
            };
          }
          return p;
        })
      );
    } catch (err) {
      console.error(err);
    }
  };

  const handleToggleSeniorMode = async () => {
    if (!currentUser) return;
    const newSeniorMode = !currentUser.settings.seniorMode;
    const updated = await api.updateUser({
      settings: {
        ...currentUser.settings,
        seniorMode: newSeniorMode,
        fontSize: newSeniorMode ? 'large' : 'normal'
      }
    });
    setCurrentUser(updated);
  };

  const handleMarkNotificationsRead = async () => {
    try {
      await api.markAllNotificationsRead();
      setNotifications((prev) => prev.map((n) => ({ ...n, isRead: true })));
    } catch (err) {
      console.error(err);
    }
  };

  const handleNavigate = (tab: string, petId?: string) => {
    if (tab === 'messages') {
      setShowChatModal(true);
      return;
    }
    setActiveTab(tab);
    if (petId) {
      setSelectedPetId(petId);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const unreadNotifsCount = notifications.filter((n) => !n.isRead).length;

  const isSenior = currentUser?.settings?.seniorMode;
  const fontSizeClass =
    currentUser?.settings?.fontSize === 'extra-large'
      ? 'text-lg'
      : currentUser?.settings?.fontSize === 'large'
      ? 'text-base'
      : 'text-sm';

  if (loading) {
    return (
      <div className="min-h-screen bg-slate-50 flex flex-col items-center justify-center p-4">
        <div className="w-16 h-16 rounded-3xl bg-gradient-to-tr from-amber-500 via-rose-500 to-indigo-600 flex items-center justify-center text-white text-3xl shadow-xl animate-bounce mb-4">
          🐾
        </div>
        <h2 className="text-xl font-extrabold text-slate-800 font-['Outfit']">Cargando TodaMascota...</h2>
        <p className="text-xs text-slate-500 mt-1">Conectando con los recuerdos de nuestras mascotas 🌈</p>
      </div>
    );
  }

  return (
    <div
      id="todamascota-root-app"
      className={`min-h-screen bg-[#F0F2F5] text-slate-900 flex flex-col ${fontSizeClass} ${
        isSenior ? 'font-medium' : ''
      }`}
    >
      {/* Top Header Navigation */}
      <Header
        currentUser={currentUser}
        notifications={notifications}
        unreadNotifsCount={unreadNotifsCount}
        unreadMessagesCount={1}
        onOpenCreatePost={() => setShowCreatePostModal(true)}
        onOpenCreatePet={() => setShowCreatePetModal(true)}
        onOpenMessages={() => setShowChatModal(true)}
        onNavigate={handleNavigate}
        onToggleSeniorMode={handleToggleSeniorMode}
        onMarkNotificationsRead={handleMarkNotificationsRead}
        activeTab={activeTab}
      />

      {/* Main Container Layout */}
      <div className="flex-1 max-w-7xl w-full mx-auto px-3 sm:px-6 py-4 sm:py-6 flex flex-col lg:flex-row gap-6">
        
        {/* Left Desktop Sidebar */}
        <div className="hidden lg:block">
          <Sidebar
            activeTab={activeTab}
            onNavigate={handleNavigate}
            currentUser={currentUser}
            onOpenCreatePet={() => setShowCreatePetModal(true)}
          />
        </div>

        {/* Central Dynamic Content Area */}
        <main className="flex-1 min-w-0 pb-20 lg:pb-8">
          {activeTab === 'dashboard' && (
            <FeedView
              posts={posts}
              stories={stories}
              groups={groups}
              currentUser={currentUser}
              activeFilter={activeFilter}
              onFilterChange={handleFilterChange}
              onReact={handleReact}
              onCandle={handleCandle}
              onAddComment={handleAddComment}
              onPostCreated={reloadPosts}
              onStoryAdded={async () => {
                const s = await api.getStories();
                setStories(s);
              }}
              onNavigate={handleNavigate}
              onOpenCreatePet={() => setShowCreatePetModal(true)}
            />
          )}

          {activeTab === 'pets' && (
            <PetProfileView
              pets={currentUser?.pets || []}
              selectedPetId={selectedPetId}
              currentUser={currentUser}
              onPetUpdated={async () => {
                const u = await api.getCurrentUser();
                setCurrentUser(u);
              }}
              onOpenCreatePet={() => setShowCreatePetModal(true)}
              isRainbowDedicatedView={false}
            />
          )}

          {activeTab === 'pet-passport' && (
            <PetPassportView
              currentUser={currentUser}
              pets={currentUser?.pets || []}
              onPetUpdated={async () => {
                const u = await api.getCurrentUser();
                setCurrentUser(u);
              }}
              onNavigateToFeed={() => handleNavigate('dashboard')}
            />
          )}

          {activeTab === 'rainbow-memorial' && (
            <PetProfileView
              pets={currentUser?.pets || []}
              selectedPetId={selectedPetId}
              currentUser={currentUser}
              onPetUpdated={async () => {
                const u = await api.getCurrentUser();
                setCurrentUser(u);
              }}
              onOpenCreatePet={() => setShowCreatePetModal(true)}
              isRainbowDedicatedView={true}
            />
          )}

          {activeTab === 'community' && (
            <CommunityView
              groups={groups}
              currentUser={currentUser}
              onGroupUpdated={async () => {
                const g = await api.getGroups();
                setGroups(g);
              }}
              onNavigate={handleNavigate}
            />
          )}

          {activeTab === 'memory-book' && (
            <MemoryBookView
              pets={currentUser?.pets || []}
              currentUser={currentUser}
            />
          )}

          {activeTab === 'settings' && (
            <SettingsView
              currentUser={currentUser}
              onUserUpdated={async () => {
                const u = await api.getCurrentUser();
                setCurrentUser(u);
              }}
            />
          )}

          {activeTab === 'architecture' && (
            <ArchitectureView />
          )}
        </main>

      </div>

      {/* Mobile Bottom Navigation Bar */}
      <nav
        id="todamascota-mobile-nav"
        className="lg:hidden fixed bottom-0 left-0 right-0 z-40 bg-white/95 backdrop-blur-md border-t border-slate-200 py-1.5 px-3 flex items-center justify-around shadow-lg"
      >
        <button
          onClick={() => handleNavigate('dashboard')}
          className={`flex flex-col items-center gap-0.5 p-1 text-xs font-semibold ${
            activeTab === 'dashboard' ? 'text-amber-600' : 'text-slate-500'
          }`}
        >
          <Home className="w-5 h-5" />
          <span className="text-[10px]">Muro</span>
        </button>

        <button
          onClick={() => handleNavigate('pets')}
          className={`flex flex-col items-center gap-0.5 p-1 text-xs font-semibold ${
            activeTab === 'pets' ? 'text-rose-600' : 'text-slate-500'
          }`}
        >
          <Heart className="w-5 h-5" />
          <span className="text-[10px]">Mascotas</span>
        </button>

        <button
          onClick={() => setShowCreatePostModal(true)}
          className="flex flex-col items-center -mt-5"
        >
          <div className="w-12 h-12 rounded-full bg-gradient-to-tr from-amber-500 to-rose-500 text-white flex items-center justify-center shadow-lg">
            <PlusCircle className="w-7 h-7" />
          </div>
          <span className="text-[10px] font-bold text-slate-700 mt-0.5">Crear</span>
        </button>

        <button
          onClick={() => handleNavigate('rainbow-memorial')}
          className={`flex flex-col items-center gap-0.5 p-1 text-xs font-semibold ${
            activeTab === 'rainbow-memorial' ? 'text-indigo-600' : 'text-slate-500'
          }`}
        >
          <Sparkles className="w-5 h-5" />
          <span className="text-[10px]">Arcoíris</span>
        </button>

        <button
          onClick={() => handleNavigate('community')}
          className={`flex flex-col items-center gap-0.5 p-1 text-xs font-semibold ${
            activeTab === 'community' ? 'text-emerald-600' : 'text-slate-500'
          }`}
        >
          <Users className="w-5 h-5" />
          <span className="text-[10px]">Clubs</span>
        </button>

        <button
          onClick={() => handleNavigate('settings')}
          className={`flex flex-col items-center gap-0.5 p-1 text-xs font-semibold ${
            activeTab === 'settings' ? 'text-slate-900' : 'text-slate-500'
          }`}
        >
          <Settings className="w-5 h-5" />
          <span className="text-[10px]">Ajustes</span>
        </button>
      </nav>

      {/* Modals */}
      {showCreatePostModal && (
        <PostCreator
          currentUser={currentUser}
          onPostCreated={() => {
            reloadPosts();
            setShowCreatePostModal(false);
          }}
          isOpenModal={true}
          onCloseModal={() => setShowCreatePostModal(false)}
        />
      )}

      {showCreatePetModal && (
        <CreatePetModal
          isOpen={showCreatePetModal}
          onClose={() => setShowCreatePetModal(false)}
          onPetCreated={async () => {
            const u = await api.getCurrentUser();
            setCurrentUser(u);
            setActiveTab('pets');
          }}
          currentUser={currentUser}
        />
      )}

      {showChatModal && (
        <ChatModal
          isOpen={showChatModal}
          onClose={() => setShowChatModal(false)}
          currentUser={currentUser}
        />
      )}
    </div>
  );
}
