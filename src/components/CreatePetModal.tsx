import React, { useState, useRef } from 'react';
import {
  X,
  Heart,
  Sparkles,
  Flame,
  Calendar,
  Image,
  Upload,
  Loader2,
  Plus,
  ImagePlus,
  AlertCircle,
  CheckCircle2,
  ShieldCheck,
  Camera,
  Search
} from 'lucide-react';
import confetti from 'canvas-confetti';
import { Pet, PetSpecies, UserProfile } from '../types';
import { api } from '../lib/api';

interface CreatePetModalProps {
  isOpen: boolean;
  onClose: () => void;
  onPetCreated: () => void;
  currentUser: UserProfile | null;
}

export const CreatePetModal: React.FC<CreatePetModalProps> = ({
  isOpen,
  onClose,
  onPetCreated,
  currentUser
}) => {
  const [name, setName] = useState('');
  const [species, setSpecies] = useState<PetSpecies>('dog');
  const [breed, setBreed] = useState('');
  const [birthDate, setBirthDate] = useState('');
  const [passingDate, setPassingDate] = useState('');
  const [isMemorial, setIsMemorial] = useState(false);
  const [bio, setBio] = useState('');
  const [memorialMessage, setMemorialMessage] = useState('');
  const [avatarUrl, setAvatarUrl] = useState('');
  const [coverPhotoUrl, setCoverPhotoUrl] = useState('');
  const [personalityTraits, setPersonalityTraits] = useState<string[]>(['Cariñoso', 'Alegre']);
  const [traitInput, setTraitInput] = useState('');
  const [favFood, setFavFood] = useState('');
  const [favToy, setFavToy] = useState('');
  const [favPlace, setFavPlace] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  // File explorer & Animal validation states
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [isValidatingImage, setIsValidatingImage] = useState(false);
  const [validationError, setValidationError] = useState<string | null>(null);
  const [validationSuccess, setValidationSuccess] = useState<string | null>(null);
  const [customAvatars, setCustomAvatars] = useState<string[]>([]);
  const [showQuickTests, setShowQuickTests] = useState(false);

  if (!isOpen) return null;

  const sampleAvatars = [
    'https://images.unsplash.com/photo-1543466835-00a7907e9de1?w=400&auto=format&fit=crop&q=80',
    'https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?w=400&auto=format&fit=crop&q=80',
    'https://images.unsplash.com/photo-1552053831-71594a27632d?w=400&auto=format&fit=crop&q=80',
    'https://images.unsplash.com/photo-1583511655857-d19b40a7a54e?w=400&auto=format&fit=crop&q=80',
    'https://images.unsplash.com/photo-1548767797-d8c844163c4c?w=400&auto=format&fit=crop&q=80'
  ];

  const handleAddTrait = () => {
    if (traitInput.trim() && !personalityTraits.includes(traitInput.trim())) {
      setPersonalityTraits([...personalityTraits, traitInput.trim()]);
      setTraitInput('');
    }
  };

  const handleRemoveTrait = (trait: string) => {
    setPersonalityTraits(personalityTraits.filter((t) => t !== trait));
  };

  const handleProcessImage = async (base64String: string, mimeType: string) => {
    setIsValidatingImage(true);
    setValidationError(null);
    setValidationSuccess(null);

    try {
      const result = await api.validatePetImage(base64String, mimeType);

      if (result.isValid && result.detectedType === 'animal') {
        // Successful animal validation!
        setAvatarUrl(base64String);
        if (!customAvatars.includes(base64String)) {
          setCustomAvatars([base64String, ...customAvatars]);
        }
        setValidationSuccess(
          `¡Mascota verificada con éxito! ${result.animalSpecies ? `Se detectó: ${result.animalSpecies}.` : ''} Foto asignada a tu mascota 🐾`
        );
        confetti({
          particleCount: 35,
          spread: 60,
          origin: { y: 0.6 },
          colors: ['#10b981', '#f59e0b', '#0ea5e9']
        });
        setTimeout(() => setValidationSuccess(null), 5000);
      } else {
        // Rejected: Image is not an animal (person, object, etc.)
        const detail =
          result.detectedType === 'person'
            ? 'Se detectó una persona o rostro humano.'
            : result.detectedType === 'object'
            ? 'Se detectó un objeto o elemento inanimado.'
            : result.message || 'La imagen no corresponde a un animal.';

        setValidationError(
          `Solamente es válido subir imágenes con animales. No se admiten fotos de personas u objetos (${detail}).`
        );
      }
    } catch (err: any) {
      console.error('Validation error:', err);
      setValidationError('Solamente es válido subir imágenes con animales. Error de conexión con el validador.');
    } finally {
      setIsValidatingImage(false);
      if (fileInputRef.current) {
        fileInputRef.current.value = '';
      }
    }
  };

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (!file.type.startsWith('image/')) {
      setValidationError('Por favor selecciona un archivo de imagen válido (JPG, PNG, WEBP).');
      return;
    }

    const reader = new FileReader();
    reader.onload = (event) => {
      const base64 = event.target?.result as string;
      if (base64) {
        handleProcessImage(base64, file.type);
      }
    };
    reader.readAsDataURL(file);
  };

  const handleTestSample = async (imageUrl: string) => {
    setIsValidatingImage(true);
    setValidationError(null);
    setValidationSuccess(null);
    try {
      const res = await fetch(imageUrl);
      const blob = await res.blob();
      const reader = new FileReader();
      reader.onloadend = () => {
        const base64 = reader.result as string;
        handleProcessImage(base64, blob.type || 'image/jpeg');
      };
      reader.readAsDataURL(blob);
    } catch (e) {
      setIsValidatingImage(false);
      setValidationError('No se pudo cargar la imagen de prueba para validación.');
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return;

    setIsSubmitting(true);
    try {
      await api.createPet({
        name: name.trim(),
        species,
        breed: breed.trim() || 'Mestizo',
        birthDate: birthDate || 'Desconocida',
        passingDate: isMemorial ? passingDate || new Date().toLocaleDateString('es-ES') : undefined,
        isMemorial,
        bio: bio.trim() || 'Miembro amado de la familia.',
        memorialMessage: isMemorial ? memorialMessage.trim() || 'Por siempre en nuestra memoria y corazones 🌈' : undefined,
        avatar: avatarUrl || sampleAvatars[0],
        coverPhoto: coverPhotoUrl || 'https://images.unsplash.com/photo-1518717758536-85ae29035b6d?w=1200&auto=format&fit=crop&q=80',
        personalityTraits,
        favoriteThings: {
          food: favFood || undefined,
          toy: favToy || undefined,
          place: favPlace || undefined
        }
      });
      onPetCreated();
      onClose();
    } catch (err) {
      console.error(err);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/60 flex items-center justify-center p-3 sm:p-4 backdrop-blur-xs overflow-y-auto">
      <div className="bg-white rounded-3xl max-w-xl w-full p-5 sm:p-6 shadow-2xl border border-slate-200 animate-in fade-in zoom-in-95 my-8">
        
        {/* Header */}
        <div className="flex items-center justify-between pb-3 border-b border-slate-100">
          <div className="flex items-center gap-2">
            <span className="text-2xl">🐾</span>
            <h3 className="font-extrabold text-slate-900 text-lg">
              {isMemorial ? 'Registrar Homenaje en el Arcoíris' : 'Registrar Mascota en TodaMascota'}
            </h3>
          </div>
          <button
            onClick={onClose}
            className="p-1 text-slate-400 hover:text-slate-600 rounded-full hover:bg-slate-100"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="mt-4 space-y-4">
          
          {/* Memorial Status Selector */}
          <div className="p-3.5 rounded-2xl bg-gradient-to-r from-amber-50 via-rose-50 to-indigo-50 border border-amber-200 flex items-center justify-between">
            <div>
              <span className="text-xs font-bold text-slate-900 block">
                ¿Esta mascota está en el Puente del Arcoíris?
              </span>
              <span className="text-[11px] text-slate-500">
                Activará el modo memorial, muro de velas y condolencias 🌈.
              </span>
            </div>
            <button
              type="button"
              onClick={() => setIsMemorial(!isMemorial)}
              className={`px-3 py-1.5 rounded-full text-xs font-bold transition-all ${
                isMemorial
                  ? 'bg-indigo-600 text-white shadow-xs'
                  : 'bg-white text-slate-700 border border-slate-200 hover:bg-slate-50'
              }`}
            >
              {isMemorial ? '🌈 Memorial Activo' : '🐾 Mascota Activa'}
            </button>
          </div>

          {/* Name & Species */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">Nombre:</label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Ej: Toby, Misi, Luna..."
                className="w-full text-xs sm:text-sm p-2.5 bg-slate-50 border border-slate-200 rounded-xl outline-none focus:border-amber-400"
                required
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">Especie:</label>
              <select
                value={species}
                onChange={(e) => setSpecies(e.target.value as PetSpecies)}
                className="w-full text-xs sm:text-sm p-2.5 bg-slate-50 border border-slate-200 rounded-xl outline-none"
              >
                <option value="dog">Perro 🐕</option>
                <option value="cat">Gato 🐈</option>
                <option value="bird">Ave 🦜</option>
                <option value="rabbit">Conejo 🐇</option>
                <option value="hamster">Hámster 🐹</option>
                <option value="other">Otro compañero 🐾</option>
              </select>
            </div>
          </div>

          {/* Breed & Dates */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">Raza:</label>
              <input
                type="text"
                value={breed}
                onChange={(e) => setBreed(e.target.value)}
                placeholder="Ej: Golden, Mestizo..."
                className="w-full text-xs p-2.5 bg-slate-50 border border-slate-200 rounded-xl outline-none focus:border-amber-400"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">Nacimiento / Adopción:</label>
              <input
                type="text"
                value={birthDate}
                onChange={(e) => setBirthDate(e.target.value)}
                placeholder="Ej: Mayo 2018"
                className="w-full text-xs p-2.5 bg-slate-50 border border-slate-200 rounded-xl outline-none focus:border-amber-400"
              />
            </div>

            {isMemorial && (
              <div>
                <label className="block text-xs font-bold text-indigo-900 mb-1">Fecha de partida 🌈:</label>
                <input
                  type="text"
                  value={passingDate}
                  onChange={(e) => setPassingDate(e.target.value)}
                  placeholder="Ej: Octubre 2023"
                  className="w-full text-xs p-2.5 bg-indigo-50/60 border border-indigo-200 rounded-xl outline-none focus:border-indigo-400"
                />
              </div>
            )}
          </div>

          {/* Avatar sample & upload selector */}
          <div>
            <div className="flex items-center justify-between mb-1.5">
              <label className="block text-xs font-bold text-slate-700">
                Foto de perfil de la mascota:
              </label>
              <span className="text-[11px] font-semibold text-amber-700 flex items-center gap-1 bg-amber-50 px-2 py-0.5 rounded-full border border-amber-200">
                <ShieldCheck className="w-3.5 h-3.5 text-amber-600" />
                Solo fotos de animales
              </span>
            </div>

            {/* Container matching CSS selector: div:nth-of-type(4) > div:nth-of-type(1) */}
            <div className="flex items-center gap-2.5 overflow-x-auto pb-2 pt-1 px-0.5">
              
              {/* Prominent Icon: Explore & Add Pet Image */}
              <button
                type="button"
                id="btn-explore-add-pet-image"
                onClick={() => fileInputRef.current?.click()}
                disabled={isValidatingImage}
                className={`relative w-14 h-14 sm:w-16 sm:h-16 rounded-2xl flex flex-col items-center justify-center shrink-0 border-2 border-dashed transition-all cursor-pointer group shadow-xs ${
                  isValidatingImage
                    ? 'bg-amber-50 border-amber-400 text-amber-600 animate-pulse'
                    : validationError
                    ? 'bg-rose-50/80 border-rose-400 text-rose-600 hover:bg-rose-100 hover:border-rose-500'
                    : 'bg-gradient-to-br from-amber-50 to-orange-50 border-amber-300 hover:border-amber-500 text-amber-700 hover:shadow-md hover:scale-105 active:scale-95'
                }`}
                title="Explorar y subir imagen de tu mascota (Validador de animales activo)"
              >
                {isValidatingImage ? (
                  <div className="flex flex-col items-center">
                    <Loader2 className="w-5 h-5 animate-spin text-amber-600" />
                    <span className="text-[9px] font-extrabold text-amber-800 mt-1">Validando</span>
                  </div>
                ) : (
                  <div className="flex flex-col items-center">
                    <div className="relative">
                      <ImagePlus className="w-5 h-5 text-amber-600 group-hover:scale-110 transition-transform" />
                      <span className="absolute -bottom-1 -right-1 w-3.5 h-3.5 rounded-full bg-amber-500 text-white flex items-center justify-center text-[9px] font-black shadow-xs">
                        +
                      </span>
                    </div>
                    <span className="text-[9px] font-black text-amber-800 mt-0.5 uppercase tracking-tight">
                      Explorar
                    </span>
                  </div>
                )}
              </button>

              {/* Hidden file input */}
              <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                onChange={handleFileSelect}
                className="hidden"
                id="pet-avatar-file-input"
              />

              {/* Custom uploaded images (validated animal photos) */}
              {customAvatars.map((url, i) => (
                <div key={`custom-avatar-${i}`} className="relative shrink-0">
                  <img
                    src={url}
                    alt={`Foto subida ${i + 1}`}
                    onClick={() => {
                      setAvatarUrl(url);
                      setValidationError(null);
                    }}
                    className={`w-14 h-14 sm:w-16 sm:h-16 rounded-2xl object-cover cursor-pointer border-2 transition-all ${
                      avatarUrl === url
                        ? 'border-emerald-500 ring-2 ring-emerald-300 scale-105 shadow-sm'
                        : 'border-slate-200 hover:border-slate-300'
                    }`}
                  />
                  <span
                    className="absolute -top-1 -right-1 bg-emerald-600 text-white rounded-full p-0.5 shadow-xs flex items-center justify-center"
                    title="Animal verificado"
                  >
                    <CheckCircle2 className="w-3.5 h-3.5" />
                  </span>
                </div>
              ))}

              {/* Sample standard animal avatars */}
              {sampleAvatars.map((url, i) => (
                <img
                  key={`sample-${i}`}
                  src={url}
                  alt={`Mascota de ejemplo ${i + 1}`}
                  onClick={() => {
                    setAvatarUrl(url);
                    setValidationError(null);
                  }}
                  className={`w-14 h-14 sm:w-16 sm:h-16 rounded-2xl object-cover cursor-pointer border-2 shrink-0 transition-all ${
                    avatarUrl === url
                      ? 'border-amber-500 ring-2 ring-amber-300 scale-105 shadow-sm'
                      : 'border-slate-200 hover:border-slate-300 opacity-90 hover:opacity-100'
                  }`}
                />
              ))}
            </div>

            {/* Validation Scanning Indicator */}
            {isValidatingImage && (
              <div
                id="validation-scanning-alert"
                className="mt-2 p-2.5 rounded-xl bg-amber-50 border border-amber-200 text-amber-900 text-xs font-medium flex items-center gap-2.5 animate-pulse"
              >
                <Loader2 className="w-4 h-4 text-amber-600 animate-spin shrink-0" />
                <div className="flex-1">
                  <p className="font-bold text-amber-900">Analizando imagen con IA de TodaMascota...</p>
                  <p className="text-[11px] text-amber-700">Verificando que sea exclusivamente un animal o mascota (sin personas ni objetos).</p>
                </div>
              </div>
            )}

            {/* ERROR NOTIFICATION: Non-animal rejected (Person or Object) */}
            {validationError && (
              <div
                id="validation-error-notification"
                className="mt-2 p-3 rounded-2xl bg-rose-50 border-2 border-rose-300 text-rose-900 text-xs flex items-start gap-2.5 animate-in fade-in slide-in-from-top-1 shadow-sm"
              >
                <div className="w-8 h-8 rounded-xl bg-rose-100 text-rose-600 flex items-center justify-center shrink-0 mt-0.5">
                  <AlertCircle className="w-5 h-5 text-rose-600" />
                </div>
                <div className="flex-1">
                  <div className="flex items-center gap-1.5">
                    <span className="px-2 py-0.5 rounded-md bg-rose-200/80 text-rose-800 text-[10px] font-extrabold uppercase tracking-wide">
                      Validación rechazada
                    </span>
                  </div>
                  <h5 className="font-extrabold text-rose-900 text-xs sm:text-sm mt-1">
                    Solamente es válido imagen con animales
                  </h5>
                  <p className="text-[11px] text-rose-700 mt-1 leading-snug">
                    {validationError}
                  </p>
                  <p className="text-[10px] text-rose-600/90 mt-1.5 font-medium bg-white/60 p-1.5 rounded-lg border border-rose-200">
                    ℹ️ TodaMascota está reservada únicamente para honrar y compartir a nuestras queridas mascotas. Las fotos de personas, vehículos u objetos no están permitidas como imagen de perfil.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setValidationError(null)}
                  className="text-rose-400 hover:text-rose-800 p-1 rounded-lg hover:bg-rose-100 transition-colors"
                  title="Cerrar notificación"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            )}

            {/* SUCCESS NOTIFICATION: Animal Verified */}
            {validationSuccess && (
              <div
                id="validation-success-notification"
                className="mt-2 p-2.5 rounded-xl bg-emerald-50 border border-emerald-300 text-emerald-900 text-xs flex items-center justify-between animate-in fade-in shadow-xs"
              >
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                  <div>
                    <span className="font-bold text-emerald-900">{validationSuccess}</span>
                    <p className="text-[10px] text-emerald-700">Imagen 100% verificada como animal por el sistema TodaMascota.</p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setValidationSuccess(null)}
                  className="text-emerald-500 hover:text-emerald-800 p-1 text-xs font-bold"
                >
                  ✕
                </button>
              </div>
            )}

            {/* Helper tools: Quick test options for validator */}
            <div className="mt-2 pt-1">
              <button
                type="button"
                onClick={() => setShowQuickTests(!showQuickTests)}
                className="text-[11px] font-semibold text-slate-500 hover:text-amber-600 flex items-center gap-1 cursor-pointer transition-colors"
              >
                <Sparkles className="w-3 h-3 text-amber-500" />
                <span>{showQuickTests ? 'Ocultar pruebas de validación IA' : 'Probar validador IA (Animal vs Persona vs Objeto)'}</span>
              </button>

              {showQuickTests && (
                <div className="mt-2 p-2.5 rounded-xl bg-slate-50 border border-slate-200 text-xs space-y-2">
                  <p className="text-[11px] text-slate-600 font-medium">
                    Haz clic en una imagen de prueba para verificar cómo TodaMascota valida automáticamente:
                  </p>
                  <div className="flex flex-wrap gap-2">
                    <button
                      type="button"
                      disabled={isValidatingImage}
                      onClick={() =>
                        handleTestSample(
                          'https://images.unsplash.com/photo-1543466835-00a7907e9de1?w=400&auto=format&fit=crop&q=80'
                        )
                      }
                      className="px-2.5 py-1.5 rounded-lg bg-emerald-50 hover:bg-emerald-100 border border-emerald-200 text-emerald-800 text-[11px] font-bold flex items-center gap-1 transition-colors"
                    >
                      <span>🐶 Probar Foto de Animal</span>
                      <span className="text-[10px] font-normal text-emerald-600">(Debe Aprobar)</span>
                    </button>

                    <button
                      type="button"
                      disabled={isValidatingImage}
                      onClick={() =>
                        handleTestSample(
                          'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=400&auto=format&fit=crop&q=80'
                        )
                      }
                      className="px-2.5 py-1.5 rounded-lg bg-rose-50 hover:bg-rose-100 border border-rose-200 text-rose-800 text-[11px] font-bold flex items-center gap-1 transition-colors"
                    >
                      <span>🧑 Probar Foto de Persona</span>
                      <span className="text-[10px] font-normal text-rose-600">(Debe Rechazar)</span>
                    </button>

                    <button
                      type="button"
                      disabled={isValidatingImage}
                      onClick={() =>
                        handleTestSample(
                          'https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?w=400&auto=format&fit=crop&q=80'
                        )
                      }
                      className="px-2.5 py-1.5 rounded-lg bg-amber-50 hover:bg-amber-100 border border-amber-200 text-amber-800 text-[11px] font-bold flex items-center gap-1 transition-colors"
                    >
                      <span>🚗 Probar Foto de Objeto</span>
                      <span className="text-[10px] font-normal text-amber-600">(Debe Rechazar)</span>
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Bio */}
          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">Biografía y personalidad:</label>
            <textarea
              value={bio}
              onChange={(e) => setBio(e.target.value)}
              placeholder="Cuéntanos cómo es o era, sus manías graciosas y lo que más amas de él/ella..."
              rows={2}
              className="w-full text-xs p-2.5 bg-slate-50 border border-slate-200 rounded-xl outline-none focus:border-amber-400 resize-none"
            />
          </div>

          {/* Memorial Dedication */}
          {isMemorial && (
            <div>
              <label className="block text-xs font-bold text-indigo-900 mb-1">
                Dedicatoria / Mensaje para el Cielo:
              </label>
              <input
                type="text"
                value={memorialMessage}
                onChange={(e) => setMemorialMessage(e.target.value)}
                placeholder="Ej: Siempre serás nuestro ángel de cuatro patas..."
                className="w-full text-xs p-2.5 bg-indigo-50 border border-indigo-200 rounded-xl outline-none focus:border-indigo-400"
              />
            </div>
          )}

          {/* Personality Traits Tags */}
          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">Rasgos de personalidad:</label>
            <div className="flex items-center gap-1.5 mb-2">
              <input
                type="text"
                value={traitInput}
                onChange={(e) => setTraitInput(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter') {
                    e.preventDefault();
                    handleAddTrait();
                  }
                }}
                placeholder="Añade un rasgo (ej: Juguetón, Noble, Protector)"
                className="flex-1 text-xs p-2 bg-slate-50 border border-slate-200 rounded-xl outline-none"
              />
              <button
                type="button"
                onClick={handleAddTrait}
                className="px-3 py-2 bg-slate-100 hover:bg-slate-200 rounded-xl text-xs font-bold text-slate-700"
              >
                + Añadir
              </button>
            </div>
            <div className="flex flex-wrap gap-1.5">
              {personalityTraits.map((t) => (
                <span
                  key={t}
                  className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-amber-50 text-amber-900 border border-amber-200 text-xs font-medium"
                >
                  {t}
                  <button type="button" onClick={() => handleRemoveTrait(t)} className="text-slate-400 hover:text-slate-600">
                    ✕
                  </button>
                </span>
              ))}
            </div>
          </div>

          {/* Favorites */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 text-xs">
            <div>
              <label className="block font-bold text-slate-600 mb-0.5">Comida preferida:</label>
              <input
                type="text"
                value={favFood}
                onChange={(e) => setFavFood(e.target.value)}
                placeholder="Ej: Pollo, Manzana..."
                className="w-full p-2 bg-slate-50 border border-slate-200 rounded-xl outline-none"
              />
            </div>
            <div>
              <label className="block font-bold text-slate-600 mb-0.5">Juguete favorito:</label>
              <input
                type="text"
                value={favToy}
                onChange={(e) => setFavToy(e.target.value)}
                placeholder="Ej: Pelota roja..."
                className="w-full p-2 bg-slate-50 border border-slate-200 rounded-xl outline-none"
              />
            </div>
            <div>
              <label className="block font-bold text-slate-600 mb-0.5">Lugar seguro:</label>
              <input
                type="text"
                value={favPlace}
                onChange={(e) => setFavPlace(e.target.value)}
                placeholder="Ej: Sofá del salón..."
                className="w-full p-2 bg-slate-50 border border-slate-200 rounded-xl outline-none"
              />
            </div>
          </div>

          {/* Footer Submit */}
          <div className="flex justify-end gap-2 pt-3 border-t border-slate-100">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 text-xs font-bold text-slate-600 hover:bg-slate-100 rounded-xl"
            >
              Cancelar
            </button>
            <button
              type="submit"
              disabled={isSubmitting || !name.trim()}
              className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-amber-500 to-rose-500 hover:from-amber-600 hover:to-rose-600 text-white text-xs sm:text-sm font-bold shadow-md disabled:opacity-50 transition-all cursor-pointer"
            >
              {isSubmitting ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin inline mr-1" />
                  <span>Registrando...</span>
                </>
              ) : (
                <span>Guardar Perfil de Mascota</span>
              )}
            </button>
          </div>

        </form>
      </div>
    </div>
  );
};
