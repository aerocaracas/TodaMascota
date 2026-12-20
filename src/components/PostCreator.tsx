import React, { useState } from 'react';
import {
  Image,
  Sparkles,
  Flame,
  MapPin,
  Smile,
  X,
  Loader2,
  Heart,
  BookOpen,
  Send
} from 'lucide-react';
import { UserProfile, Pet, PostCategory } from '../types';
import { api } from '../lib/api';

interface PostCreatorProps {
  currentUser: UserProfile | null;
  onPostCreated: () => void;
  isOpenModal?: boolean;
  onCloseModal?: () => void;
}

export const PostCreator: React.FC<PostCreatorProps> = ({
  currentUser,
  onPostCreated,
  isOpenModal = false,
  onCloseModal
}) => {
  const [content, setContent] = useState('');
  const [selectedPetId, setSelectedPetId] = useState<string>(currentUser?.pets[0]?.id || '');
  const [isMemorialPost, setIsMemorialPost] = useState(false);
  const [category, setCategory] = useState<PostCategory>('memory');
  const [mediaUrls, setMediaUrls] = useState<string[]>([]);
  const [location, setLocation] = useState('');
  const [showLocationInput, setShowLocationInput] = useState(false);
  const [isGeneratingAI, setIsGeneratingAI] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showAiModal, setShowAiModal] = useState(false);
  const [aiPromptTopic, setAiPromptTopic] = useState('');

  const selectedPet = currentUser?.pets.find((p) => p.id === selectedPetId);

  // Auto-sync memorial flag if user selected a memorial pet
  const handleSelectPet = (petId: string) => {
    setSelectedPetId(petId);
    const pet = currentUser?.pets.find((p) => p.id === petId);
    if (pet?.isMemorial) {
      setIsMemorialPost(true);
      setCategory('tribute');
    }
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files || files.length === 0) return;

    Array.from(files).forEach((file: File) => {
      const reader = new FileReader();
      reader.onload = (event) => {
        if (event.target?.result) {
          setMediaUrls((prev) => [...prev, event.target!.result as string]);
        }
      };
      reader.readAsDataURL(file);
    });
  };

  const handleAddSamplePhoto = (url: string) => {
    setMediaUrls((prev) => [...prev, url]);
  };

  const handleGenerateAIMemorial = async () => {
    setIsGeneratingAI(true);
    try {
      const res = await api.generateAIMemorial({
        petName: selectedPet?.name || 'Mi Mascota',
        species: selectedPet?.species || 'perro',
        breed: selectedPet?.breed,
        traits: selectedPet?.personalityTraits,
        memorableMoments: aiPromptTopic || 'Momentos de amor, juegos y fidelidad.',
        type: isMemorialPost ? 'tribute' : 'bio'
      });
      setContent((prev) => (prev ? `${prev}\n\n${res.tribute}` : res.tribute));
      setShowAiModal(false);
    } catch (err) {
      console.error(err);
    } finally {
      setIsGeneratingAI(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!content.trim() && mediaUrls.length === 0) return;

    setIsSubmitting(true);
    try {
      await api.createPost({
        content,
        mediaUrls,
        petId: selectedPetId || undefined,
        isMemorialPost,
        category,
        location: location.trim() || undefined
      });

      setContent('');
      setMediaUrls([]);
      setLocation('');
      onPostCreated();
      if (onCloseModal) onCloseModal();
    } catch (err) {
      console.error('Error creating post:', err);
    } finally {
      setIsSubmitting(false);
    }
  };

  const sampleImages = [
    'https://images.unsplash.com/photo-1543466835-00a7907e9de1?w=800&auto=format&fit=crop&q=80',
    'https://images.unsplash.com/photo-1548767797-d8c844163c4c?w=800&auto=format&fit=crop&q=80',
    'https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?w=800&auto=format&fit=crop&q=80',
    'https://images.unsplash.com/photo-1534361960057-19889db9621e?w=800&auto=format&fit=crop&q=80'
  ];

  const contentUI = (
    <div
      className={`bg-white rounded-2xl border transition-all ${
        isMemorialPost
          ? 'border-indigo-200 ring-1 ring-indigo-100 shadow-md bg-gradient-to-b from-indigo-50/20 via-white to-white'
          : 'border-slate-200/80 shadow-xs'
      } p-4 sm:p-5`}
    >
      <form onSubmit={handleSubmit} className="space-y-4">
        
        {/* Top bar: Author + Pet Selector */}
        <div className="flex items-center justify-between gap-3 flex-wrap">
          <div className="flex items-center gap-3">
            <img
              src={currentUser?.avatar}
              alt={currentUser?.name}
              className="w-10 h-10 rounded-full object-cover ring-2 ring-amber-400"
            />
            <div>
              <p className="text-xs font-bold text-slate-900">{currentUser?.name}</p>
              
              {/* Pet selector */}
              <div className="flex items-center gap-1.5 mt-0.5">
                <span className="text-[11px] text-slate-500">Mascota:</span>
                <select
                  id="post-pet-select"
                  value={selectedPetId}
                  onChange={(e) => handleSelectPet(e.target.value)}
                  className="text-xs font-semibold text-amber-800 bg-amber-50 px-2 py-0.5 rounded-lg border border-amber-200 outline-none"
                >
                  <option value="">General (Sin etiqueta)</option>
                  {currentUser?.pets.map((p) => (
                    <option key={p.id} value={p.id}>
                      {p.name} {p.isMemorial ? '🌈 (Memorial)' : ''}
                    </option>
                  ))}
                </select>
              </div>
            </div>
          </div>

          {/* Memorial toggle pill */}
          <button
            type="button"
            id="toggle-memorial-post-btn"
            onClick={() => setIsMemorialPost(!isMemorialPost)}
            className={`flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold border transition-all ${
              isMemorialPost
                ? 'bg-gradient-to-r from-indigo-600 to-rose-600 text-white border-transparent shadow-xs'
                : 'bg-slate-100 text-slate-600 border-slate-200 hover:bg-slate-200'
            }`}
          >
            <Sparkles className="w-3 h-3 text-amber-300" />
            <span>{isMemorialPost ? '🌈 Homenaje Arcoíris Activo' : 'Marcar como Homenaje'}</span>
          </button>
        </div>

        {/* Text Area */}
        <div className="relative">
          <textarea
            id="post-content-input"
            value={content}
            onChange={(e) => setContent(e.target.value)}
            rows={isOpenModal ? 5 : 3}
            placeholder={
              isMemorialPost
                ? `Escribe un recuerdo, homenaje o carta al cielo para ${selectedPet?.name || 'tu mascota'}...`
                : `¿Qué travesura, paseo o momento especial viviste hoy con ${selectedPet?.name || 'tu mascota'}?`
            }
            className="w-full p-3.5 bg-slate-50 rounded-xl text-slate-800 placeholder-slate-400 text-sm sm:text-base border border-slate-200 focus:border-amber-400 focus:bg-white focus:ring-2 focus:ring-amber-200 outline-none resize-none transition-all"
          />
        </div>

        {/* Media Preview Grid */}
        {mediaUrls.length > 0 && (
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 pt-1">
            {mediaUrls.map((url, idx) => (
              <div key={idx} className="relative rounded-xl overflow-hidden group aspect-square bg-slate-100 border border-slate-200">
                <img src={url} alt="Vista previa" className="w-full h-full object-cover" />
                <button
                  type="button"
                  onClick={() => setMediaUrls(mediaUrls.filter((_, i) => i !== idx))}
                  className="absolute top-1 right-1 p-1 rounded-full bg-black/70 text-white hover:bg-black"
                >
                  <X className="w-3 h-3" />
                </button>
              </div>
            ))}
          </div>
        )}

        {/* Category Selector Pills */}
        <div className="flex items-center gap-1.5 overflow-x-auto pb-1 text-xs">
          <span className="text-slate-400 font-medium shrink-0">Categoría:</span>
          {(['memory', 'adventure', 'health', 'tribute', 'funny'] as PostCategory[]).map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setCategory(cat)}
              className={`px-2.5 py-1 rounded-full font-medium shrink-0 capitalize transition-all ${
                category === cat
                  ? 'bg-amber-500 text-white shadow-2xs'
                  : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
              }`}
            >
              {cat === 'memory' ? '📸 Recuerdo' : cat === 'adventure' ? '🏔️ Aventura' : cat === 'health' ? '🩺 Salud' : cat === 'tribute' ? '🕯️ Homenaje' : '😂 Divertido'}
            </button>
          ))}
        </div>

        {/* Location input row */}
        {showLocationInput && (
          <div className="flex items-center gap-2 pt-1">
            <MapPin className="w-4 h-4 text-amber-500 shrink-0" />
            <input
              type="text"
              value={location}
              onChange={(e) => setLocation(e.target.value)}
              placeholder="¿Dónde ocurrió este momento? (Ej: Parque del Retiro, Playa Canina...)"
              className="w-full text-xs sm:text-sm px-3 py-1.5 bg-slate-50 border border-slate-200 rounded-lg outline-none focus:border-amber-400"
            />
          </div>
        )}

        {/* Bottom Actions Row */}
        <div className="pt-2 border-t border-slate-100 flex items-center justify-between gap-2 flex-wrap">
          <div className="flex items-center gap-1.5">
            {/* Image upload */}
            <label
              htmlFor="post-image-file"
              className="flex items-center gap-1 px-3 py-1.5 rounded-lg text-xs font-semibold text-slate-600 hover:bg-slate-100 cursor-pointer transition-colors"
            >
              <Image className="w-4 h-4 text-emerald-500" />
              <span>Fotos</span>
              <input
                id="post-image-file"
                type="file"
                accept="image/*"
                multiple
                onChange={handleFileUpload}
                className="hidden"
              />
            </label>

            {/* AI Assistant Button */}
            <button
              type="button"
              id="ai-memorial-assist-btn"
              onClick={() => setShowAiModal(true)}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold text-indigo-700 bg-indigo-50 hover:bg-indigo-100 border border-indigo-200/60 transition-colors"
            >
              <Sparkles className="w-3.5 h-3.5 text-indigo-600" />
              <span>Redactar con IA</span>
            </button>

            {/* Location button */}
            <button
              type="button"
              onClick={() => setShowLocationInput(!showLocationInput)}
              className="flex items-center gap-1 px-3 py-1.5 rounded-lg text-xs font-semibold text-slate-600 hover:bg-slate-100 transition-colors"
            >
              <MapPin className="w-4 h-4 text-rose-500" />
              <span className="hidden sm:inline">Ubicación</span>
            </button>
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            id="submit-create-post-btn"
            disabled={isSubmitting || (!content.trim() && mediaUrls.length === 0)}
            className="flex items-center gap-1.5 px-5 py-2 rounded-full bg-gradient-to-r from-amber-500 to-rose-500 hover:from-amber-600 hover:to-rose-600 text-white font-bold text-xs sm:text-sm shadow-md shadow-amber-500/20 disabled:opacity-40 transition-all cursor-pointer"
          >
            {isSubmitting ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin" />
                <span>Guardando...</span>
              </>
            ) : (
              <>
                <Send className="w-3.5 h-3.5" />
                <span>Publicar Recuerdo</span>
              </>
            )}
          </button>
        </div>

      </form>

      {/* AI Memorial Generator Modal */}
      {showAiModal && (
        <div className="fixed inset-0 z-50 bg-black/60 flex items-center justify-center p-4 backdrop-blur-xs">
          <div className="bg-white rounded-2xl max-w-lg w-full p-5 sm:p-6 shadow-2xl border border-indigo-100 animate-in fade-in zoom-in-95">
            <div className="flex items-center justify-between pb-3 border-b border-slate-100">
              <div className="flex items-center gap-2 text-indigo-900 font-bold text-base">
                <div className="w-7 h-7 rounded-lg bg-indigo-100 flex items-center justify-center">
                  <Sparkles className="w-4 h-4 text-indigo-600" />
                </div>
                <span>Asistente de Recuerdos & Elegías IA</span>
              </div>
              <button
                onClick={() => setShowAiModal(false)}
                className="p-1 rounded-full text-slate-400 hover:text-slate-600 hover:bg-slate-100"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <p className="text-xs text-slate-600 mt-3 leading-relaxed">
              La IA de TodaMascota te ayuda a encontrar las palabras más tiernas y emotivas para homenajear a tu compañero peludo.
            </p>

            <div className="mt-4 space-y-3">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  Mascota para el Homenaje:
                </label>
                <p className="text-xs font-semibold text-indigo-700 bg-indigo-50/70 p-2 rounded-lg">
                  🐾 {selectedPet?.name || 'Mascota'} ({selectedPet?.breed || 'Amigo fiel'})
                </p>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  Detalles o anécdotas que quieras incluir (opcional):
                </label>
                <textarea
                  value={aiPromptTopic}
                  onChange={(e) => setAiPromptTopic(e.target.value)}
                  placeholder="Ej: Le encantaba nadar en la playa, siempre me esperaba en la puerta y le gustaban las galletitas..."
                  rows={3}
                  className="w-full p-2.5 bg-slate-50 text-xs text-slate-800 rounded-xl border border-slate-200 outline-none focus:border-indigo-400 focus:bg-white"
                />
              </div>

              <div className="flex items-center justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setShowAiModal(false)}
                  className="px-4 py-2 text-xs font-bold text-slate-600 hover:bg-slate-100 rounded-xl"
                >
                  Cancelar
                </button>
                <button
                  type="button"
                  onClick={handleGenerateAIMemorial}
                  disabled={isGeneratingAI}
                  className="flex items-center gap-2 px-4 py-2 rounded-xl bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 text-white text-xs font-bold shadow-md disabled:opacity-50"
                >
                  {isGeneratingAI ? (
                    <>
                      <Loader2 className="w-3.5 h-3.5 animate-spin" />
                      <span>Escribiendo con amor...</span>
                    </>
                  ) : (
                    <>
                      <Sparkles className="w-3.5 h-3.5" />
                      <span>Generar Texto Emotivo</span>
                    </>
                  )}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

    </div>
  );

  if (isOpenModal) {
    return (
      <div className="fixed inset-0 z-50 bg-black/60 flex items-center justify-center p-4 backdrop-blur-xs">
        <div className="max-w-xl w-full">
          <div className="flex justify-end mb-2">
            <button
              onClick={onCloseModal}
              className="bg-white/90 text-slate-800 p-2 rounded-full shadow-lg hover:bg-white"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
          {contentUI}
        </div>
      </div>
    );
  }

  return contentUI;
};
