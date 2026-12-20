import React from 'react';
import {
  Home,
  Heart,
  Sparkles,
  Users,
  BookOpen,
  MessageCircle,
  Settings,
  Flame,
  PlusCircle,
  ShieldCheck,
  Server,
  Globe
} from 'lucide-react';
import { UserProfile, Pet } from '../types';

interface SidebarProps {
  activeTab: string;
  onNavigate: (tab: string, petId?: string) => void;
  currentUser: UserProfile | null;
  onOpenCreatePet: () => void;
}

export const Sidebar: React.FC<SidebarProps> = ({
  activeTab,
  onNavigate,
  currentUser,
  onOpenCreatePet
}) => {
  const isSenior = currentUser?.settings?.seniorMode;

  const navItems = [
    {
      id: 'dashboard',
      label: 'Muro Principal',
      subtitle: 'Feed & Momentos',
      icon: Home,
      color: 'text-amber-500'
    },
    {
      id: 'pets',
      label: 'Mis Mascotas',
      subtitle: `${currentUser?.pets.length || 0} Registradas`,
      icon: Heart,
      color: 'text-rose-500'
    },
    {
      id: 'pet-passport',
      label: 'Pet Passport',
      subtitle: 'Fotos del Mundo & IA',
      icon: Globe,
      color: 'text-sky-500',
      badge: 'Nuevo'
    },
    {
      id: 'rainbow-memorial',
      label: 'Puente del Arcoíris',
      subtitle: 'Memorial & Velas',
      icon: Sparkles,
      color: 'text-indigo-500',
      badge: 'Memorial'
    },
    {
      id: 'community',
      label: 'Comunidad & Grupos',
      subtitle: 'Clubs y Consejos',
      icon: Users,
      color: 'text-emerald-500'
    },
    {
      id: 'memory-book',
      label: 'Libro de Recuerdos',
      subtitle: 'Cápsula & Álbum PDF',
      icon: BookOpen,
      color: 'text-purple-500'
    },
    {
      id: 'messages',
      label: 'Mensajes',
      subtitle: 'Tutores & Amigos',
      icon: MessageCircle,
      color: 'text-blue-500'
    },
    {
      id: 'architecture',
      label: 'Arquitectura Técnica',
      subtitle: 'Diseño Senior 15+ Años',
      icon: Server,
      color: 'text-cyan-600',
      badge: 'Senior'
    },
    {
      id: 'settings',
      label: 'Ajustes & Accesibilidad',
      subtitle: 'Perfil y Modos',
      icon: Settings,
      color: 'text-slate-600'
    }
  ];

  return (
    <aside id="todamascota-sidebar" className="w-full lg:w-64 xl:w-72 shrink-0">
      <div className="sticky top-20 space-y-4">
        
        {/* User Card Summary */}
        <div className="bg-white rounded-2xl p-4 border border-slate-200/80 shadow-xs">
          <div className="flex items-center gap-3">
            <img
              src={currentUser?.avatar}
              alt={currentUser?.name}
              className="w-12 h-12 rounded-full object-cover ring-2 ring-amber-400"
            />
            <div className="flex-1 min-w-0">
              <h3 className={`font-bold text-slate-900 truncate ${isSenior ? 'text-base' : 'text-sm'}`}>
                {currentUser?.name}
              </h3>
              <p className="text-xs text-slate-500 truncate">{currentUser?.handle}</p>
            </div>
          </div>

          <div className="grid grid-cols-3 gap-2 mt-4 pt-3 border-t border-slate-100 text-center">
            <div className="p-1.5 rounded-xl bg-slate-50">
              <span className="block font-extrabold text-slate-800 text-xs sm:text-sm">
                {currentUser?.stats.petsCount || 0}
              </span>
              <span className="text-[10px] text-slate-500 font-medium">Mascotas</span>
            </div>
            <div className="p-1.5 rounded-xl bg-slate-50">
              <span className="block font-extrabold text-amber-600 text-xs sm:text-sm">
                {currentUser?.stats.candlesLit || 0}
              </span>
              <span className="text-[10px] text-slate-500 font-medium">Velas</span>
            </div>
            <div className="p-1.5 rounded-xl bg-slate-50">
              <span className="block font-extrabold text-rose-600 text-xs sm:text-sm">
                {currentUser?.stats.memoriesShared || 0}
              </span>
              <span className="text-[10px] text-slate-500 font-medium">Recuerdos</span>
            </div>
          </div>
        </div>

        {/* Navigation List */}
        <nav className="bg-white rounded-2xl p-2 border border-slate-200/80 shadow-xs space-y-1">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                id={`sidebar-nav-${item.id}`}
                onClick={() => onNavigate(item.id)}
                className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl font-medium transition-all text-left group ${
                  isActive
                    ? 'bg-gradient-to-r from-amber-50 to-rose-50 text-slate-900 font-bold border border-amber-200/80 shadow-xs'
                    : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'
                }`}
              >
                <div className="flex items-center gap-3 min-w-0">
                  <div
                    className={`w-9 h-9 rounded-xl flex items-center justify-center transition-colors ${
                      isActive ? 'bg-white shadow-xs' : 'bg-slate-100 group-hover:bg-slate-200/70'
                    }`}
                  >
                    <Icon className={`w-5 h-5 ${item.color}`} />
                  </div>
                  <div className="min-w-0">
                    <p className={`truncate ${isSenior ? 'text-base font-bold' : 'text-sm'}`}>
                      {item.label}
                    </p>
                    <p className="text-[11px] text-slate-400 font-normal truncate">
                      {item.subtitle}
                    </p>
                  </div>
                </div>

                {item.badge && (
                  <span
                    className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                      item.badge === 'Memorial'
                        ? 'bg-indigo-100 text-indigo-700'
                        : 'bg-cyan-100 text-cyan-800'
                    }`}
                  >
                    {item.badge}
                  </span>
                )}
              </button>
            );
          })}
        </nav>

        {/* Quick Pet Switcher / Roster */}
        <div className="bg-white rounded-2xl p-3.5 border border-slate-200/80 shadow-xs">
          <div className="flex items-center justify-between mb-2.5 px-1">
            <h4 className="text-xs font-bold text-slate-700 uppercase tracking-wider">
              Tus Compañeros
            </h4>
            <button
              id="sidebar-add-pet-btn"
              onClick={onOpenCreatePet}
              className="text-xs text-amber-600 hover:text-amber-700 font-bold flex items-center gap-1"
            >
              <PlusCircle className="w-3.5 h-3.5" />
              <span>Añadir</span>
            </button>
          </div>

          <div className="space-y-1.5">
            {currentUser?.pets.map((pet) => (
              <button
                key={pet.id}
                onClick={() => onNavigate('pets', pet.id)}
                className="w-full flex items-center gap-2.5 p-2 rounded-xl hover:bg-slate-50 transition-colors text-left group"
              >
                <div className="relative">
                  <img
                    src={pet.avatar}
                    alt={pet.name}
                    className="w-9 h-9 rounded-full object-cover ring-1 ring-slate-200"
                  />
                  {pet.isMemorial && (
                    <span
                      title="En el Puente del Arcoíris"
                      className="absolute -bottom-1 -right-1 text-xs"
                    >
                      🌈
                    </span>
                  )}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-xs font-bold text-slate-800 truncate group-hover:text-amber-600">
                    {pet.name}
                  </p>
                  <p className="text-[10px] text-slate-400 truncate">
                    {pet.breed} {pet.isMemorial ? '• Memorial' : ''}
                  </p>
                </div>
                {pet.isMemorial && (
                  <div className="flex items-center gap-1 text-[11px] text-amber-600 font-semibold">
                    <Flame className="w-3 h-3 fill-amber-500 text-amber-500 animate-pulse" />
                    <span>{pet.stats.candlesCount}</span>
                  </div>
                )}
              </button>
            ))}
          </div>
        </div>

        {/* Thought of the Day */}
        <div className="rounded-2xl p-4 bg-gradient-to-br from-amber-100/70 via-rose-50 to-indigo-100/60 border border-amber-200/60 shadow-xs">
          <div className="flex items-center gap-2 mb-1.5 text-amber-800 font-bold text-xs">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Pensamiento TodaMascota</span>
          </div>
          <p className="text-xs text-slate-700 italic leading-relaxed">
            "Las huellas que dejan en nuestro corazón nunca se borran, son eternas como las estrellas."
          </p>
        </div>

      </div>
    </aside>
  );
};
