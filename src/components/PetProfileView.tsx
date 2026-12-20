import React, { useState, useEffect, useRef } from 'react';
import {
  Heart,
  Sparkles,
  Flame,
  Calendar,
  Award,
  PlusCircle,
  FileText,
  Activity,
  Image as ImageIcon,
  CheckCircle2,
  X,
  Loader2,
  Share2,
  BookOpen,
  Stethoscope,
  Syringe,
  Pill,
  Clock,
  Bell,
  BellRing,
  CalendarPlus,
  CalendarClock,
  AlertCircle,
  Trash2,
  ShieldCheck,
  Shield,
  Info,
  Camera,
  Upload,
  ImagePlus
} from 'lucide-react';
import confetti from 'canvas-confetti';
import { Pet, UserProfile, PetSpecies, MedicalRecord, MedicalRecordType } from '../types';
import { api } from '../lib/api';

const PRESET_COVERS = [
  {
    name: 'Pradera Soleada',
    category: 'Naturaleza',
    url: 'https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?w=1200&auto=format&fit=crop&q=80'
  },
  {
    name: 'Atardecer Dorado',
    category: 'Cálido',
    url: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=1200&auto=format&fit=crop&q=80'
  },
  {
    name: 'Cielo Celestial & Nubes',
    category: 'Espiritual / Arcoíris',
    url: 'https://images.unsplash.com/photo-1534447677768-be436bb09401?w=1200&auto=format&fit=crop&q=80'
  },
  {
    name: 'Parque Verde & Flores',
    category: 'Aventura',
    url: 'https://images.unsplash.com/photo-1513836279014-a89f7a76ae86?w=1200&auto=format&fit=crop&q=80'
  },
  {
    name: 'Bosque Cálido y Sendero',
    category: 'Paz',
    url: 'https://images.unsplash.com/photo-1448375240586-882707db888b?w=1200&auto=format&fit=crop&q=80'
  },
  {
    name: 'Montañas & Arcoíris',
    category: 'Memorial',
    url: 'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=1200&auto=format&fit=crop&q=80'
  }
];

interface PetProfileViewProps {
  pets: Pet[];
  selectedPetId?: string;
  currentUser: UserProfile | null;
  onPetUpdated: () => void;
  onOpenCreatePet: () => void;
  isRainbowDedicatedView?: boolean;
}

