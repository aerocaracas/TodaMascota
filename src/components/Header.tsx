import React, { useState } from 'react';
import {
  Heart,
  Search,
  PlusCircle,
  Bell,
  MessageCircle,
  Eye,
  Settings,
  Sparkles,
  Flame,
  Check,
  ChevronDown
} from 'lucide-react';
import { UserProfile, NotificationItem, Pet } from '../types';

interface HeaderProps {
  currentUser: UserProfile | null;
  notifications: NotificationItem[];
  unreadNotifsCount: number;
  unreadMessagesCount: number;
  onOpenCreatePost: () => void;
  onOpenCreatePet: () => void;
  onOpenMessages: () => void;
  onNavigate: (tab: string, petId?: string) => void;
  onToggleSeniorMode: () => void;
  onMarkNotificationsRead: () => void;
  activeTab: string;
}

export const Header: React.FC<HeaderProps> = ({
  currentUser,
  notifications,
  unreadNotifsCount,
  unreadMessagesCount,
  onOpenCreatePost,
  onOpenCreatePet,
  onOpenMessages,
  onNavigate,
  onToggleSeniorMode,
  onMarkNotificationsRead,
  activeTab
}) => {
  const [showNotifMenu, setShowNotifMenu] = useState(false);
  const [showUserMenu, setShowUserMenu] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  const isSenior = currentUser?.settings?.seniorMode;

  return (
    <header id="todamascota-header" className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-slate-200/80 shadow-xs">
      <div className="max-w-7xl mx-auto px-3 sm:px-6 h-16 sm:h-18 flex items-center justify-between gap-2 sm:gap-4">
        
        {/* Brand Logo */}
        <div className="flex items-center gap-3">
          <button
            id="brand-logo-btn"
            onClick={() => onNavigate('dashboard')}
            className="flex items-center gap-2.5 text-left group focus:outline-none"
          >
            <div className="relative flex items-center justify-center w-10 h-10 sm:w-11 sm:h-11 rounded-2xl bg-gradient-to-tr from-amber-500 via-rose-500 to-indigo-600 text-white shadow-md shadow-amber-500/20 group-hover:scale-105 transition-transform">
              <span className="text-xl">🐾</span>
              {/* Subtle halo ring */}
              <div className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-amber-400 border-2 border-white flex items-center justify-center shadow-xs">
                <Sparkles className="w-2.5 h-2.5 text-amber-900" />
              </div>
            </div>
            <div>
              <div className="flex items-center gap-1.5">
                <span className={`font-extrabold tracking-tight bg-gradient-to-r from-amber-600 via-rose-600 to-indigo-700 bg-clip-text text-transparent font-['Outfit'] ${isSenior ? 'text-2xl sm:text-3xl' : 'text-xl sm:text-2xl'}`}>
                  TodaMascota
                </span>
                <span className="hidden sm:inline-block px-2 py-0.5 rounded-full text-[10px] font-semibold bg-amber-100 text-amber-800 border border-amber-200/60">
                  Social & Memorial
                </span>
              </div>
              <p className="hidden md:block text-[11px] text-slate-500 font-medium leading-none">
                Recuerdos eternos de nuestras mascotas
              </p>
            </div>
          </button>
        </div>

        {/* Global Search Bar */}
        <div className="hidden lg:flex flex-1 max-w-md mx-4">
          <div className="relative w-full">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
            <input
              id="global-search-input"
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Buscar mascotas, recuerdos, memoriales o amigos..."
              className="w-full pl-10 pr-4 py-2 bg-slate-100/90 hover:bg-slate-100 focus:bg-white text-sm text-slate-800 rounded-full border border-transparent focus:border-amber-400 focus:ring-2 focus:ring-amber-200 transition-all outline-none"
            />
          </div>
        </div>

        {/* Action Controls & User Controls */}
        <div className="flex items-center gap-1.5 sm:gap-3">
          
          {/* Senior / Easy Reading Mode Switch */}
          <button
            id="senior-mode-toggle-btn"
            onClick={onToggleSeniorMode}
            title={isSenior ? 'Desactivar Modo Lectura Fácil' : 'Activar Modo Lectura Fácil (Letra Grande y Alto Contraste)'}
            className={`flex items-center gap-1.5 px-2.5 sm:px-3 py-1.5 rounded-full text-xs font-semibold border transition-all ${
              isSenior
                ? 'bg-amber-600 text-white border-amber-700 shadow-sm'
                : 'bg-amber-50/80 hover:bg-amber-100 text-amber-900 border-amber-200/80'
            }`}
          >
            <Eye className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">
              {isSenior ? 'Modo Fácil: Activo' : 'Lectura Fácil'}
            </span>
          </button>

          {/* Quick Create Button */}
          <button
            id="header-create-post-btn"
            onClick={onOpenCreatePost}
            className="flex items-center gap-1.5 px-3 sm:px-4 py-2 rounded-full bg-gradient-to-r from-amber-500 to-rose-500 hover:from-amber-600 hover:to-rose-600 text-white font-semibold text-xs sm:text-sm shadow-md shadow-rose-500/20 hover:shadow-lg transition-all"
          >
            <PlusCircle className="w-4 h-4" />
            <span className="hidden sm:inline">Crear Recuerdo</span>
          </button>

          {/* Messages Button */}
          <button
            id="header-messages-btn"
            onClick={onOpenMessages}
            className="relative p-2 sm:p-2.5 rounded-full text-slate-600 hover:text-slate-900 hover:bg-slate-100 transition-colors"
            title="Mensajes directos"
          >
            <MessageCircle className="w-5 h-5" />
            {unreadMessagesCount > 0 && (
              <span className="absolute top-1 right-1 w-4 h-4 rounded-full bg-rose-500 text-white text-[10px] font-bold flex items-center justify-center animate-pulse">
                {unreadMessagesCount}
              </span>
            )}
          </button>

          {/* Notifications Dropdown */}
          <div className="relative">
            <button
              id="header-notifications-btn"
              onClick={() => {
                setShowNotifMenu(!showNotifMenu);
                if (!showNotifMenu && unreadNotifsCount > 0) {
                  onMarkNotificationsRead();
                }
              }}
              className="relative p-2 sm:p-2.5 rounded-full text-slate-600 hover:text-slate-900 hover:bg-slate-100 transition-colors"
              title="Notificaciones y Velas"
            >
              <Bell className="w-5 h-5" />
              {unreadNotifsCount > 0 && (
                <span className="absolute top-1 right-1 w-4 h-4 rounded-full bg-amber-500 text-white text-[10px] font-bold flex items-center justify-center">
                  {unreadNotifsCount}
                </span>
              )}
            </button>

            {/* Notifications Menu */}
            {showNotifMenu && (
              <div className="absolute right-0 mt-2 w-80 sm:w-96 bg-white rounded-2xl shadow-2xl border border-slate-200 py-3 z-50 animate-in fade-in zoom-in-95 duration-150">
                <div className="px-4 pb-2.5 border-b border-slate-100 flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className="font-bold text-slate-900 text-sm">Notificaciones</span>
                    <span className="px-2 py-0.5 rounded-full bg-amber-100 text-amber-800 text-[11px] font-semibold">
                      {notifications.length}
                    </span>
                  </div>
                  <button
                    onClick={() => {
                      onMarkNotificationsRead();
                      setShowNotifMenu(false);
                    }}
                    className="text-xs text-amber-600 hover:text-amber-700 font-medium"
                  >
                    Marcar todo leído
                  </button>
                </div>

                <div className="max-h-80 overflow-y-auto divide-y divide-slate-50">
                  {notifications.map((notif) => (
                    <div
                      key={notif.id}
                      className={`px-4 py-3 hover:bg-slate-50 transition-colors flex items-start gap-3 cursor-pointer ${
                        !notif.isRead ? 'bg-amber-50/40' : ''
                      }`}
                      onClick={() => setShowNotifMenu(false)}
                    >
                      <img
                        src={notif.actorAvatar}
                        alt={notif.actorName}
                        className="w-10 h-10 rounded-full object-cover shrink-0 border border-slate-200"
                      />
                      <div className="flex-1 min-w-0">
                        <p className="text-xs sm:text-sm text-slate-800 leading-snug">
                          <span className="font-semibold text-slate-900">{notif.actorName}</span>{' '}
                          {notif.text}
                        </p>
                        <span className="text-[11px] text-slate-400 mt-1 block">
                          {notif.timestamp}
                        </span>
                      </div>
                      {!notif.isRead && (
                        <div className="w-2 h-2 rounded-full bg-amber-500 shrink-0 mt-1.5" />
                      )}
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* User Profile Avatar & Menu */}
          <div className="relative">
            <button
              id="header-user-menu-btn"
              onClick={() => setShowUserMenu(!showUserMenu)}
              className="flex items-center gap-2 pl-1 pr-1.5 py-1 rounded-full hover:bg-slate-100 transition-colors focus:outline-none"
            >
              <img
                src={currentUser?.avatar}
                alt={currentUser?.name}
                className="w-8 h-8 sm:w-9 sm:h-9 rounded-full object-cover ring-2 ring-amber-400"
              />
              <ChevronDown className="w-3.5 h-3.5 text-slate-500 hidden sm:block" />
            </button>

            {showUserMenu && (
              <div className="absolute right-0 mt-2 w-64 bg-white rounded-2xl shadow-2xl border border-slate-200 py-2 z-50 animate-in fade-in zoom-in-95 duration-150">
                <div className="px-4 py-3 border-b border-slate-100">
                  <p className="font-bold text-slate-900 text-sm">{currentUser?.name}</p>
                  <p className="text-xs text-slate-500">{currentUser?.handle}</p>
                  <div className="mt-2 flex items-center gap-2 text-xs text-amber-700 bg-amber-50 px-2.5 py-1 rounded-lg">
                    <span>🐾 {currentUser?.pets.length} Mascotas registradas</span>
                  </div>
                </div>

                <div className="py-1 text-sm text-slate-700">
                  <button
                    onClick={() => {
                      onNavigate('pets');
                      setShowUserMenu(false);
                    }}
                    className="w-full text-left px-4 py-2 hover:bg-slate-50 flex items-center gap-2.5"
                  >
                    <span>🐾</span>
                    <span>Mis Mascotas y Memoriales</span>
                  </button>
                  <button
                    onClick={() => {
                      onNavigate('memory-book');
                      setShowUserMenu(false);
                    }}
                    className="w-full text-left px-4 py-2 hover:bg-slate-50 flex items-center gap-2.5"
                  >
                    <span>📖</span>
                    <span>Libro de Recuerdos Digital</span>
                  </button>
                  <button
                    onClick={() => {
                      onNavigate('architecture');
                      setShowUserMenu(false);
                    }}
                    className="w-full text-left px-4 py-2 hover:bg-slate-50 flex items-center gap-2.5"
                  >
                    <span>🏛️</span>
                    <span>Arquitectura Técnica Senior</span>
                  </button>
                  <button
                    onClick={() => {
                      onNavigate('settings');
                      setShowUserMenu(false);
                    }}
                    className="w-full text-left px-4 py-2 hover:bg-slate-50 flex items-center gap-2.5"
                  >
                    <Settings className="w-4 h-4 text-slate-500" />
                    <span>Cuenta y Ajustes</span>
                  </button>
                </div>
              </div>
            )}
          </div>

        </div>
      </div>
    </header>
  );
};
