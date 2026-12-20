import React, { useState } from 'react';
import {
  BookOpen,
  Printer,
  Sparkles,
  Heart,
  Calendar,
  Flame,
  Download,
  Share2,
  Award
} from 'lucide-react';
import { Pet, UserProfile } from '../types';

interface MemoryBookViewProps {
  pets: Pet[];
  currentUser: UserProfile | null;
}

export const MemoryBookView: React.FC<MemoryBookViewProps> = ({ pets, currentUser }) => {
  const [selectedPetId, setSelectedPetId] = useState<string>(pets[0]?.id || '');
  const selectedPet = pets.find((p) => p.id === selectedPetId) || pets[0];

  const handlePrint = () => {
    window.print();
  };

  if (!selectedPet) {
    return (
      <div className="bg-white rounded-2xl p-8 text-center border border-slate-200 shadow-xs">
        <p className="text-slate-500 text-sm">Registra una mascota para generar su libro de recuerdos.</p>
      </div>
    );
  }

  return (
    <div id="todamascota-memory-book-view" className="space-y-6">
      
      {/* Header controls */}
      <div className="bg-white rounded-2xl p-4 sm:p-5 border border-slate-200/80 shadow-xs flex flex-col sm:flex-row items-center justify-between gap-4 print:hidden">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-purple-100 flex items-center justify-center text-purple-700">
            <BookOpen className="w-5 h-5" />
          </div>
          <div>
            <h2 className="text-lg font-bold text-slate-900">
              Libro de Recuerdos Digital & Cápsula del Tiempo
            </h2>
            <p className="text-xs text-slate-500">
              Genera y exporta un álbum conmemorativo imprimible de la vida de tu mascota
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2 w-full sm:w-auto">
          <select
            value={selectedPetId}
            onChange={(e) => setSelectedPetId(e.target.value)}
            className="flex-1 sm:flex-initial text-xs font-semibold px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl outline-none"
          >
            {pets.map((p) => (
              <option key={p.id} value={p.id}>
                {p.name} {p.isMemorial ? '🌈' : ''}
              </option>
            ))}
          </select>

          <button
            id="btn-print-memory-book"
            onClick={handlePrint}
            className="flex items-center gap-1.5 px-4 py-2 rounded-xl bg-purple-600 hover:bg-purple-700 text-white text-xs font-bold shadow-md transition-all cursor-pointer"
          >
            <Printer className="w-4 h-4" />
            <span>Imprimir / Guardar PDF</span>
          </button>
        </div>
      </div>

      {/* The Printable Memorial Book Canvas */}
      <div className="bg-amber-50/40 rounded-3xl p-6 sm:p-12 border border-amber-200/60 shadow-lg max-w-3xl mx-auto space-y-10 print:bg-white print:border-none print:p-0 print:shadow-none">
        
        {/* Book Cover */}
        <div className="text-center space-y-4 pb-8 border-b-2 border-amber-200/80">
          <div className="inline-flex items-center gap-2 px-4 py-1 rounded-full bg-amber-100/80 text-amber-900 text-xs font-bold tracking-widest uppercase">
            <Sparkles className="w-3.5 h-3.5 text-amber-600" />
            <span>Álbum Conmemorativo TodaMascota</span>
          </div>

          <h1 className="text-3xl sm:text-5xl font-extrabold text-slate-900 font-['Outfit'] tracking-tight">
            El Libro de Recuerdos de {selectedPet.name}
          </h1>

          <p className="text-sm sm:text-base text-slate-600 font-['Lora'] italic">
            "Una vida llena de alegría, lealtad y amor incondicional"
          </p>

          <div className="relative max-w-sm mx-auto aspect-square rounded-3xl overflow-hidden shadow-xl ring-4 ring-amber-300/80 mt-4">
            <img
              src={selectedPet.avatar}
              alt={selectedPet.name}
              className="w-full h-full object-cover"
            />
          </div>

          <div className="text-xs sm:text-sm font-semibold text-slate-500 pt-2">
            <span>{selectedPet.breed} • {selectedPet.birthDate}</span>
            {selectedPet.passingDate && <span> - {selectedPet.passingDate} 🌈</span>}
          </div>
        </div>

        {/* Chapter 1: Bio & Dedication */}
        <div className="space-y-4 bg-white/80 backdrop-blur-xs p-6 sm:p-8 rounded-2xl border border-amber-100 shadow-xs">
          <div className="flex items-center gap-2 text-amber-800 font-bold text-sm uppercase tracking-wider">
            <span>Capítulo I</span>
            <span>•</span>
            <span>Semblanza & Personalidad</span>
          </div>

          <p className="text-sm sm:text-base text-slate-800 leading-relaxed font-['Lora']">
            {selectedPet.bio}
          </p>

          {selectedPet.memorialMessage && (
            <div className="p-4 rounded-xl bg-indigo-50/80 border border-indigo-200 text-indigo-950 text-xs sm:text-sm italic">
              "{selectedPet.memorialMessage}"
            </div>
          )}

          {/* Traits & Favorites */}
          <div className="pt-2">
            <h4 className="text-xs font-bold text-slate-700 mb-2">Lo que más le hacía feliz:</h4>
            <div className="grid grid-cols-2 gap-3 text-xs">
              <div className="p-3 bg-amber-50/60 rounded-xl">
                <span className="font-bold text-amber-900 block">🥩 Comida favorita</span>
                <span className="text-slate-700">{selectedPet.favoriteThings?.food || 'Premios especiales'}</span>
              </div>
              <div className="p-3 bg-amber-50/60 rounded-xl">
                <span className="font-bold text-amber-900 block">🎾 Juguete del alma</span>
                <span className="text-slate-700">{selectedPet.favoriteThings?.toy || 'Pelotita'}</span>
              </div>
              <div className="p-3 bg-amber-50/60 rounded-xl">
                <span className="font-bold text-amber-900 block">🌊 Paseo favorito</span>
                <span className="text-slate-700">{selectedPet.favoriteThings?.activity || 'Caminatas al sol'}</span>
              </div>
              <div className="p-3 bg-amber-50/60 rounded-xl">
                <span className="font-bold text-amber-900 block">🛋️ Su rincón seguro</span>
                <span className="text-slate-700">{selectedPet.favoriteThings?.place || 'Al lado de la familia'}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Chapter 2: Life Milestones Timeline */}
        <div className="space-y-4 bg-white/80 backdrop-blur-xs p-6 sm:p-8 rounded-2xl border border-amber-100 shadow-xs">
          <div className="flex items-center gap-2 text-amber-800 font-bold text-sm uppercase tracking-wider">
            <span>Capítulo II</span>
            <span>•</span>
            <span>Hitos & Recuerdos Inolvidables</span>
          </div>

          <div className="space-y-4 pt-2">
            {selectedPet.milestones.map((m) => (
              <div key={m.id} className="p-3.5 bg-amber-50/40 rounded-xl border border-amber-200/50">
                <div className="flex items-center justify-between">
                  <span className="font-bold text-sm text-slate-900">{m.title}</span>
                  <span className="text-xs font-semibold text-amber-800 bg-amber-100 px-2 py-0.5 rounded-md">
                    {m.date}
                  </span>
                </div>
                <p className="text-xs sm:text-sm text-slate-700 mt-1 leading-relaxed font-['Lora']">
                  {m.description}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Chapter 3: Memorial Legacy (if memorial) */}
        {selectedPet.isMemorial && (
          <div className="space-y-4 bg-gradient-to-br from-indigo-950 via-slate-900 to-indigo-950 text-white p-6 sm:p-8 rounded-2xl shadow-md">
            <div className="flex items-center gap-2 text-amber-300 font-bold text-sm uppercase tracking-wider">
              <Flame className="w-4 h-4 fill-amber-300" />
              <span>Capítulo III • Homenaje en el Puente del Arcoíris</span>
            </div>

            <p className="text-xs sm:text-sm text-slate-200 leading-relaxed font-['Lora'] italic">
              "No te fuiste del todo, ahora vives en cada brisa suave, en el calor del sol y en el amor incondicional que dejaste sembrado para siempre."
            </p>

            <div className="pt-2 flex items-center justify-between text-xs text-amber-200 border-t border-white/10">
              <span>🕯️ {selectedPet.stats.candlesCount} Velas virtuales encendidas</span>
              <span>Guardado en TodaMascota Cloud Memorial</span>
            </div>
          </div>
        )}

        {/* Book Signature Footer */}
        <div className="text-center pt-6 border-t border-amber-200/60 text-xs text-slate-500">
          <p className="font-bold text-slate-700">Custodiado por: {currentUser?.name}</p>
          <p className="mt-1">TodaMascota Digital Preservation Network • Generado el {new Date().toLocaleDateString('es-ES')}</p>
        </div>

      </div>

    </div>
  );
};
