import React, { useState } from 'react';
import {
  Settings,
  User,
  Eye,
  Shield,
  Bell,
  Download,
  Check,
  Save,
  Moon,
  Sun,
  Flame,
  Sparkles
} from 'lucide-react';
import { UserProfile } from '../types';
import { api } from '../lib/api';

interface SettingsViewProps {
  currentUser: UserProfile | null;
  onUserUpdated: () => void;
}

export const SettingsView: React.FC<SettingsViewProps> = ({ currentUser, onUserUpdated }) => {
  const [name, setName] = useState(currentUser?.name || '');
  const [bio, setBio] = useState(currentUser?.bio || '');
  const [location, setLocation] = useState(currentUser?.location || '');
  const [seniorMode, setSeniorMode] = useState(currentUser?.settings.seniorMode ?? false);
  const [fontSize, setFontSize] = useState<'normal' | 'large' | 'extra-large'>(
    currentUser?.settings.fontSize || 'normal'
  );
  const [theme, setTheme] = useState<'light' | 'dark' | 'warm'>(
    currentUser?.settings.theme || 'light'
  );
  const [notifyCandles, setNotifyCandles] = useState(
    currentUser?.settings.notifyCandles ?? true
  );
  const [notifyComments, setNotifyComments] = useState(
    currentUser?.settings.notifyComments ?? true
  );
  const [privacyLevel, setPrivacyLevel] = useState(
    currentUser?.settings.privacyLevel || 'public'
  );

  const [savedSuccess, setSavedSuccess] = useState(false);
  const [isSaving, setIsSaving] = useState(false);

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSaving(true);
    try {
      await api.updateUser({
        name,
        bio,
        location,
        settings: {
          theme,
          seniorMode,
          fontSize,
          autoPlayMedia: true,
          notifyCandles,
          notifyComments,
          privacyLevel: privacyLevel as any
        }
      });
      setSavedSuccess(true);
      setTimeout(() => setSavedSuccess(false), 3000);
      onUserUpdated();
    } catch (err) {
      console.error(err);
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <div id="todamascota-settings-view" className="space-y-6 max-w-3xl mx-auto">
      
      {/* Header */}
      <div className="bg-white rounded-2xl p-5 border border-slate-200/80 shadow-xs flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-slate-100 flex items-center justify-center text-slate-700">
            <Settings className="w-5 h-5" />
          </div>
          <div>
            <h2 className="text-lg font-bold text-slate-900">Ajustes & Preferencias de Cuenta</h2>
            <p className="text-xs text-slate-500">
              Personaliza tu perfil, tamaño de letra, modo adulto mayor y privacidad
            </p>
          </div>
        </div>

        {savedSuccess && (
          <span className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-emerald-100 text-emerald-800 text-xs font-bold animate-in fade-in">
            <Check className="w-3.5 h-3.5" />
            <span>¡Guardado con éxito!</span>
          </span>
        )}
      </div>

      <form onSubmit={handleSave} className="space-y-5">
        
        {/* Section 1: Senior & Accessibility Options */}
        <div className="bg-white rounded-2xl p-5 sm:p-6 border border-amber-200 shadow-xs space-y-4">
          <div className="flex items-center gap-2 text-amber-900 font-bold text-sm">
            <Eye className="w-4 h-4 text-amber-600" />
            <h3>Accesibilidad & Modo Lectura Fácil (Adultos Mayores)</h3>
          </div>

          <p className="text-xs text-slate-600 leading-relaxed">
            Optimiza la visualización de TodaMascota con botones grandes, textos de alto contraste y una navegación clara sin distracciones.
          </p>

          <div className="space-y-3 pt-1">
            <label className="flex items-center justify-between p-3.5 rounded-xl bg-amber-50/60 border border-amber-200/80 cursor-pointer">
              <div>
                <span className="text-sm font-bold text-slate-900 block">
                  Activar Modo Adulto Mayor / Lectura Fácil
                </span>
                <span className="text-xs text-slate-500">
                  Aumenta el tamaño tipográfico y maximiza el contraste de todos los textos.
                </span>
              </div>
              <input
                type="checkbox"
                checked={seniorMode}
                onChange={(e) => setSeniorMode(e.target.checked)}
                className="w-5 h-5 accent-amber-600 rounded"
              />
            </label>

            {/* Font Size Chooser */}
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1.5">
                Tamaño del Texto General:
              </label>
              <div className="grid grid-cols-3 gap-2 text-center text-xs font-bold">
                {[
                  { id: 'normal', label: 'Normal (15px)' },
                  { id: 'large', label: 'Grande (17px)' },
                  { id: 'extra-large', label: 'Extra Grande (20px)' }
                ].map((size) => (
                  <button
                    key={size.id}
                    type="button"
                    onClick={() => setFontSize(size.id as any)}
                    className={`p-2.5 rounded-xl border transition-all ${
                      fontSize === size.id
                        ? 'bg-amber-500 text-white border-amber-600 shadow-xs'
                        : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
                    }`}
                  >
                    {size.label}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Section 2: User Profile Info */}
        <div className="bg-white rounded-2xl p-5 sm:p-6 border border-slate-200/80 shadow-xs space-y-4">
          <div className="flex items-center gap-2 text-slate-900 font-bold text-sm">
            <User className="w-4 h-4 text-slate-600" />
            <h3>Datos del Perfil</h3>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">Nombre Completo:</label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full text-xs sm:text-sm p-2.5 bg-slate-50 border border-slate-200 rounded-xl outline-none focus:border-amber-400"
                required
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">Ubicación / Ciudad:</label>
              <input
                type="text"
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                placeholder="Ej: Madrid, España"
                className="w-full text-xs sm:text-sm p-2.5 bg-slate-50 border border-slate-200 rounded-xl outline-none focus:border-amber-400"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">Biografía:</label>
            <textarea
              value={bio}
              onChange={(e) => setBio(e.target.value)}
              rows={3}
              className="w-full text-xs sm:text-sm p-2.5 bg-slate-50 border border-slate-200 rounded-xl outline-none focus:border-amber-400 resize-none"
            />
          </div>
        </div>

        {/* Section 3: Privacy & Notifications */}
        <div className="bg-white rounded-2xl p-5 sm:p-6 border border-slate-200/80 shadow-xs space-y-4">
          <div className="flex items-center gap-2 text-slate-900 font-bold text-sm">
            <Shield className="w-4 h-4 text-slate-600" />
            <h3>Privacidad & Notificaciones</h3>
          </div>

          <div className="space-y-3">
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">
                Visibilidad de mis recuerdos y memoriales:
              </label>
              <select
                value={privacyLevel}
                onChange={(e) => setPrivacyLevel(e.target.value as any)}
                className="w-full text-xs sm:text-sm p-2.5 bg-slate-50 border border-slate-200 rounded-xl outline-none"
              >
                <option value="public">Público (Toda la comunidad TodaMascota puede ver y encender velas)</option>
                <option value="friends">Solo Amigos y Contactos</option>
                <option value="private">Privado (Solo para mi familia)</option>
              </select>
            </div>

            <div className="pt-2 space-y-2">
              <label className="flex items-center justify-between p-3 rounded-xl bg-slate-50 border border-slate-200 cursor-pointer">
                <span className="text-xs font-semibold text-slate-800">
                  Notificarme cuando alguien encienda una vela para mis mascotas 🕯️
                </span>
                <input
                  type="checkbox"
                  checked={notifyCandles}
                  onChange={(e) => setNotifyCandles(e.target.checked)}
                  className="w-4 h-4 accent-amber-600 rounded"
                />
              </label>

              <label className="flex items-center justify-between p-3 rounded-xl bg-slate-50 border border-slate-200 cursor-pointer">
                <span className="text-xs font-semibold text-slate-800">
                  Notificarme comentarios y condolencias
                </span>
                <input
                  type="checkbox"
                  checked={notifyComments}
                  onChange={(e) => setNotifyComments(e.target.checked)}
                  className="w-4 h-4 accent-amber-600 rounded"
                />
              </label>
            </div>
          </div>
        </div>

        {/* Save Button */}
        <div className="flex justify-end pt-2">
          <button
            type="submit"
            id="btn-save-settings"
            disabled={isSaving}
            className="flex items-center gap-2 px-6 py-3 rounded-full bg-amber-500 hover:bg-amber-600 text-white font-bold text-xs sm:text-sm shadow-md transition-all cursor-pointer"
          >
            <Save className="w-4 h-4" />
            <span>{isSaving ? 'Guardando...' : 'Guardar Todos los Cambios'}</span>
          </button>
        </div>

      </form>
    </div>
  );
};
