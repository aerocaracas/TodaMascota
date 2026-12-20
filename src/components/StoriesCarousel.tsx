import React, { useState } from 'react';
import { Plus, Sparkles, X, ChevronLeft, ChevronRight, Heart } from 'lucide-react';
import { Story, UserProfile } from '../types';
import { api } from '../lib/api';

interface StoriesCarouselProps {
  stories: Story[];
  currentUser: UserProfile | null;
  onStoryAdded: () => void;
}

export const StoriesCarousel: React.FC<StoriesCarouselProps> = ({
  stories,
  currentUser,
  onStoryAdded
}) => {
  const [activeStory, setActiveStory] = useState<Story | null>(null);
  const [showAddModal, setShowAddModal] = useState(false);
  const [storyCaption, setStoryCaption] = useState('');
  const [storyMediaUrl, setStoryMediaUrl] = useState('');
  const [selectedPetId, setSelectedPetId] = useState(currentUser?.pets[0]?.id || '');

  const sampleMediaOptions = [
    'https://images.unsplash.com/photo-1543852786-1cf6624b9987?w=600&auto=format&fit=crop&q=80',
    'https://images.unsplash.com/photo-1534361960057-19889db9621e?w=600&auto=format&fit=crop&q=80',
    'https://images.unsplash.com/photo-1537151625747-768eb6cf92b2?w=600&auto=format&fit=crop&q=80',
    'https://images.unsplash.com/photo-1548767797-d8c844163c4c?w=600&auto=format&fit=crop&q=80'
  ];

  const handleCreateStory = async (e: React.FormEvent) => {
    e.preventDefault();
    const media = storyMediaUrl || sampleMediaOptions[0];
    try {
      await api.createStory({
        petId: selectedPetId,
        mediaUrl: media,
        caption: storyCaption || '¡Momentos felices de hoy! 🐾'
      });
      setShowAddModal(false);
      setStoryCaption('');
      setStoryMediaUrl('');
      onStoryAdded();
    } catch (err) {
      console.error('Error creating story:', err);
    }
  };

  return (
    <div id="todamascota-stories-carousel" className="relative">
      <div className="flex items-center gap-2.5 overflow-x-auto pb-2 scrollbar-none snap-x">
        
        {/* Create Story Card */}
        <div
          id="btn-add-story"
          onClick={() => setShowAddModal(true)}
          className="relative w-28 sm:w-32 h-44 sm:h-48 rounded-2xl overflow-hidden shrink-0 cursor-pointer group bg-slate-100 border border-slate-200 shadow-xs flex flex-col justify-between hover:shadow-md transition-all"
        >
          <img
            src={currentUser?.avatar}
            alt="Tu historia"
            className="w-full h-28 object-cover group-hover:scale-105 transition-transform"
          />
          <div className="absolute top-22 left-1/2 -translate-x-1/2 w-8 h-8 rounded-full bg-amber-500 border-2 border-white flex items-center justify-center text-white shadow-md group-hover:scale-110 transition-transform">
            <Plus className="w-5 h-5" />
          </div>
          <div className="p-2 pt-4 bg-white text-center">
            <span className="text-xs font-bold text-slate-800 block leading-tight">
              Crear Momento
            </span>
          </div>
        </div>

        {/* Stories List */}
        {stories.map((story) => (
          <div
            key={story.id}
            id={`story-item-${story.id}`}
            onClick={() => setActiveStory(story)}
            className="relative w-28 sm:w-32 h-44 sm:h-48 rounded-2xl overflow-hidden shrink-0 cursor-pointer group shadow-xs hover:shadow-md transition-all border border-slate-200"
          >
            <img
              src={story.mediaUrl}
              alt={story.petName}
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
            />
            {/* Dark gradient overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />

            {/* Avatar badge */}
            <div className="absolute top-2.5 left-2.5">
              <div
                className={`w-9 h-9 rounded-full p-0.5 ${
                  story.isMemorial
                    ? 'bg-gradient-to-tr from-indigo-500 to-rose-500 ring-2 ring-indigo-300'
                    : 'bg-amber-500 ring-2 ring-amber-300'
                }`}
              >
                <img
                  src={story.petAvatar}
                  alt={story.petName}
                  className="w-full h-full rounded-full object-cover"
                />
              </div>
            </div>

            {/* Memorial pill */}
            {story.isMemorial && (
              <div className="absolute top-2.5 right-2.5">
                <span className="px-1.5 py-0.5 rounded-full text-[9px] font-bold bg-indigo-900/80 text-white border border-indigo-300/40">
                  🌈
                </span>
              </div>
            )}

            {/* Caption & Pet Name */}
            <div className="absolute bottom-2.5 left-2.5 right-2.5 text-white">
              <p className="text-xs font-bold truncate leading-tight drop-shadow-sm">
                {story.petName}
              </p>
              <p className="text-[10px] text-slate-200 truncate leading-tight mt-0.5 opacity-90">
                {story.caption}
              </p>
            </div>
          </div>
        ))}
      </div>

      {/* Story Viewer Modal */}
      {activeStory && (
        <div className="fixed inset-0 z-50 bg-black/95 flex items-center justify-center p-4 backdrop-blur-md">
          <div className="relative max-w-sm w-full h-[650px] max-h-[90vh] bg-slate-900 rounded-3xl overflow-hidden shadow-2xl flex flex-col justify-between">
            
            {/* Top progress bar & author */}
            <div className="p-4 relative z-10 bg-gradient-to-b from-black/80 to-transparent">
              <div className="w-full bg-white/30 h-1 rounded-full overflow-hidden mb-3">
                <div className="bg-amber-400 h-full w-full animate-[pulse_3s_ease-in-out_infinite]" />
              </div>

              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2.5">
                  <img
                    src={activeStory.petAvatar}
                    alt={activeStory.petName}
                    className="w-10 h-10 rounded-full object-cover ring-2 ring-amber-400"
                  />
                  <div>
                    <div className="flex items-center gap-1.5">
                      <span className="text-sm font-bold text-white">
                        {activeStory.petName}
                      </span>
                      {activeStory.isMemorial && <span>🌈</span>}
                    </div>
                    <span className="text-[11px] text-slate-300">
                      Publicado por {activeStory.userName} • {activeStory.timestamp}
                    </span>
                  </div>
                </div>

                <button
                  onClick={() => setActiveStory(null)}
                  className="p-1.5 rounded-full bg-black/40 text-white hover:bg-black/80"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>

            {/* Media Content */}
            <img
              src={activeStory.mediaUrl}
              alt="Historia de mascota"
              className="absolute inset-0 w-full h-full object-cover"
            />

            {/* Bottom Caption & quick heart */}
            <div className="p-5 relative z-10 bg-gradient-to-t from-black/90 via-black/40 to-transparent">
              <p className="text-white text-sm font-medium leading-snug">
                {activeStory.caption}
              </p>

              <div className="flex items-center justify-between mt-3">
                <span className="text-xs text-amber-300 font-semibold flex items-center gap-1">
                  <Sparkles className="w-3.5 h-3.5" />
                  TodaMascota Momentos
                </span>
                <button
                  onClick={() => setActiveStory(null)}
                  className="px-4 py-1.5 rounded-full bg-rose-500 text-white text-xs font-bold flex items-center gap-1.5 shadow-lg"
                >
                  <Heart className="w-3.5 h-3.5 fill-white" />
                  <span>Enviar Cariño</span>
                </button>
              </div>
            </div>

          </div>
        </div>
      )}

      {/* Add Story Modal */}
      {showAddModal && (
        <div className="fixed inset-0 z-50 bg-black/60 flex items-center justify-center p-4 backdrop-blur-xs">
          <div className="bg-white rounded-2xl max-w-md w-full p-5 shadow-2xl border border-slate-200 animate-in fade-in zoom-in-95">
            <div className="flex items-center justify-between pb-3 border-b border-slate-100">
              <h3 className="font-bold text-slate-900 text-base">Crear Nuevo Momento</h3>
              <button
                onClick={() => setShowAddModal(false)}
                className="p-1 text-slate-400 hover:text-slate-600 rounded-full"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <form onSubmit={handleCreateStory} className="mt-4 space-y-3">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  Mascota protagonista:
                </label>
                <select
                  value={selectedPetId}
                  onChange={(e) => setSelectedPetId(e.target.value)}
                  className="w-full text-xs p-2 bg-slate-50 border border-slate-200 rounded-xl"
                >
                  {currentUser?.pets.map((p) => (
                    <option key={p.id} value={p.id}>
                      {p.name} ({p.breed})
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  Texto o pie de foto:
                </label>
                <input
                  type="text"
                  value={storyCaption}
                  onChange={(e) => setStoryCaption(e.target.value)}
                  placeholder="Ej: Jugando en el jardín con su pelota favorita 🐶"
                  className="w-full text-xs p-2 bg-slate-50 border border-slate-200 rounded-xl outline-none focus:border-amber-400"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  Elige una foto para el momento:
                </label>
                <div className="grid grid-cols-4 gap-2">
                  {sampleMediaOptions.map((opt, i) => (
                    <div
                      key={i}
                      onClick={() => setStoryMediaUrl(opt)}
                      className={`cursor-pointer rounded-xl overflow-hidden aspect-square border-2 ${
                        storyMediaUrl === opt ? 'border-amber-500 ring-2 ring-amber-200' : 'border-transparent'
                      }`}
                    >
                      <img src={opt} alt="Opción" className="w-full h-full object-cover" />
                    </div>
                  ))}
                </div>
              </div>

              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setShowAddModal(false)}
                  className="px-4 py-2 text-xs font-bold text-slate-600 hover:bg-slate-100 rounded-xl"
                >
                  Cancelar
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 rounded-xl bg-amber-500 hover:bg-amber-600 text-white text-xs font-bold shadow-md"
                >
                  Publicar Momento
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  );
};
