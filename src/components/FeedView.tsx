import React, { useState } from 'react';
import {
  Sparkles,
  Flame,
  Heart,
  Calendar,
  Users,
  Compass,
  Filter,
  CheckCircle,
  Plus
} from 'lucide-react';
import confetti from 'canvas-confetti';
import { Post, Story, UserProfile, ReactionType, Group } from '../types';
import { StoriesCarousel } from './StoriesCarousel';
import { PostCreator } from './PostCreator';
import { PostCard } from './PostCard';

interface FeedViewProps {
  posts: Post[];
  stories: Story[];
  groups: Group[];
  currentUser: UserProfile | null;
  activeFilter: string;
  onFilterChange: (filter: string) => void;
  onReact: (postId: string, reaction: ReactionType) => void;
  onCandle: (postId: string) => void;
  onAddComment: (postId: string, text: string) => void;
  onPostCreated: () => void;
  onStoryAdded: () => void;
  onNavigate: (tab: string, petId?: string) => void;
  onOpenCreatePet: () => void;
}

export const FeedView: React.FC<FeedViewProps> = ({
  posts,
  stories,
  groups,
  currentUser,
  activeFilter,
  onFilterChange,
  onReact,
  onCandle,
  onAddComment,
  onPostCreated,
  onStoryAdded,
  onNavigate,
  onOpenCreatePet
}) => {
  const [dailyCandleLit, setDailyCandleLit] = useState(false);
  const [communityCandlesCount, setCommunityCandlesCount] = useState(12480);

  const isSenior = currentUser?.settings?.seniorMode;

  const handleLightDailyCandle = () => {
    if (!dailyCandleLit) {
      setDailyCandleLit(true);
      setCommunityCandlesCount((c) => c + 1);
      confetti({
        particleCount: 40,
        spread: 70,
        origin: { y: 0.7 },
        colors: ['#f59e0b', '#fbbf24', '#f43f5e', '#6366f1']
      });
    }
  };

  const filterTabs = [
    { id: 'all', label: 'Todos los Recuerdos', icon: '🌟' },
    { id: 'memorial', label: 'En el Arcoíris (Memoriales)', icon: '🌈' },
    { id: 'adventures', label: 'Aventuras & Paseos', icon: '🏔️' },
    { id: 'health', label: 'Salud & Consejos', icon: '🩺' },
    { id: 'my_pets', label: 'Solo Mis Mascotas', icon: '🐾' }
  ];

  return (
    <div id="todamascota-feed-view" className="space-y-5">
      
      {/* Stories Carousel */}
      <div className="bg-white rounded-2xl p-3 sm:p-4 border border-slate-200/80 shadow-xs">
        <div className="flex items-center justify-between mb-2.5 px-1">
          <div className="flex items-center gap-2">
            <span className="text-base">✨</span>
            <h3 className={`font-bold text-slate-900 ${isSenior ? 'text-lg' : 'text-sm'}`}>
              Momentos del Día & Recuerdos
            </h3>
          </div>
          <span className="text-xs text-slate-400 font-medium">Historias 24h</span>
        </div>
        <StoriesCarousel
          stories={stories}
          currentUser={currentUser}
          onStoryAdded={onStoryAdded}
        />
      </div>

      {/* Main Composer Box */}
      <PostCreator
        currentUser={currentUser}
        onPostCreated={onPostCreated}
      />

      {/* Filter Tabs Bar */}
      <div className="bg-white rounded-2xl p-2 sm:p-2.5 border border-slate-200/80 shadow-xs flex items-center gap-1.5 overflow-x-auto scrollbar-none">
        {filterTabs.map((tab) => {
          const isActive = activeFilter === tab.id;
          return (
            <button
              key={tab.id}
              id={`filter-tab-${tab.id}`}
              onClick={() => onFilterChange(tab.id)}
              className={`flex items-center gap-1.5 px-3 sm:px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold whitespace-nowrap transition-all ${
                isActive
                  ? 'bg-amber-500 text-white shadow-xs'
                  : 'text-slate-600 hover:bg-slate-100'
              }`}
            >
              <span>{tab.icon}</span>
              <span>{tab.label}</span>
            </button>
          );
        })}
      </div>

      {/* Grid: Posts Stream + Right Widgets on Large Screens */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        
        {/* Posts Stream Column */}
        <div className="lg:col-span-8 space-y-4">
          {posts.length === 0 ? (
            <div className="bg-white rounded-2xl p-8 text-center border border-slate-200/80 shadow-xs space-y-3">
              <span className="text-4xl block">🐾</span>
              <h4 className="font-bold text-slate-800 text-base">No hay publicaciones con este filtro</h4>
              <p className="text-xs text-slate-500 max-w-sm mx-auto">
                Sé el primero en compartir un recuerdo, aventura o encender una velita para tus mascotas.
              </p>
            </div>
          ) : (
            posts.map((post) => (
              <PostCard
                key={post.id}
                post={post}
                currentUserId={currentUser?.id || ''}
                isSeniorMode={isSenior}
                onReact={onReact}
                onCandle={onCandle}
                onAddComment={onAddComment}
                onPetClick={(petId) => onNavigate('pets', petId)}
              />
            ))
          )}
        </div>

        {/* Right Sidebar Column */}
        <div className="lg:col-span-4 space-y-4">
          
          {/* Daily Community Candle Widget */}
          <div className="bg-gradient-to-br from-indigo-950 via-slate-900 to-amber-950 text-white rounded-2xl p-5 shadow-md border border-indigo-800/40 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-amber-500/10 rounded-full blur-2xl pointer-events-none" />
            
            <div className="flex items-center gap-2 mb-2 text-amber-300">
              <Flame className="w-5 h-5 fill-amber-400 animate-pulse" />
              <h4 className="font-bold text-sm tracking-wide">Vela Comunitaria Diaria</h4>
            </div>

            <p className="text-xs text-slate-300 leading-relaxed mb-4">
              Enciende una vela en honor a todas las mascotas que cruzaron el Puente del Arcoíris y descansan en paz 🌈.
            </p>

            <div className="bg-white/10 rounded-xl p-3 backdrop-blur-xs flex items-center justify-between mb-4 border border-white/10">
              <div>
                <span className="text-[10px] text-amber-200 uppercase font-bold block">
                  Velas encendidas hoy
                </span>
                <span className="text-xl font-extrabold text-white">
                  {communityCandlesCount.toLocaleString()} 🕯️
                </span>
              </div>
              <Sparkles className="w-6 h-6 text-amber-300" />
            </div>

            <button
              id="btn-light-community-candle"
              onClick={handleLightDailyCandle}
              disabled={dailyCandleLit}
              className={`w-full py-2.5 px-4 rounded-xl text-xs sm:text-sm font-bold flex items-center justify-center gap-2 transition-all ${
                dailyCandleLit
                  ? 'bg-amber-500/30 text-amber-200 border border-amber-400/50 cursor-default'
                  : 'bg-gradient-to-r from-amber-500 to-rose-500 hover:from-amber-600 hover:to-rose-600 text-white shadow-lg cursor-pointer'
              }`}
            >
              <Flame className="w-4 h-4 fill-amber-300" />
              <span>{dailyCandleLit ? '¡Tu vela está brillando hoy!' : 'Encender Mi Vela'}</span>
            </button>
          </div>

          {/* Flashbacks / Time Capsule Quick Box */}
          <div className="bg-white rounded-2xl p-4 border border-slate-200/80 shadow-xs">
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center gap-2 text-rose-600 font-bold text-xs uppercase tracking-wider">
                <Calendar className="w-4 h-4" />
                <span>Un Día Como Hoy</span>
              </div>
              <span className="text-[10px] text-slate-400">Hace 1 año</span>
            </div>

            <div
              onClick={() => onNavigate('memory-book')}
              className="p-3 rounded-xl bg-gradient-to-br from-rose-50 to-amber-50 border border-rose-100 cursor-pointer hover:border-rose-200 transition-colors"
            >
              <div className="flex items-center gap-2.5 mb-2">
                <img
                  src="https://images.unsplash.com/photo-1552053831-71594a27632d?w=120&auto=format&fit=crop&q=80"
                  alt="Max"
                  className="w-10 h-10 rounded-lg object-cover ring-1 ring-amber-300"
                />
                <div>
                  <p className="text-xs font-bold text-slate-900">Max en la playa</p>
                  <p className="text-[10px] text-slate-500">12 de Octubre, 2022</p>
                </div>
              </div>
              <p className="text-xs text-slate-700 italic line-clamp-2">
                "Primer chapuzón de Max nadando como un campeón tras su pelota amarilla."
              </p>
            </div>
          </div>

          {/* Suggested Groups Widget */}
          <div className="bg-white rounded-2xl p-4 border border-slate-200/80 shadow-xs">
            <div className="flex items-center justify-between mb-3">
              <h4 className="text-xs font-bold text-slate-700 uppercase tracking-wider">
                Comunidades Recomendadas
              </h4>
              <button
                onClick={() => onNavigate('community')}
                className="text-xs text-amber-600 hover:text-amber-700 font-semibold"
              >
                Ver todos
              </button>
            </div>

            <div className="space-y-2.5">
              {groups.slice(0, 3).map((group) => (
                <div
                  key={group.id}
                  className="flex items-center gap-2.5 p-2 rounded-xl hover:bg-slate-50 transition-colors"
                >
                  <img
                    src={group.coverImage}
                    alt={group.name}
                    className="w-10 h-10 rounded-xl object-cover"
                  />
                  <div className="flex-1 min-w-0">
                    <p className="text-xs font-bold text-slate-900 truncate">
                      {group.name}
                    </p>
                    <p className="text-[10px] text-slate-400">
                      {group.membersCount.toLocaleString()} miembros
                    </p>
                  </div>
                  <button
                    onClick={() => onNavigate('community')}
                    className="text-xs px-2.5 py-1 rounded-lg bg-slate-100 text-slate-700 font-semibold hover:bg-amber-100 hover:text-amber-800 transition-colors shrink-0"
                  >
                    Entrar
                  </button>
                </div>
              ))}
            </div>
          </div>

        </div>

      </div>

    </div>
  );
};
