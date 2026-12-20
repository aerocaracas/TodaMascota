import React, { useState } from 'react';
import {
  Users,
  Search,
  PlusCircle,
  Sparkles,
  ShieldCheck,
  Check,
  MessageCircle,
  Heart,
  Share2,
  X,
  Compass
} from 'lucide-react';
import { Group, UserProfile } from '../types';
import { api } from '../lib/api';

interface CommunityViewProps {
  groups: Group[];
  currentUser: UserProfile | null;
  onGroupUpdated: () => void;
  onNavigate: (tab: string) => void;
}

export const CommunityView: React.FC<CommunityViewProps> = ({
  groups,
  currentUser,
  onGroupUpdated,
  onNavigate
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [showCreateGroupModal, setShowCreateGroupModal] = useState(false);
  const [groupName, setGroupName] = useState('');
  const [groupCategory, setGroupCategory] = useState('Razas & Convivencia');
  const [groupDesc, setGroupDesc] = useState('');
  const [activeGroup, setActiveGroup] = useState<Group | null>(null);

  const categories = [
    { id: 'all', label: 'Todos los Clubs' },
    { id: 'memorial', label: '🌈 Memorial & Apoyo' },
    { id: 'breeds', label: '🐕 Razas de Perros & Gatos' },
    { id: 'health', label: '🩺 Salud & Bienestar' },
    { id: 'rescue', label: '🐾 Mascotas Rescatadas' }
  ];

  const filteredGroups = groups.filter((g) => {
    const matchesSearch =
      g.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      g.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      g.tags.some((t) => t.toLowerCase().includes(searchQuery.toLowerCase()));

    if (selectedCategory === 'all') return matchesSearch;
    if (selectedCategory === 'memorial') return matchesSearch && g.category.includes('Memorial');
    if (selectedCategory === 'breeds') return matchesSearch && (g.category.includes('Razas') || g.category.includes('Felina'));
    if (selectedCategory === 'health') return matchesSearch && g.category.includes('Salud');
    return matchesSearch;
  });

  const handleToggleJoin = async (groupId: string, e: React.MouseEvent) => {
    e.stopPropagation();
    try {
      await api.joinGroup(groupId);
      onGroupUpdated();
    } catch (err) {
      console.error(err);
    }
  };

  const handleCreateGroup = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!groupName.trim()) return;
    try {
      await api.createGroup({
        name: groupName,
        category: groupCategory,
        description: groupDesc || 'Comunidad para compartir experiencias y amor hacia las mascotas.',
        icon: 'Users',
        coverImage: 'https://images.unsplash.com/photo-1548767797-d8c844163c4c?w=800&auto=format&fit=crop&q=80',
        tags: ['Comunidad', 'TodaMascota']
      });
      setShowCreateGroupModal(false);
      setGroupName('');
      setGroupDesc('');
      onGroupUpdated();
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div id="todamascota-community-view" className="space-y-5">
      
      {/* Community Header Banner */}
      <div className="bg-gradient-to-r from-emerald-600 via-teal-600 to-indigo-700 text-white rounded-3xl p-6 sm:p-8 shadow-md relative overflow-hidden">
        <div className="relative z-10 max-w-xl space-y-2">
          <div className="flex items-center gap-2 text-emerald-200 text-xs font-bold uppercase tracking-wider">
            <Users className="w-4 h-4" />
            <span>Comunidades & Clubs TodaMascota</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
            Encuentra amigos que aman a los animales tanto como tú
          </h2>
          <p className="text-xs sm:text-sm text-emerald-100 leading-relaxed">
            Únete a grupos por razas, espacios de duelo y homenaje en el arcoíris, consejos veterinarios y eventos comunitarios.
          </p>
          <div className="pt-2">
            <button
              onClick={() => setShowCreateGroupModal(true)}
              className="px-4 py-2 rounded-full bg-white text-emerald-800 font-bold text-xs sm:text-sm shadow-md hover:bg-emerald-50 transition-colors"
            >
              + Crear Mi Propio Club
            </button>
          </div>
        </div>
      </div>

      {/* Search & Filter Bar */}
      <div className="bg-white rounded-2xl p-4 border border-slate-200/80 shadow-xs flex flex-col sm:flex-row items-center justify-between gap-3">
        {/* Search */}
        <div className="relative w-full sm:w-72">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Buscar por raza, tema o nombre..."
            className="w-full pl-9 pr-3 py-2 bg-slate-50 text-xs sm:text-sm text-slate-800 rounded-xl border border-slate-200 focus:border-emerald-500 outline-none"
          />
        </div>

        {/* Filter Pills */}
        <div className="flex items-center gap-1.5 overflow-x-auto w-full sm:w-auto scrollbar-none pb-1 sm:pb-0">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setSelectedCategory(cat.id)}
              className={`px-3 py-1.5 rounded-xl text-xs font-semibold whitespace-nowrap transition-all ${
                selectedCategory === cat.id
                  ? 'bg-emerald-600 text-white shadow-2xs'
                  : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>
      </div>

      {/* Groups Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {filteredGroups.map((group) => (
          <div
            key={group.id}
            id={`group-card-${group.id}`}
            onClick={() => setActiveGroup(group)}
            className="bg-white rounded-2xl overflow-hidden border border-slate-200/80 shadow-xs hover:shadow-md transition-all cursor-pointer flex flex-col justify-between"
          >
            <div>
              {/* Cover */}
              <div className="h-32 relative bg-slate-800">
                <img
                  src={group.coverImage}
                  alt={group.name}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />
                <span className="absolute top-3 left-3 px-2.5 py-0.5 rounded-full bg-black/60 backdrop-blur-md text-white text-[10px] font-bold border border-white/20">
                  {group.category}
                </span>
              </div>

              {/* Body */}
              <div className="p-4 space-y-2">
                <div className="flex items-start justify-between gap-2">
                  <h3 className="font-bold text-slate-900 text-sm sm:text-base leading-snug">
                    {group.name}
                  </h3>
                </div>

                <p className="text-xs text-slate-600 line-clamp-2 leading-relaxed">
                  {group.description}
                </p>

                {/* Tags */}
                <div className="flex flex-wrap gap-1.5 pt-1">
                  {group.tags.map((tag, i) => (
                    <span
                      key={i}
                      className="text-[10px] font-semibold text-slate-500 bg-slate-100 px-2 py-0.5 rounded-md"
                    >
                      #{tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Footer */}
            <div className="px-4 py-3 border-t border-slate-100 flex items-center justify-between bg-slate-50/50">
              <div className="flex items-center gap-1.5 text-xs text-slate-500 font-medium">
                <Users className="w-3.5 h-3.5 text-slate-400" />
                <span>{group.membersCount.toLocaleString()} miembros</span>
              </div>

              <button
                onClick={(e) => handleToggleJoin(group.id, e)}
                className={`px-3.5 py-1.5 rounded-full text-xs font-bold transition-all ${
                  group.isJoined
                    ? 'bg-slate-200 text-slate-700 hover:bg-slate-300'
                    : 'bg-emerald-600 text-white hover:bg-emerald-700 shadow-xs'
                }`}
              >
                {group.isJoined ? '✓ Miembro' : '+ Unirme'}
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Group Detail Modal */}
      {activeGroup && (
        <div className="fixed inset-0 z-50 bg-black/60 flex items-center justify-center p-4 backdrop-blur-xs">
          <div className="bg-white rounded-3xl max-w-lg w-full overflow-hidden shadow-2xl border border-slate-200 animate-in fade-in zoom-in-95">
            <div className="h-40 relative">
              <img src={activeGroup.coverImage} alt={activeGroup.name} className="w-full h-full object-cover" />
              <button
                onClick={() => setActiveGroup(null)}
                className="absolute top-3 right-3 p-1.5 rounded-full bg-black/60 text-white hover:bg-black"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="p-5 sm:p-6 space-y-4">
              <div>
                <span className="text-[11px] font-bold text-emerald-700 bg-emerald-50 px-2.5 py-1 rounded-full">
                  {activeGroup.category}
                </span>
                <h3 className="text-xl font-extrabold text-slate-900 mt-2">{activeGroup.name}</h3>
                <p className="text-xs text-slate-500 mt-1">{activeGroup.membersCount.toLocaleString()} miembros activos</p>
              </div>

              <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">{activeGroup.description}</p>

              {/* Rules */}
              <div className="p-3.5 rounded-2xl bg-slate-50 border border-slate-200 space-y-2">
                <h4 className="text-xs font-bold text-slate-800 uppercase">Reglas de Convivencia</h4>
                <ul className="text-xs text-slate-600 space-y-1 list-disc list-inside">
                  {activeGroup.rules.map((rule, idx) => (
                    <li key={idx}>{rule}</li>
                  ))}
                </ul>
              </div>

              <div className="flex items-center justify-between pt-2">
                <button
                  onClick={() => setActiveGroup(null)}
                  className="px-4 py-2 text-xs font-bold text-slate-600 hover:bg-slate-100 rounded-xl"
                >
                  Cerrar
                </button>
                <button
                  onClick={(e) => {
                    handleToggleJoin(activeGroup.id, e);
                    setActiveGroup(null);
                  }}
                  className={`px-5 py-2 rounded-xl text-xs font-bold shadow-md ${
                    activeGroup.isJoined
                      ? 'bg-slate-200 text-slate-800'
                      : 'bg-emerald-600 text-white hover:bg-emerald-700'
                  }`}
                >
                  {activeGroup.isJoined ? 'Abandonar Club' : 'Unirme a este Club'}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Create Group Modal */}
      {showCreateGroupModal && (
        <div className="fixed inset-0 z-50 bg-black/60 flex items-center justify-center p-4 backdrop-blur-xs">
          <div className="bg-white rounded-2xl max-w-md w-full p-5 shadow-2xl border border-slate-200 animate-in fade-in zoom-in-95">
            <div className="flex items-center justify-between pb-3 border-b border-slate-100">
              <h3 className="font-bold text-slate-900 text-base">Crear Nueva Comunidad</h3>
              <button
                onClick={() => setShowCreateGroupModal(false)}
                className="p-1 text-slate-400 hover:text-slate-600 rounded-full"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <form onSubmit={handleCreateGroup} className="mt-4 space-y-3">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Nombre de la comunidad:</label>
                <input
                  type="text"
                  value={groupName}
                  onChange={(e) => setGroupName(e.target.value)}
                  placeholder="Ej: Club Beagle & Amigos de Paseos"
                  className="w-full text-xs p-2.5 bg-slate-50 border border-slate-200 rounded-xl outline-none focus:border-emerald-500"
                  required
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Categoría:</label>
                <select
                  value={groupCategory}
                  onChange={(e) => setGroupCategory(e.target.value)}
                  className="w-full text-xs p-2.5 bg-slate-50 border border-slate-200 rounded-xl outline-none"
                >
                  <option value="Razas & Convivencia">Razas & Convivencia</option>
                  <option value="Memorial & Apoyo">Memorial & Apoyo en el Duelo</option>
                  <option value="Salud & Bienestar">Salud & Consejos Veterinarios</option>
                  <option value="Mascotas Rescatadas">Mascotas Rescatadas & Adopciones</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Descripción del grupo:</label>
                <textarea
                  value={groupDesc}
                  onChange={(e) => setGroupDesc(e.target.value)}
                  placeholder="Explica de qué trata tu comunidad y a quiénes está dirigida..."
                  rows={3}
                  className="w-full text-xs p-2.5 bg-slate-50 border border-slate-200 rounded-xl outline-none focus:border-emerald-500 resize-none"
                />
              </div>

              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setShowCreateGroupModal(false)}
                  className="px-4 py-2 text-xs font-bold text-slate-600 hover:bg-slate-100 rounded-xl"
                >
                  Cancelar
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold shadow-md"
                >
                  Crear Comunidad
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  );
};