export const PetProfileView: React.FC<PetProfileViewProps> = ({
  pets,
  selectedPetId,
  currentUser,
  onPetUpdated,
  onOpenCreatePet,
  isRainbowDedicatedView = false
}) => {
  // Filter pets if on dedicated rainbow view
  const displayPets = isRainbowDedicatedView ? pets.filter((p) => p.isMemorial) : pets;
  const initialPet =
    displayPets.find((p) => p.id === selectedPetId) || displayPets[0] || pets[0];

  const [activePet, setActivePet] = useState<Pet | null>(initialPet || null);
  const [activeTab, setActiveTab] = useState<'timeline' | 'gallery' | 'candles' | 'health'>('timeline');
  const [showAddMilestone, setShowAddMilestone] = useState(false);
  const [milestoneTitle, setMilestoneTitle] = useState('');
  const [milestoneDate, setMilestoneDate] = useState('');
  const [milestoneDesc, setMilestoneDesc] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [candleMessage, setCandleMessage] = useState('');
  const [candlesList, setCandlesList] = useState<{ name: string; text: string; time: string }[]>([
    { name: 'Elena Martínez', text: 'Siempre en nuestro corazón mi fiel Max 💛', time: 'Hoy' },
    { name: 'Carlos Vega', text: 'Un perrito ejemplar y lleno de alegría 🌈', time: 'Ayer' },
    { name: 'Dra. Valeria', text: 'Descansa en paz en las praderas infinitas 🕯️', time: 'Hace 3 días' }
  ]);

  // Medical Record & Scheduled Reminder State (Only for living pets)
  const [showAddMedicalRecord, setShowAddMedicalRecord] = useState(false);
  const [recordTitle, setRecordTitle] = useState('');
  const [recordType, setRecordType] = useState<MedicalRecordType>('vaccine');
  const [recordDate, setRecordDate] = useState(() => new Date().toISOString().split('T')[0]);
  const [recordVet, setRecordVet] = useState('');
  const [recordClinic, setRecordClinic] = useState('');
  const [recordDiagnosis, setRecordDiagnosis] = useState('');
  const [recordTreatment, setRecordTreatment] = useState('');
  const [recordMedications, setRecordMedications] = useState('');
  const [recordWeight, setRecordWeight] = useState('');
  const [recordNotes, setRecordNotes] = useState('');

  // Scheduled Follow-up Reminder
  const [hasFollowUpReminder, setHasFollowUpReminder] = useState(true);
  const [reminderTitle, setReminderTitle] = useState('');
  const [reminderDate, setReminderDate] = useState('');
  const [reminderTime, setReminderTime] = useState('09:00');
  const [reminderNotes, setReminderNotes] = useState('');
  const [reminderAlertDays, setReminderAlertDays] = useState(1);
  const [isSubmittingMed, setIsSubmittingMed] = useState(false);
  const [filterMedType, setFilterMedType] = useState<string>('all');
  const [actionSuccessMsg, setActionSuccessMsg] = useState<string | null>(null);

  // Cover Photo Customization
  const [showCoverModal, setShowCoverModal] = useState(false);
  const coverFileInputRef = useRef<HTMLInputElement>(null);
  const [isUpdatingCover, setIsUpdatingCover] = useState(false);
  const [coverUrlInput, setCoverUrlInput] = useState('');
  const [coverSuccessToast, setCoverSuccessToast] = useState<string | null>(null);

  const handleUpdateCover = async (newUrl: string) => {
    if (!activePet || !newUrl.trim()) return;
    setIsUpdatingCover(true);
    try {
      const res = await api.updatePet(activePet.id, { coverPhoto: newUrl.trim() });
      if (res) {
        setActivePet(res);
      }
      confetti({
        particleCount: 35,
        spread: 60,
        origin: { y: 0.35 },
        colors: ['#f59e0b', '#10b981', '#6366f1']
      });
      setCoverSuccessToast('¡Imagen de fondo actualizada con éxito! ✨');
      setTimeout(() => setCoverSuccessToast(null), 4000);
      setShowCoverModal(false);
      setCoverUrlInput('');
      onPetUpdated();
    } catch (err: any) {
      console.error('Error al actualizar portada:', err);
      alert('No se pudo actualizar la imagen de fondo: ' + (err.message || 'Error del servidor'));
    } finally {
      setIsUpdatingCover(false);
    }
  };

  const handleCoverFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (!file.type.startsWith('image/')) {
      alert('Por favor selecciona un archivo de imagen válido (JPG, PNG, WEBP).');
      return;
    }

    const reader = new FileReader();
    reader.onload = (event) => {
      const base64 = event.target?.result as string;
      if (base64) {
        handleUpdateCover(base64);
      }
    };
    reader.readAsDataURL(file);
    if (coverFileInputRef.current) {
      coverFileInputRef.current.value = '';
    }
  };

  // Sync active pet with incoming pets prop
  useEffect(() => {
    if (selectedPetId) {
      const match = pets.find((p) => p.id === selectedPetId);
      if (match) setActivePet(match);
    } else if (activePet) {
      const match = pets.find((p) => p.id === activePet.id);
      if (match) setActivePet(match);
    }
  }, [pets, selectedPetId]);

  const isSenior = currentUser?.settings?.seniorMode;

  const handleLightCandle = async () => {
    if (!activePet) return;
    try {
      await api.lightPetCandle(activePet.id);
      if (candleMessage.trim()) {
        setCandlesList((prev) => [
          { name: currentUser?.name || 'Tú', text: candleMessage.trim(), time: 'Ahora mismo' },
          ...prev
        ]);
        setCandleMessage('');
      }
      confetti({
        particleCount: 35,
        spread: 60,
        origin: { y: 0.7 },
        colors: ['#f59e0b', '#fbbf24', '#f43f5e', '#a855f7']
      });
      onPetUpdated();
    } catch (err) {
      console.error(err);
    }
  };

  const handleCreateMilestone = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!activePet || !milestoneTitle.trim()) return;

    setIsSubmitting(true);
    try {
      await api.addPetMilestone(activePet.id, {
        title: milestoneTitle,
        date: milestoneDate || new Date().toLocaleDateString('es-ES'),
        description: milestoneDesc,
        icon: activePet.isMemorial ? 'Sparkles' : 'Heart'
      });
      setShowAddMilestone(false);
      setMilestoneTitle('');
      setMilestoneDate('');
      setMilestoneDesc('');
      onPetUpdated();
    } catch (err) {
      console.error(err);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleCreateMedicalRecord = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!activePet || activePet.isMemorial || !recordTitle.trim()) return;

    setIsSubmittingMed(true);
    try {
      const reminderData = hasFollowUpReminder && reminderDate ? {
        title: reminderTitle.trim() || `Seguimiento de ${recordTitle.trim()}`,
        scheduledDate: reminderDate,
        scheduledTime: reminderTime || '09:00',
        notes: reminderNotes.trim(),
        isCompleted: false,
        notifyInTodaMascota: true,
        alertDaysBefore: reminderAlertDays
      } : undefined;

      const payload = {
        title: recordTitle.trim(),
        type: recordType,
        date: recordDate || new Date().toLocaleDateString('es-ES'),
        veterinarian: recordVet.trim() || undefined,
        clinic: recordClinic.trim() || undefined,
        diagnosis: recordDiagnosis.trim() || undefined,
        treatment: recordTreatment.trim() || undefined,
        medications: recordMedications.trim() || undefined,
        weightKg: recordWeight ? parseFloat(recordWeight) : undefined,
        notes: recordNotes.trim() || undefined,
        reminder: reminderData
      };

      const res = await api.addMedicalRecord(activePet.id, payload);
      if (res.pet) {
        setActivePet(res.pet);
      }

      setShowAddMedicalRecord(false);
      // Reset form
      setRecordTitle('');
      setRecordType('vaccine');
      setRecordVet('');
      setRecordClinic('');
      setRecordDiagnosis('');
      setRecordTreatment('');
      setRecordMedications('');
      setRecordWeight('');
      setRecordNotes('');
      setReminderTitle('');
      setReminderDate('');
      setReminderNotes('');

      confetti({
        particleCount: 30,
        spread: 50,
        origin: { y: 0.6 },
        colors: ['#10b981', '#0ea5e9', '#f59e0b']
      });

      setActionSuccessMsg('¡Historial médico guardado y recordatorio en TodaMascota programado con éxito!');
      setTimeout(() => setActionSuccessMsg(null), 5000);

      onPetUpdated();
    } catch (err: any) {
      console.error(err);
      alert(err.message || 'Error al guardar el historial médico');
    } finally {
      setIsSubmittingMed(false);
    }
  };

  const handleToggleReminder = async (recordId: string) => {
    if (!activePet || activePet.isMemorial) return;
    try {
      const res = await api.toggleMedicalReminder(activePet.id, recordId);
      if (res.pet) {
        setActivePet(res.pet);
      }
      onPetUpdated();
    } catch (err) {
      console.error('Error al cambiar estado del recordatorio:', err);
    }
  };

  const handleDeleteRecord = async (recordId: string) => {
    if (!activePet || !window.confirm('¿Seguro que deseas eliminar este registro médico?')) return;
    try {
      const res = await api.deleteMedicalRecord(activePet.id, recordId);
      if (res.pet) {
        setActivePet(res.pet);
      }
      onPetUpdated();
    } catch (err) {
      console.error('Error al eliminar registro:', err);
    }
  };

  const getRecordTypeBadge = (type: MedicalRecordType) => {
    switch (type) {
      case 'vaccine':
        return {
          label: 'Vacuna',
          color: 'bg-emerald-50 text-emerald-700 border-emerald-200',
          icon: Syringe
        };
      case 'deworming':
        return {
          label: 'Desparasitación',
          color: 'bg-cyan-50 text-cyan-700 border-cyan-200',
          icon: ShieldCheck
        };
      case 'checkup':
        return {
          label: 'Chequeo General',
          color: 'bg-sky-50 text-sky-700 border-sky-200',
          icon: Stethoscope
        };
      case 'surgery':
        return {
          label: 'Cirugía / Procedimiento',
          color: 'bg-purple-50 text-purple-700 border-purple-200',
          icon: Activity
        };
      case 'medication':
        return {
          label: 'Medicamento / Tratamiento',
          color: 'bg-amber-50 text-amber-700 border-amber-200',
          icon: Pill
        };
      case 'dental':
        return {
          label: 'Control Dental',
          color: 'bg-indigo-50 text-indigo-700 border-indigo-200',
          icon: CheckCircle2
        };
      case 'lab':
        return {
          label: 'Análisis & Laboratorio',
          color: 'bg-rose-50 text-rose-700 border-rose-200',
          icon: FileText
        };
      default:
        return {
          label: 'Atención Médica',
          color: 'bg-slate-50 text-slate-700 border-slate-200',
          icon: Activity
        };
    }
  };

  if (!activePet) {
    return (
      <div className="bg-white rounded-2xl p-10 text-center border border-slate-200 shadow-xs space-y-4">
        <span className="text-5xl block">🐾</span>
        <h3 className="text-xl font-bold text-slate-900">
          {isRainbowDedicatedView
            ? 'No tienes mascotas registradas en el Puente del Arcoíris aún'
            : 'No tienes mascotas registradas aún'}
        </h3>
        <p className="text-sm text-slate-500 max-w-md mx-auto">
          Registra a tus compañeros peludos para guardar sus recuerdos, fotos, hitos y fechas especiales para siempre.
        </p>
        <button
          onClick={onOpenCreatePet}
          className="px-5 py-2.5 rounded-full bg-amber-500 hover:bg-amber-600 text-white font-bold text-sm shadow-md"
        >
          + Registrar Mascota
        </button>
      </div>
    );
  }

  return (
    <div id="todamascota-pet-profile-view" className="space-y-5">
      
      {/* Pet Roster Selector Tabs */}
      <div className="bg-white rounded-2xl p-2.5 border border-slate-200/80 shadow-xs flex items-center justify-between gap-2 overflow-x-auto">
        <div className="flex items-center gap-2">
          {displayPets.map((pet) => {
            const isSelected = activePet.id === pet.id;
            return (
              <button
                key={pet.id}
                id={`btn-select-pet-${pet.id}`}
                onClick={() => setActivePet(pet)}
                className={`flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs sm:text-sm font-bold transition-all whitespace-nowrap ${
                  isSelected
                    ? pet.isMemorial
                      ? 'bg-gradient-to-r from-indigo-600 to-rose-600 text-white shadow-md'
                      : 'bg-amber-500 text-white shadow-md'
                    : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                }`}
              >
                <img
                  src={pet.avatar}
                  alt={pet.name}
                  className="w-6 h-6 rounded-full object-cover ring-1 ring-white"
                />
                <span>{pet.name}</span>
                {pet.isMemorial && <span>🌈</span>}
              </button>
            );
          })}
        </div>

        <button
          onClick={onOpenCreatePet}
          className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-amber-50 text-amber-800 border border-amber-200 text-xs font-bold hover:bg-amber-100 transition-colors shrink-0"
        >
          <PlusCircle className="w-4 h-4" />
          <span>Nueva Mascota</span>
        </button>
      </div>

      {/* Main Pet Profile Header Card */}
      <div
        className={`bg-white rounded-3xl overflow-hidden border shadow-sm ${
          activePet.isMemorial
            ? 'border-indigo-200 ring-1 ring-indigo-100'
            : 'border-slate-200/80'
        }`}
      >
        {/* Cover Photo */}
        <div className="relative h-48 sm:h-64 bg-slate-800 group">
          <img
            id="pet-cover-photo-img"
            src={activePet.coverPhoto}
            alt={activePet.name}
            className="w-full h-full object-cover opacity-90 transition-opacity duration-300"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent pointer-events-none" />

          {/* Toast on Cover Update Success */}
          {coverSuccessToast && (
            <div
              id="cover-photo-success-toast"
              className="absolute top-4 left-1/2 -translate-x-1/2 z-30 px-3.5 py-1.5 sm:px-4 sm:py-2 rounded-full bg-emerald-600/95 text-white text-xs font-bold shadow-xl flex items-center gap-2 animate-in fade-in slide-in-from-top-2 backdrop-blur-md"
            >
              <CheckCircle2 className="w-4 h-4 text-emerald-200" />
              <span>{coverSuccessToast}</span>
            </div>
          )}

          {/* Button & Icon to explore and customize cover background photo */}
          <div className="absolute bottom-3 right-3 sm:bottom-4 sm:right-4 z-20 flex items-center gap-2">
            <button
              type="button"
              id="btn-explore-customize-cover"
              onClick={() => setShowCoverModal(true)}
              disabled={isUpdatingCover}
              className="flex items-center gap-2 px-3.5 py-2 rounded-2xl bg-black/60 hover:bg-black/85 text-white text-xs font-bold backdrop-blur-md border border-white/30 shadow-lg hover:shadow-xl hover:scale-105 active:scale-95 transition-all cursor-pointer group/btn"
              title="Explorar y personalizar imagen de fondo"
            >
              {isUpdatingCover ? (
                <Loader2 className="w-4 h-4 text-amber-400 animate-spin" />
              ) : (
                <Camera className="w-4 h-4 text-amber-400 group-hover/btn:scale-110 transition-transform" />
              )}
              <span className="font-semibold text-xs tracking-tight">Personalizar Fondo</span>
            </button>

            {/* Hidden file input to explore directly from device */}
            <input
              ref={coverFileInputRef}
              type="file"
              accept="image/*"
              onChange={handleCoverFileChange}
              className="hidden"
              id="cover-file-input-direct"
            />
          </div>

          {/* Memorial Rainbow Ribbon */}
          {activePet.isMemorial && (
            <div className="absolute top-4 left-4 flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-indigo-950/80 backdrop-blur-md text-white text-xs font-bold border border-indigo-400/40 shadow-lg">
              <span>🌈</span>
              <span>En el Puente del Arcoíris (Memorial Eterno)</span>
            </div>
          )}

          {/* Tribute Candle Counter Top Right */}
          {activePet.isMemorial && (
            <div className="absolute top-4 right-4 flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-amber-950/80 backdrop-blur-md text-amber-300 text-xs font-bold border border-amber-400/40 shadow-lg">
              <Flame className="w-4 h-4 fill-amber-400 animate-pulse" />
              <span>{activePet.stats.candlesCount} Velas Encendidas</span>
            </div>
          )}
        </div>

        {/* Profile Info Bar */}
        <div className="px-5 sm:px-8 pb-6 relative">
          
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 -mt-16 sm:-mt-20 mb-4">
            {/* Avatar */}
            <div className="relative inline-block">
              <img
                src={activePet.avatar}
                alt={activePet.name}
                className={`w-28 h-28 sm:w-36 sm:h-36 rounded-3xl object-cover ring-4 ${
                  activePet.isMemorial ? 'ring-indigo-400 shadow-xl' : 'ring-white shadow-lg'
                } bg-white`}
              />
              {activePet.isMemorial && (
                <div className="absolute -bottom-2 -right-2 p-1.5 rounded-2xl bg-gradient-to-r from-amber-400 to-rose-500 text-white shadow-md">
                  <Sparkles className="w-4 h-4" />
                </div>
              )}
            </div>

            {/* Quick Actions */}
            <div className="flex items-center gap-2 flex-wrap">
              {activePet.isMemorial ? (
                <button
                  id="btn-light-memorial-candle"
                  onClick={handleLightCandle}
                  className="flex items-center gap-2 px-4 py-2.5 rounded-full bg-gradient-to-r from-amber-500 via-rose-500 to-indigo-600 hover:from-amber-600 hover:to-indigo-700 text-white text-xs sm:text-sm font-bold shadow-lg transition-all cursor-pointer"
                >
                  <Flame className="w-4 h-4 fill-amber-300 animate-pulse" />
                  <span>Encender Vela de Amor 🕯️</span>
                </button>
              ) : (
                <button
                  onClick={() => setShowAddMilestone(true)}
                  className="flex items-center gap-2 px-4 py-2.5 rounded-full bg-amber-500 hover:bg-amber-600 text-white text-xs sm:text-sm font-bold shadow-md transition-all"
                >
                  <Award className="w-4 h-4" />
                  <span>+ Registrar Hito / Anécdota</span>
                </button>
              )}
            </div>
          </div>

          {/* Name & Bio */}
          <div className="space-y-3">
            <div>
              <div className="flex items-center gap-2 flex-wrap">
                <h2 className={`font-extrabold text-slate-900 ${isSenior ? 'text-3xl' : 'text-2xl sm:text-3xl'}`}>
                  {activePet.name}
                </h2>
                <span className="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-slate-100 text-slate-700">
                  {activePet.breed} • {activePet.species === 'dog' ? 'Perro 🐕' : activePet.species === 'cat' ? 'Gato 🐈' : activePet.species}
                </span>
              </div>

              {/* Life dates */}
              <p className="text-xs sm:text-sm text-slate-500 mt-1 flex items-center gap-2">
                <Calendar className="w-3.5 h-3.5" />
                <span>Nacimiento / Adopción: {activePet.birthDate}</span>
                {activePet.passingDate && (
                  <>
                    <span>•</span>
                    <span className="text-indigo-600 font-semibold">
                      Partida: {activePet.passingDate} 🌈
                    </span>
                  </>
                )}
              </p>
            </div>

            {/* Memorial Message if departed */}
            {activePet.memorialMessage && (
              <div className="p-3.5 rounded-2xl bg-indigo-50/70 border border-indigo-200/80 text-indigo-950 text-xs sm:text-sm font-medium leading-relaxed italic">
                "{activePet.memorialMessage}"
              </div>
            )}

            {/* General Bio */}
            <p className={`text-slate-700 leading-relaxed ${isSenior ? 'text-base font-medium' : 'text-sm'}`}>
              {activePet.bio}
            </p>

            {/* Personality Traits & Favorites */}
            <div className="flex flex-wrap gap-2 pt-1">
              {activePet.personalityTraits.map((trait, i) => (
                <span
                  key={i}
                  className="px-3 py-1 rounded-full text-xs font-semibold bg-amber-50 text-amber-800 border border-amber-200/60"
                >
                  ✨ {trait}
                </span>
              ))}
            </div>

            {/* Favorite things grid */}
            {activePet.favoriteThings && (
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 pt-2 text-xs">
                {activePet.favoriteThings.food && (
                  <div className="p-2.5 rounded-xl bg-slate-50 border border-slate-100">
                    <span className="text-[10px] text-slate-400 font-bold block">Comida favorita</span>
                    <span className="text-slate-800 font-semibold truncate block">
                      🥩 {activePet.favoriteThings.food}
                    </span>
                  </div>
                )}
                {activePet.favoriteThings.toy && (
                  <div className="p-2.5 rounded-xl bg-slate-50 border border-slate-100">
                    <span className="text-[10px] text-slate-400 font-bold block">Juguete preferido</span>
                    <span className="text-slate-800 font-semibold truncate block">
                      🎾 {activePet.favoriteThings.toy}
                    </span>
                  </div>
                )}
                {activePet.favoriteThings.activity && (
                  <div className="p-2.5 rounded-xl bg-slate-50 border border-slate-100">
                    <span className="text-[10px] text-slate-400 font-bold block">Paseo / Actividad</span>
                    <span className="text-slate-800 font-semibold truncate block">
                      🌊 {activePet.favoriteThings.activity}
                    </span>
                  </div>
                )}
                {activePet.favoriteThings.place && (
                  <div className="p-2.5 rounded-xl bg-slate-50 border border-slate-100">
                    <span className="text-[10px] text-slate-400 font-bold block">Lugar favorito</span>
                    <span className="text-slate-800 font-semibold truncate block">
                      🛋️ {activePet.favoriteThings.place}
                    </span>
                  </div>
                )}
              </div>
            )}

          </div>

        </div>
      </div>

      {/* Sub-tabs for Pet Profile */}
      <div className="bg-white rounded-2xl p-2 border border-slate-200/80 shadow-xs flex items-center gap-2">
        <button
          onClick={() => setActiveTab('timeline')}
          className={`flex-1 py-2 rounded-xl text-xs sm:text-sm font-bold flex items-center justify-center gap-1.5 transition-colors ${
            activeTab === 'timeline'
              ? 'bg-amber-500 text-white shadow-xs'
              : 'text-slate-600 hover:bg-slate-100'
          }`}
        >
          <Award className="w-4 h-4" />
          <span>Línea de Vida & Hitos ({activePet.milestones.length})</span>
        </button>

        {activePet.isMemorial && (
          <button
            onClick={() => setActiveTab('candles')}
            className={`flex-1 py-2 rounded-xl text-xs sm:text-sm font-bold flex items-center justify-center gap-1.5 transition-colors ${
              activeTab === 'candles'
                ? 'bg-indigo-600 text-white shadow-xs'
                : 'text-slate-600 hover:bg-slate-100'
            }`}
          >
            <Flame className="w-4 h-4" />
            <span>Muro de Velas ({activePet.stats.candlesCount})</span>
          </button>
        )}

        <button
          onClick={() => setActiveTab('health')}
          className={`flex-1 py-2 rounded-xl text-xs sm:text-sm font-bold flex items-center justify-center gap-1.5 transition-colors ${
            activeTab === 'health'
              ? 'bg-amber-500 text-white shadow-xs'
              : 'text-slate-600 hover:bg-slate-100'
          }`}
        >
          <Activity className="w-4 h-4" />
          <span>Carnet & Salud</span>
        </button>
      </div>

      {/* Tab 1: Timeline & Milestones */}
      {activeTab === 'timeline' && (
        <div className="bg-white rounded-2xl p-5 sm:p-6 border border-slate-200/80 shadow-xs space-y-4">
          <div className="flex items-center justify-between border-b border-slate-100 pb-3">
            <h3 className="text-base font-bold text-slate-900">
              Momentos Inolvidables de {activePet.name}
            </h3>
            <button
              onClick={() => setShowAddMilestone(true)}
              className="text-xs font-bold text-amber-600 hover:text-amber-700 flex items-center gap-1"
            >
              <PlusCircle className="w-4 h-4" />
              <span>Añadir Hito</span>
            </button>
          </div>

          {/* Timeline listing */}
          <div className="relative pl-6 space-y-6 before:absolute before:left-2.5 before:top-2 before:bottom-2 before:w-0.5 before:bg-amber-200">
            {activePet.milestones.map((m) => (
              <div key={m.id} className="relative group">
                <div className="absolute -left-6 top-1 w-5 h-5 rounded-full bg-amber-500 border-2 border-white flex items-center justify-center shadow-xs">
                  <Sparkles className="w-2.5 h-2.5 text-white" />
                </div>
                <div className="bg-slate-50 p-4 rounded-2xl border border-slate-200/80 group-hover:border-amber-300 transition-colors">
                  <div className="flex items-center justify-between">
                    <h4 className="text-sm font-bold text-slate-900">{m.title}</h4>
                    <span className="text-[11px] text-amber-700 font-semibold bg-amber-50 px-2 py-0.5 rounded-md">
                      {m.date}
                    </span>
                  </div>
                  <p className="text-xs sm:text-sm text-slate-600 mt-1.5 leading-relaxed">
                    {m.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Tab 2: Candle Wall */}
      {activeTab === 'candles' && activePet.isMemorial && (
        <div className="bg-gradient-to-b from-indigo-950 via-slate-900 to-indigo-950 text-white rounded-3xl p-6 shadow-xl border border-indigo-800 space-y-6">
          <div className="text-center max-w-md mx-auto space-y-2">
            <Flame className="w-8 h-8 fill-amber-400 text-amber-300 mx-auto animate-pulse" />
            <h3 className="text-xl font-bold">Muro de Velas y Condolencias</h3>
            <p className="text-xs text-slate-300">
              Deja un mensaje de amor y enciende una vela eterna para {activePet.name}.
            </p>
          </div>

          {/* Candle input form */}
          <div className="bg-white/10 backdrop-blur-md p-4 rounded-2xl border border-white/15 max-w-lg mx-auto space-y-3">
            <input
              type="text"
              value={candleMessage}
              onChange={(e) => setCandleMessage(e.target.value)}
              placeholder="Escribe unas palabras para el memorial de Max..."
              className="w-full px-4 py-2.5 bg-black/40 text-xs sm:text-sm text-white placeholder-slate-400 rounded-xl border border-white/20 outline-none focus:border-amber-400"
            />
            <button
              onClick={handleLightCandle}
              className="w-full py-2.5 rounded-xl bg-gradient-to-r from-amber-500 to-rose-500 hover:from-amber-600 hover:to-rose-600 text-white text-xs sm:text-sm font-bold shadow-lg flex items-center justify-center gap-2 cursor-pointer"
            >
              <Flame className="w-4 h-4 fill-amber-300" />
              <span>Encender Vela y Dejar Mensaje</span>
            </button>
          </div>

          {/* Candle tribute messages */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
            {candlesList.map((c, i) => (
              <div
                key={i}
                className="bg-white/5 border border-white/10 p-4 rounded-2xl flex items-start gap-3"
              >
                <div className="w-8 h-8 rounded-full bg-amber-500/20 border border-amber-400/40 flex items-center justify-center shrink-0">
                  <Flame className="w-4 h-4 fill-amber-400 text-amber-300" />
                </div>
                <div className="min-w-0">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-amber-200">{c.name}</span>
                    <span className="text-[10px] text-slate-400">{c.time}</span>
                  </div>
                  <p className="text-xs text-slate-200 mt-1 italic">"{c.text}"</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Tab 3: Health Records */}
      {activeTab === 'health' && (
        <div className="bg-white rounded-2xl p-5 sm:p-6 border border-slate-200/80 shadow-xs space-y-6">
          
          {/* Health Tab Header - Target for Focus Selector */}
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-amber-500/10 border border-amber-500/20 flex items-center justify-center text-amber-600 shrink-0">
                <Stethoscope className="w-5 h-5" />
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <h3 className="text-base font-bold text-slate-900">
                    Historial Médico & Carnet Digital
                  </h3>
                  {!activePet.isMemorial ? (
                    <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-emerald-50 text-emerald-700 border border-emerald-200 flex items-center gap-1">
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                      Mascota Activa
                    </span>
                  ) : (
                    <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-indigo-50 text-indigo-700 border border-indigo-200 flex items-center gap-1">
                      <Sparkles className="w-3 h-3 text-indigo-500" />
                      Archivo Conmemorativo
                    </span>
                  )}
                </div>
                <p className="text-xs text-slate-500">
                  {activePet.isMemorial
                    ? 'Archivo histórico de atenciones médicas resguardado en memoria eterna.'
                    : 'Vacunas, controles, cirugías y seguimientos programados con recordatorios en TodaMascota.'}
                </p>
              </div>
            </div>

            {/* ACTION ICON / BUTTON: ONLY APPEARS FOR LIVING PETS */}
            {!activePet.isMemorial ? (
              <button
                id="btn-add-medical-record"
                onClick={() => setShowAddMedicalRecord(true)}
                className="flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-600 hover:to-amber-700 text-white text-xs sm:text-sm font-bold shadow-md shadow-amber-500/20 hover:shadow-lg transition-all cursor-pointer"
                title="Añadir nuevo registro médico y programar recordatorio en TodaMascota"
              >
                <PlusCircle className="w-4 h-4" />
                <span>+ Añadir Historial Médico</span>
              </button>
            ) : (
              <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-100 text-slate-500 text-xs font-semibold border border-slate-200">
                <Shield className="w-3.5 h-3.5 text-slate-400" />
                <span>Historial cerrado (En memoria)</span>
              </div>
            )}
          </div>

          {/* Success Banner if action performed */}
          {actionSuccessMsg && (
            <div className="p-3.5 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-semibold flex items-center justify-between animate-in fade-in">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                <span>{actionSuccessMsg}</span>
              </div>
              <button
                onClick={() => setActionSuccessMsg(null)}
                className="text-emerald-700 hover:text-emerald-900 text-xs"
              >
                ✕
              </button>
            </div>
          )}

          {/* SECTION 1: SCHEDULED FOLLOW-UPS & REMINDERS IN TODAMASCOTA (ONLY FOR LIVING PETS) */}
          {!activePet.isMemorial && (
            <div className="bg-slate-50 rounded-2xl p-4 sm:p-5 border border-slate-200/80 space-y-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="p-1.5 rounded-lg bg-amber-500/20 text-amber-700">
                    <CalendarClock className="w-4 h-4" />
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-slate-900">
                      Próximos Seguimientos & Recordatorios Programados en TodaMascota
                    </h4>
                    <p className="text-[11px] text-slate-500">
                      Alertas automáticas programadas para chequeos, refuerzos y tratamientos de {activePet.name}
                    </p>
                  </div>
                </div>

                <span className="text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-amber-100 text-amber-800 border border-amber-200">
                  {(activePet.medicalRecords || []).filter((r) => r.reminder && !r.reminder.isCompleted).length}{' '}
                  pendientes
                </span>
              </div>

              {/* Reminders List */}
              {(() => {
                const reminders = (activePet.medicalRecords || []).filter((r) => r.reminder);
                if (reminders.length === 0) {
                  return (
                    <div className="p-4 rounded-xl bg-white border border-dashed border-slate-200 text-center space-y-1">
                      <p className="text-xs text-slate-600 font-medium">
                        No hay recordatorios médicos programados para {activePet.name} aún.
                      </p>
                      <p className="text-[11px] text-slate-400">
                        Haz clic en <strong>"+ Añadir Historial Médico"</strong> para registrar una vacuna o consulta y activar su fecha de seguimiento en TodaMascota.
                      </p>
                    </div>
                  );
                }

                return (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3 pt-1">
                    {reminders.map((record) => {
                      const rem = record.reminder!;
                      return (
                        <div
                          key={rem.id || record.id}
                          className={`p-3.5 rounded-xl border transition-all ${
                            rem.isCompleted
                              ? 'bg-slate-100/70 border-slate-200 opacity-75'
                              : 'bg-white border-amber-200/90 shadow-xs'
                          }`}
                        >
                          <div className="flex items-start justify-between gap-2">
                            <div className="flex items-center gap-2">
                              <span
                                className={`w-7 h-7 rounded-lg flex items-center justify-center shrink-0 ${
                                  rem.isCompleted
                                    ? 'bg-emerald-100 text-emerald-700'
                                    : 'bg-amber-100 text-amber-800'
                                }`}
                              >
                                {rem.isCompleted ? (
                                  <CheckCircle2 className="w-4 h-4" />
                                ) : (
                                  <BellRing className="w-4 h-4 animate-bounce" />
                                )}
                              </span>
                              <div>
                                <h5
                                  className={`text-xs font-bold leading-tight ${
                                    rem.isCompleted ? 'text-slate-500 line-through' : 'text-slate-900'
                                  }`}
                                >
                                  {rem.title}
                                </h5>
                                <span className="text-[10px] text-slate-500">
                                  Registro: {record.title}
                                </span>
                              </div>
                            </div>

                            <button
                              onClick={() => handleToggleReminder(record.id)}
                              className={`text-[11px] font-bold px-2 py-1 rounded-lg transition-colors cursor-pointer ${
                                rem.isCompleted
                                  ? 'bg-slate-200 text-slate-700 hover:bg-slate-300'
                                  : 'bg-amber-500 hover:bg-amber-600 text-white shadow-xs'
                              }`}
                              title={rem.isCompleted ? 'Reabrir recordatorio' : 'Marcar como completado'}
                            >
                              {rem.isCompleted ? 'Completado ✓' : 'Marcar Realizado'}
                            </button>
                          </div>

                          <div className="mt-2.5 pt-2 border-t border-slate-100 flex flex-wrap items-center justify-between gap-2 text-[11px]">
                            <div className="flex items-center gap-1.5 text-slate-700 font-semibold">
                              <Calendar className="w-3.5 h-3.5 text-amber-600" />
                              <span>
                                {rem.scheduledDate} {rem.scheduledTime ? `a las ${rem.scheduledTime}` : ''}
                              </span>
                            </div>

                            <span className="px-2 py-0.5 rounded-md bg-amber-50 text-amber-700 border border-amber-200 text-[10px] font-medium flex items-center gap-1">
                              <Bell className="w-3 h-3 text-amber-500" />
                              TodaMascota Activo
                            </span>
                          </div>

                          {rem.notes && (
                            <p className="text-[11px] text-slate-600 mt-1.5 italic bg-slate-50 p-1.5 rounded-md">
                              "{rem.notes}"
                            </p>
                          )}
                        </div>
                      );
                    })}
                  </div>
                );
              })()}
            </div>
          )}

          {/* SECTION 2: MEDICAL HISTORY TIMELINE & RECORDS */}
          <div className="space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h4 className="text-sm font-bold text-slate-900 flex items-center gap-2">
                <FileText className="w-4 h-4 text-amber-600" />
                <span>Historial Clínico Registrado ({activePet.medicalRecords?.length || 0})</span>
              </h4>

              {/* Filter by Category */}
              <div className="flex items-center gap-1 overflow-x-auto pb-1 text-xs">
                {[
                  { id: 'all', label: 'Todos' },
                  { id: 'vaccine', label: 'Vacunas' },
                  { id: 'deworming', label: 'Desparasitación' },
                  { id: 'checkup', label: 'Chequeos' },
                  { id: 'surgery', label: 'Cirugías' },
                  { id: 'medication', label: 'Tratamientos' }
                ].map((f) => (
                  <button
                    key={f.id}
                    onClick={() => setFilterMedType(f.id)}
                    className={`px-2.5 py-1 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap ${
                      filterMedType === f.id
                        ? 'bg-amber-500 text-white'
                        : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                    }`}
                  >
                    {f.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Medical Records Cards */}
            {(() => {
              const allRecords = activePet.medicalRecords || [];
              const filtered =
                filterMedType === 'all'
                  ? allRecords
                  : allRecords.filter((r) => r.type === filterMedType);

              if (filtered.length === 0) {
                return (
                  <div className="p-8 text-center bg-slate-50 rounded-2xl border border-slate-200 space-y-2">
                    <Stethoscope className="w-8 h-8 text-slate-400 mx-auto" />
                    <p className="text-xs font-semibold text-slate-700">
                      No hay registros médicos en esta categoría.
                    </p>
                    {!activePet.isMemorial && (
                      <button
                        onClick={() => setShowAddMedicalRecord(true)}
                        className="text-xs font-bold text-amber-600 hover:text-amber-700 underline"
                      >
                        + Añadir primer registro de salud
                      </button>
                    )}
                  </div>
                );
              }

              return (
                <div className="space-y-3">
                  {filtered.map((record) => {
                    const badge = getRecordTypeBadge(record.type);
                    const BadgeIcon = badge.icon;
                    return (
                      <div
                        key={record.id}
                        className="p-4 rounded-2xl bg-white border border-slate-200/90 shadow-xs hover:border-amber-300 transition-colors space-y-3"
                      >
                        <div className="flex flex-wrap items-start justify-between gap-2">
                          <div className="space-y-1">
                            <div className="flex flex-wrap items-center gap-2">
                              <span
                                className={`px-2.5 py-0.5 rounded-md text-[11px] font-bold border flex items-center gap-1 ${badge.color}`}
                              >
                                <BadgeIcon className="w-3.5 h-3.5" />
                                {badge.label}
                              </span>
                              <h4 className="text-sm font-bold text-slate-900">{record.title}</h4>
                            </div>

                            <div className="flex flex-wrap items-center gap-3 text-xs text-slate-500">
                              <span className="flex items-center gap-1">
                                <Calendar className="w-3 h-3 text-slate-400" />
                                {record.date}
                              </span>
                              {record.clinic && (
                                <span className="flex items-center gap-1">
                                  <span>🏥 {record.clinic}</span>
                                </span>
                              )}
                              {record.veterinarian && (
                                <span className="flex items-center gap-1 font-medium text-slate-700">
                                  <span>👨‍⚕️ {record.veterinarian}</span>
                                </span>
                              )}
                              {record.weightKg && (
                                <span className="px-2 py-0.5 bg-slate-100 rounded text-slate-700 font-semibold text-[11px]">
                                  ⚖️ {record.weightKg} kg
                                </span>
                              )}
                            </div>
                          </div>

                          {!activePet.isMemorial && (
                            <button
                              onClick={() => handleDeleteRecord(record.id)}
                              className="text-slate-400 hover:text-rose-500 p-1 rounded-md transition-colors"
                              title="Eliminar registro"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          )}
                        </div>

                        {/* Details */}
                        {(record.diagnosis || record.treatment || record.medications || record.notes) && (
                          <div className="bg-slate-50 p-3 rounded-xl text-xs space-y-1.5 border border-slate-100">
                            {record.diagnosis && (
                              <p className="text-slate-700">
                                <strong className="text-slate-900">Diagnóstico / Evaluación:</strong>{' '}
                                {record.diagnosis}
                              </p>
                            )}
                            {record.treatment && (
                              <p className="text-slate-700">
                                <strong className="text-slate-900">Tratamiento / Indicaciones:</strong>{' '}
                                {record.treatment}
                              </p>
                            )}
                            {record.medications && (
                              <p className="text-slate-700">
                                <strong className="text-slate-900">Medicamentos:</strong>{' '}
                                {record.medications}
                              </p>
                            )}
                            {record.notes && (
                              <p className="text-slate-600 italic">
                                <strong className="text-slate-800 not-italic">Notas:</strong> {record.notes}
                              </p>
                            )}
                          </div>
                        )}

                        {/* Attached Reminder Info */}
                        {record.reminder && (
                          <div className="flex items-center justify-between bg-amber-50/70 border border-amber-200/70 px-3 py-2 rounded-xl text-xs">
                            <div className="flex items-center gap-2">
                              <Bell className="w-3.5 h-3.5 text-amber-600" />
                              <span className="font-semibold text-amber-900">
                                Próximo Seguimiento: {record.reminder.scheduledDate}{' '}
                                {record.reminder.scheduledTime ? `(${record.reminder.scheduledTime})` : ''} —{' '}
                                <span className="font-normal text-amber-800">{record.reminder.title}</span>
                              </span>
                            </div>
                            <span
                              className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                                record.reminder.isCompleted
                                  ? 'bg-emerald-100 text-emerald-800'
                                  : 'bg-amber-200 text-amber-900'
                              }`}
                            >
                              {record.reminder.isCompleted ? '✓ Completado' : 'Recordatorio Activo'}
                            </span>
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              );
            })()}
          </div>
        </div>
      )}

      {/* Add Medical Record Modal (ONLY FOR LIVING PETS) */}
      {showAddMedicalRecord && !activePet.isMemorial && (
        <div className="fixed inset-0 z-50 bg-black/60 flex items-center justify-center p-3 sm:p-4 backdrop-blur-xs overflow-y-auto">
          <div className="bg-white rounded-2xl max-w-lg w-full p-5 sm:p-6 shadow-2xl border border-slate-200 my-8 animate-in fade-in zoom-in-95 max-h-[90vh] overflow-y-auto">
            
            {/* Modal Header */}
            <div className="flex items-center justify-between pb-3 border-b border-slate-100">
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-lg bg-amber-500/10 border border-amber-500/20 flex items-center justify-center text-amber-600">
                  <Stethoscope className="w-4 h-4" />
                </div>
                <div>
                  <h3 className="font-bold text-slate-900 text-sm sm:text-base">
                    Nuevo Historial Médico para {activePet.name}
                  </h3>
                  <p className="text-[11px] text-slate-500">
                    Registra atenciones veterinarias y programa recordatorios en TodaMascota
                  </p>
                </div>
              </div>

              <button
                onClick={() => setShowAddMedicalRecord(false)}
                className="p-1.5 text-slate-400 hover:text-slate-600 rounded-full hover:bg-slate-100 transition-colors"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Modal Form */}
            <form onSubmit={handleCreateMedicalRecord} className="mt-4 space-y-4">
              
              {/* Category Selector */}
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1.5">
                  Tipo de Atención Médica:
                </label>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-1.5 text-xs">
                  {[
                    { type: 'vaccine' as MedicalRecordType, label: 'Vacuna', icon: Syringe },
                    { type: 'deworming' as MedicalRecordType, label: 'Desparasitación', icon: ShieldCheck },
                    { type: 'checkup' as MedicalRecordType, label: 'Chequeo', icon: Stethoscope },
                    { type: 'surgery' as MedicalRecordType, label: 'Cirugía', icon: Activity },
                    { type: 'medication' as MedicalRecordType, label: 'Medicación', icon: Pill },
                    { type: 'dental' as MedicalRecordType, label: 'Dental', icon: CheckCircle2 },
                    { type: 'lab' as MedicalRecordType, label: 'Laboratorio', icon: FileText },
                    { type: 'other' as MedicalRecordType, label: 'Otro', icon: Activity }
                  ].map((cat) => {
                    const IconComponent = cat.icon;
                    const isSelected = recordType === cat.type;
                    return (
                      <button
                        type="button"
                        key={cat.type}
                        onClick={() => setRecordType(cat.type)}
                        className={`p-2 rounded-xl border text-xs font-bold flex items-center justify-center gap-1.5 transition-all ${
                          isSelected
                            ? 'bg-amber-500 text-white border-amber-600 shadow-xs'
                            : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
                        }`}
                      >
                        <IconComponent className="w-3.5 h-3.5 shrink-0" />
                        <span>{cat.label}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Title / Reason */}
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  Título / Motivo de Consulta: *
                </label>
                <input
                  type="text"
                  value={recordTitle}
                  onChange={(e) => setRecordTitle(e.target.value)}
                  placeholder="Ej: Vacuna Séxtuple Anual, Limpieza Dental, Control Digestivo..."
                  className="w-full text-xs p-2.5 bg-slate-50 border border-slate-200 rounded-xl outline-none focus:border-amber-500 focus:bg-white transition-colors"
                  required
                />
              </div>

              {/* Date & Weight */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    Fecha de Atención:
                  </label>
                  <input
                    type="date"
                    value={recordDate}
                    onChange={(e) => setRecordDate(e.target.value)}
                    className="w-full text-xs p-2.5 bg-slate-50 border border-slate-200 rounded-xl outline-none focus:border-amber-500 focus:bg-white transition-colors"
                    required
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    Peso de la Mascota (kg):
                  </label>
                  <input
                    type="number"
                    step="0.1"
                    value={recordWeight}
                    onChange={(e) => setRecordWeight(e.target.value)}
                    placeholder="Ej: 4.2"
                    className="w-full text-xs p-2.5 bg-slate-50 border border-slate-200 rounded-xl outline-none focus:border-amber-500 focus:bg-white transition-colors"
                  />
                </div>
              </div>

              {/* Clinic & Veterinarian */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    Clínica / Hospital Veterinario:
                  </label>
                  <input
                    type="text"
                    value={recordClinic}
                    onChange={(e) => setRecordClinic(e.target.value)}
                    placeholder="Ej: Clínica Veterinaria San Antón"
                    className="w-full text-xs p-2.5 bg-slate-50 border border-slate-200 rounded-xl outline-none focus:border-amber-500 focus:bg-white transition-colors"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    Veterinario(a) Tratante:
                  </label>
                  <input
                    type="text"
                    value={recordVet}
                    onChange={(e) => setRecordVet(e.target.value)}
                    placeholder="Ej: Dra. Valeria Gómez"
                    className="w-full text-xs p-2.5 bg-slate-50 border border-slate-200 rounded-xl outline-none focus:border-amber-500 focus:bg-white transition-colors"
                  />
                </div>
              </div>

              {/* Diagnosis & Treatments */}
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  Diagnóstico / Observaciones Clínicas:
                </label>
                <textarea
                  value={recordDiagnosis}
                  onChange={(e) => setRecordDiagnosis(e.target.value)}
                  placeholder="Ej: Paciente en óptimas condiciones. Frecuencia cardíaca normal, mucosa sana..."
                  rows={2}
                  className="w-full text-xs p-2.5 bg-slate-50 border border-slate-200 rounded-xl outline-none focus:border-amber-500 focus:bg-white transition-colors resize-none"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  Tratamiento, Indicaciones & Medicamentos:
                </label>
                <textarea
                  value={recordTreatment}
                  onChange={(e) => setRecordTreatment(e.target.value)}
                  placeholder="Ej: Administrada dosis de refuerzo subcutánea. Reposo durante el día..."
                  rows={2}
                  className="w-full text-xs p-2.5 bg-slate-50 border border-slate-200 rounded-xl outline-none focus:border-amber-500 focus:bg-white transition-colors resize-none"
                />
              </div>

              {/* SCHEDULED FOLLOW-UP WITH TODAMASCOTA REMINDER */}
              <div className="bg-amber-50/70 border border-amber-200 rounded-2xl p-4 space-y-3">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <BellRing className="w-4 h-4 text-amber-600" />
                    <span className="text-xs font-bold text-slate-900">
                      Seguimiento Programado con Recordatorio en TodaMascota
                    </span>
                  </div>
                  <label className="relative inline-flex items-center cursor-pointer">
                    <input
                      type="checkbox"
                      checked={hasFollowUpReminder}
                      onChange={(e) => setHasFollowUpReminder(e.target.checked)}
                      className="sr-only peer"
                    />
                    <div className="w-9 h-5 bg-slate-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-slate-300 after:border after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:bg-amber-500"></div>
                  </label>
                </div>

                {hasFollowUpReminder && (
                  <div className="space-y-3 pt-2 border-t border-amber-200/60 animate-in fade-in">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                      <div>
                        <label className="block text-[11px] font-bold text-slate-700 mb-1">
                          Fecha Programada del Seguimiento: *
                        </label>
                        <input
                          type="date"
                          value={reminderDate}
                          onChange={(e) => setReminderDate(e.target.value)}
                          className="w-full text-xs p-2 bg-white border border-amber-300 rounded-xl outline-none focus:ring-1 focus:ring-amber-500"
                          required={hasFollowUpReminder}
                        />
                      </div>

                      <div>
                        <label className="block text-[11px] font-bold text-slate-700 mb-1">
                          Hora Programada:
                        </label>
                        <input
                          type="time"
                          value={reminderTime}
                          onChange={(e) => setReminderTime(e.target.value)}
                          className="w-full text-xs p-2 bg-white border border-amber-300 rounded-xl outline-none focus:ring-1 focus:ring-amber-500"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-[11px] font-bold text-slate-700 mb-1">
                        Motivo del Recordatorio en TodaMascota:
                      </label>
                      <input
                        type="text"
                        value={reminderTitle}
                        onChange={(e) => setReminderTitle(e.target.value)}
                        placeholder={`Ej: Próximo refuerzo de ${recordTitle || 'vacuna'}, revisión o siguiente dosis`}
                        className="w-full text-xs p-2 bg-white border border-amber-300 rounded-xl outline-none focus:ring-1 focus:ring-amber-500"
                      />
                    </div>

                    <div className="flex items-center gap-2 p-2 rounded-xl bg-amber-100/60 text-[11px] text-amber-900">
                      <Bell className="w-3.5 h-3.5 text-amber-600 shrink-0" />
                      <span>
                        TodaMascota creará una notificación automática en tu campana de avisos en la fecha programada.
                      </span>
                    </div>
                  </div>
                )}
              </div>

              {/* Form Actions */}
              <div className="flex items-center justify-end gap-2 pt-2 border-t border-slate-100">
                <button
                  type="button"
                  onClick={() => setShowAddMedicalRecord(false)}
                  className="px-4 py-2 text-xs font-bold text-slate-600 hover:bg-slate-100 rounded-xl transition-colors"
                >
                  Cancelar
                </button>
                <button
                  type="submit"
                  disabled={isSubmittingMed}
                  className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-600 hover:to-amber-700 text-white text-xs font-bold shadow-md shadow-amber-500/20 flex items-center gap-1.5 cursor-pointer disabled:opacity-50"
                >
                  {isSubmittingMed ? (
                    <>
                      <Loader2 className="w-3.5 h-3.5 animate-spin" />
                      <span>Guardando...</span>
                    </>
                  ) : (
                    <>
                      <CheckCircle2 className="w-3.5 h-3.5" />
                      <span>Guardar Registro & Recordatorio</span>
                    </>
                  )}
                </button>
              </div>

            </form>
          </div>
        </div>
      )}

      {/* Add Milestone Modal */}
      {showAddMilestone && (
        <div className="fixed inset-0 z-50 bg-black/60 flex items-center justify-center p-4 backdrop-blur-xs">
          <div className="bg-white rounded-2xl max-w-md w-full p-5 shadow-2xl border border-slate-200 animate-in fade-in zoom-in-95">
            <div className="flex items-center justify-between pb-3 border-b border-slate-100">
              <h3 className="font-bold text-slate-900 text-base">Registrar Nuevo Hito</h3>
              <button
                onClick={() => setShowAddMilestone(false)}
                className="p-1 text-slate-400 hover:text-slate-600 rounded-full"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <form onSubmit={handleCreateMilestone} className="mt-4 space-y-3">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Título del recuerdo:</label>
                <input
                  type="text"
                  value={milestoneTitle}
                  onChange={(e) => setMilestoneTitle(e.target.value)}
                  placeholder="Ej: Primer día en el parque, Cumpleaños #5..."
                  className="w-full text-xs p-2.5 bg-slate-50 border border-slate-200 rounded-xl outline-none focus:border-amber-400"
                  required
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Fecha:</label>
                <input
                  type="text"
                  value={milestoneDate}
                  onChange={(e) => setMilestoneDate(e.target.value)}
                  placeholder="Ej: 15 de Octubre, 2022"
                  className="w-full text-xs p-2.5 bg-slate-50 border border-slate-200 rounded-xl outline-none focus:border-amber-400"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Descripción de la anécdota:</label>
                <textarea
                  value={milestoneDesc}
                  onChange={(e) => setMilestoneDesc(e.target.value)}
                  placeholder="Cuéntanos qué hizo que este momento fuera tan inolvidable..."
                  rows={3}
                  className="w-full text-xs p-2.5 bg-slate-50 border border-slate-200 rounded-xl outline-none focus:border-amber-400 resize-none"
                />
              </div>

              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setShowAddMilestone(false)}
                  className="px-4 py-2 text-xs font-bold text-slate-600 hover:bg-slate-100 rounded-xl"
                >
                  Cancelar
                </button>
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="px-4 py-2 rounded-xl bg-amber-500 hover:bg-amber-600 text-white text-xs font-bold shadow-md"
                >
                  {isSubmitting ? 'Guardando...' : 'Guardar Hito'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Modal to Explore & Customize Background Cover Photo */}
      {showCoverModal && (
        <div
          id="modal-customize-cover-photo"
          className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4"
        >
          <div className="bg-white w-full max-w-xl rounded-3xl p-6 shadow-2xl border border-slate-200 max-h-[90vh] overflow-y-auto space-y-5 animate-in fade-in zoom-in-95">
            {/* Header */}
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <div className="flex items-center gap-2.5">
                <div className="w-10 h-10 rounded-2xl bg-amber-100 text-amber-700 flex items-center justify-center">
                  <Camera className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-base font-bold text-slate-900">Personalizar Imagen de Fondo</h4>
                  <p className="text-xs text-slate-500">
                    Cambia la portada de {activePet.name} explorando tus archivos o eligiendo un paisaje
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setShowCoverModal(false)}
                className="w-8 h-8 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-500 flex items-center justify-center transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Current Cover Preview */}
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1.5">Fondo actual:</label>
              <div className="relative h-28 rounded-2xl overflow-hidden border border-slate-200 shadow-inner">
                <img
                  src={activePet.coverPhoto}
                  alt={activePet.name}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent flex items-end p-2.5">
                  <span className="text-[11px] font-bold text-white/90">Portada activa de {activePet.name}</span>
                </div>
              </div>
            </div>

            {/* Primary Action: Explore and upload from device */}
            <div className="p-4 rounded-2xl bg-gradient-to-br from-amber-50 to-orange-50 border border-amber-200 flex flex-col sm:flex-row items-center justify-between gap-3">
              <div className="flex items-center gap-3 text-left">
                <div className="w-10 h-10 rounded-2xl bg-amber-500 text-white flex items-center justify-center shrink-0 shadow-sm">
                  <Upload className="w-5 h-5" />
                </div>
                <div>
                  <h5 className="text-xs font-bold text-amber-950">Explorar desde tu dispositivo</h5>
                  <p className="text-[11px] text-amber-800">
                    Sube una foto especial de tu mascota o su rincón favorito (JPG, PNG)
                  </p>
                </div>
              </div>
              <button
                type="button"
                id="btn-upload-cover-device"
                onClick={() => coverFileInputRef.current?.click()}
                disabled={isUpdatingCover}
                className="px-4 py-2.5 rounded-xl bg-amber-500 hover:bg-amber-600 text-white text-xs font-bold shadow-sm hover:shadow-md hover:scale-105 active:scale-95 transition-all whitespace-nowrap cursor-pointer flex items-center gap-1.5 shrink-0"
              >
                {isUpdatingCover ? (
                  <>
                    <Loader2 className="w-3.5 h-3.5 animate-spin" />
                    <span>Guardando...</span>
                  </>
                ) : (
                  <>
                    <ImagePlus className="w-4 h-4" />
                    <span>Explorar Archivos</span>
                  </>
                )}
              </button>
            </div>

            {/* Curated Preset Backgrounds */}
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1.5">
                O elige un paisaje temático para el fondo:
              </label>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
                {PRESET_COVERS.map((preset, idx) => {
                  const isSelected = activePet.coverPhoto === preset.url;
                  return (
                    <div
                      key={`cover-preset-${idx}`}
                      onClick={() => handleUpdateCover(preset.url)}
                      className={`group relative h-24 rounded-2xl overflow-hidden cursor-pointer border-2 transition-all shadow-xs hover:shadow-md hover:scale-[1.02] ${
                        isSelected
                          ? 'border-amber-500 ring-2 ring-amber-300'
                          : 'border-slate-200 hover:border-amber-300'
                      }`}
                    >
                      <img
                        src={preset.url}
                        alt={preset.name}
                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent flex flex-col justify-end p-2 text-white">
                        <span className="text-[10px] uppercase font-bold text-amber-300 tracking-wider">
                          {preset.category}
                        </span>
                        <span className="text-xs font-bold truncate leading-tight">
                          {preset.name}
                        </span>
                      </div>
                      {isSelected && (
                        <div className="absolute top-1.5 right-1.5 w-5 h-5 rounded-full bg-amber-500 text-white flex items-center justify-center shadow-md">
                          <CheckCircle2 className="w-3.5 h-3.5" />
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Custom URL Input */}
            <div className="pt-1">
              <label className="block text-xs font-bold text-slate-700 mb-1">
                O ingresa un enlace / URL de imagen:
              </label>
              <div className="flex gap-2">
                <input
                  type="url"
                  value={coverUrlInput}
                  onChange={(e) => setCoverUrlInput(e.target.value)}
                  placeholder="https://ejemplo.com/mi-foto-de-fondo.jpg"
                  className="flex-1 text-xs p-2.5 bg-slate-50 border border-slate-200 rounded-xl outline-none focus:border-amber-400 focus:bg-white"
                />
                <button
                  type="button"
                  disabled={!coverUrlInput.trim() || isUpdatingCover}
                  onClick={() => handleUpdateCover(coverUrlInput.trim())}
                  className="px-4 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 disabled:bg-slate-200 text-white text-xs font-bold transition-all shrink-0 cursor-pointer"
                >
                  Aplicar URL
                </button>
              </div>
            </div>

            {/* Footer */}
            <div className="flex justify-end pt-2 border-t border-slate-100">
              <button
                type="button"
                onClick={() => setShowCoverModal(false)}
                className="px-4 py-2 text-xs font-bold text-slate-600 hover:bg-slate-100 rounded-xl transition-colors cursor-pointer"
              >
                Cerrar
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
};
