import React, { useState, useEffect } from 'react';
import {
  Server,
  Database,
  Layers,
  ShieldCheck,
  Cpu,
  Activity,
  Globe,
  HardDrive,
  Cloud,
  CheckCircle2,
  Lock,
  Zap,
  Terminal,
  FileCode
} from 'lucide-react';
import { api } from '../lib/api';

export const ArchitectureView: React.FC = () => {
  const [archData, setArchData] = useState<any>(null);
  const [activeTab, setActiveTab] = useState<'overview' | 'c4' | 'database' | 'scalability' | 'api'>('overview');
  const [healthStatus, setHealthStatus] = useState<any>(null);

  useEffect(() => {
    loadArchitecture();
    checkHealth();
  }, []);

  const loadArchitecture = async () => {
    try {
      const data = await api.getArchitectureDoc();
      setArchData(data);
    } catch (err) {
      console.error(err);
    }
  };

  const checkHealth = async () => {
    try {
      const res = await fetch('/api/health');
      const json = await res.json();
      setHealthStatus(json);
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div id="todamascota-architecture-view" className="space-y-6">
      
      {/* Top Banner */}
      <div className="bg-gradient-to-r from-slate-900 via-indigo-950 to-slate-900 text-white rounded-3xl p-6 sm:p-8 shadow-xl border border-indigo-900/60 relative overflow-hidden">
        <div className="relative z-10 max-w-2xl space-y-2">
          <div className="flex items-center gap-2 text-cyan-400 text-xs font-bold uppercase tracking-widest">
            <Server className="w-4 h-4" />
            <span>Documento de Arquitectura Técnica de Software • Nivel Senior (15+ Años Exp.)</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight font-['Outfit']">
            Arquitectura de Sistema Escalable TodaMascota
          </h2>
          <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
            Diseño integral de alta concurrencia para más de 10 millones de usuarios activos, persistencia políglota, tubería de eventos en tiempo real para velas virtuales y cumplimiento estricto de privacidad.
          </p>

          {healthStatus && (
            <div className="pt-2 flex items-center gap-3 text-xs">
              <span className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-950/80 text-emerald-300 border border-emerald-500/40 font-semibold">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
                <span>Backend Activo: {healthStatus.service}</span>
              </span>
              <span className="text-slate-400">P95: &lt;45ms • Disponibilidad: 99.99%</span>
            </div>
          )}
        </div>
      </div>

      {/* Tab Navigation */}
      <div className="bg-white rounded-2xl p-2 border border-slate-200/80 shadow-xs flex items-center gap-1.5 overflow-x-auto">
        {[
          { id: 'overview', label: '1. Pilares del Sistema', icon: Layers },
          { id: 'c4', label: '2. Diagrama C4 & Topología', icon: Globe },
          { id: 'database', label: '3. Esquema DB & Persistencia', icon: Database },
          { id: 'scalability', label: '4. Escalabilidad de Velas & CDN', icon: Zap },
          { id: 'api', label: '5. APIs REST & Seguridad', icon: Terminal }
        ].map((tab) => {
          const Icon = tab.icon;
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as any)}
              className={`flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs sm:text-sm font-bold whitespace-nowrap transition-all ${
                isActive
                  ? 'bg-slate-900 text-white shadow-xs'
                  : 'text-slate-600 hover:bg-slate-100'
              }`}
            >
              <Icon className="w-4 h-4 text-cyan-400" />
              <span>{tab.label}</span>
            </button>
          );
        })}
      </div>

      {/* Tab 1: Pillars */}
      {activeTab === 'overview' && (
        <div className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {(archData?.pillars || []).map((pillar: any, idx: number) => (
              <div
                key={idx}
                className="bg-white rounded-2xl p-5 border border-slate-200/80 shadow-xs space-y-3"
              >
                <div className="flex items-center justify-between">
                  <h3 className="font-bold text-slate-900 text-sm sm:text-base">
                    {pillar.name}
                  </h3>
                  <span className="text-[10px] font-bold text-indigo-700 bg-indigo-50 px-2 py-0.5 rounded-full">
                    SLA: {pillar.sla}
                  </span>
                </div>

                <p className="text-xs text-slate-600 leading-relaxed">
                  {pillar.description}
                </p>

                <div className="pt-2 flex flex-wrap gap-1.5">
                  {pillar.technologies.map((tech: string, i: number) => (
                    <span
                      key={i}
                      className="text-[10px] font-semibold text-slate-700 bg-slate-100 px-2 py-0.5 rounded-md border border-slate-200"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Tab 2: C4 Topology */}
      {activeTab === 'c4' && (
        <div className="bg-white rounded-2xl p-6 border border-slate-200/80 shadow-xs space-y-6">
          <div>
            <h3 className="text-base font-bold text-slate-900">Modelo C4 (Contexto, Contenedores, Componentes)</h3>
            <p className="text-xs text-slate-500 mt-0.5">
              Desglose jerárquico de límites arquitectónicos e interfaces de comunicación
            </p>
          </div>

          <div className="space-y-4">
            {(archData?.c4Model || []).map((c: any, i: number) => (
              <div key={i} className="p-4 rounded-2xl bg-slate-50 border border-slate-200 space-y-2">
                <div className="flex items-center justify-between">
                  <h4 className="text-xs sm:text-sm font-bold text-indigo-900 uppercase tracking-wider">
                    {c.layer}
                  </h4>
                </div>
                <div className="flex flex-wrap gap-2">
                  {c.components.map((comp: string, j: number) => (
                    <span
                      key={j}
                      className="text-xs font-semibold bg-white text-slate-800 px-3 py-1 rounded-lg border border-slate-200 shadow-2xs"
                    >
                      🧱 {comp}
                    </span>
                  ))}
                </div>
                <p className="text-xs text-slate-600 italic mt-1">
                  <strong>Decisión técnica:</strong> {c.rationale}
                </p>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Tab 3: Database & Persistence */}
      {activeTab === 'database' && (
        <div className="bg-white rounded-2xl p-6 border border-slate-200/80 shadow-xs space-y-6">
          <div>
            <h3 className="text-base font-bold text-slate-900">Persistencia Políglota & Esquema Relacional</h3>
            <p className="text-xs text-slate-500 mt-0.5">
              PostgreSQL (Cloud SQL) para consistencia ACID + Redis Cluster para métricas de velas ultrarrápidas
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs font-mono">
            
            {/* Table: Users */}
            <div className="p-4 rounded-2xl bg-slate-900 text-slate-200 border border-slate-800 space-y-2">
              <div className="text-cyan-400 font-bold border-b border-slate-700 pb-1">
                TABLE: users (Primary Store)
              </div>
              <p className="text-slate-400">id UUID PRIMARY KEY DEFAULT gen_random_uuid()</p>
              <p className="text-slate-400">email VARCHAR(255) UNIQUE NOT NULL</p>
              <p className="text-slate-400">name VARCHAR(120) NOT NULL</p>
              <p className="text-slate-400">settings_json JSONB (Senior mode, theme)</p>
              <p className="text-slate-400">created_at TIMESTAMPTZ DEFAULT NOW()</p>
              <p className="text-amber-400 text-[11px] font-sans">Index: idx_users_email (BTREE)</p>
            </div>

            {/* Table: Pets */}
            <div className="p-4 rounded-2xl bg-slate-900 text-slate-200 border border-slate-800 space-y-2">
              <div className="text-cyan-400 font-bold border-b border-slate-700 pb-1">
                TABLE: pets (Core Entity)
              </div>
              <p className="text-slate-400">id UUID PRIMARY KEY</p>
              <p className="text-slate-400">user_id UUID REFERENCES users(id) ON DELETE CASCADE</p>
              <p className="text-slate-400">name VARCHAR(100) NOT NULL</p>
              <p className="text-slate-400">species VARCHAR(50), breed VARCHAR(100)</p>
              <p className="text-slate-400">is_memorial BOOLEAN DEFAULT FALSE</p>
              <p className="text-slate-400">birth_date DATE, passing_date DATE</p>
              <p className="text-amber-400 text-[11px] font-sans">Index: idx_pets_user_memorial (COMPOSITE)</p>
            </div>

            {/* Table: Posts */}
            <div className="p-4 rounded-2xl bg-slate-900 text-slate-200 border border-slate-800 space-y-2">
              <div className="text-cyan-400 font-bold border-b border-slate-700 pb-1">
                TABLE: posts (Feed Partitioned by Year/Month)
              </div>
              <p className="text-slate-400">id UUID PRIMARY KEY</p>
              <p className="text-slate-400">author_id UUID REFERENCES users(id)</p>
              <p className="text-slate-400">pet_id UUID REFERENCES pets(id)</p>
              <p className="text-slate-400">content TEXT, media_urls TEXT[]</p>
              <p className="text-slate-400">candle_counter BIGINT DEFAULT 0</p>
              <p className="text-amber-400 text-[11px] font-sans">Index: idx_posts_author_timestamp (BRIN / BTREE)</p>
            </div>

            {/* Table: Candle Events */}
            <div className="p-4 rounded-2xl bg-slate-900 text-slate-200 border border-slate-800 space-y-2">
              <div className="text-cyan-400 font-bold border-b border-slate-700 pb-1">
                CACHE & STREAMS: Redis HyperLogLog + Candle Log
              </div>
              <p className="text-emerald-400">KEY: pet:candle:count:{`{pet_id}`} (Redis Atomic INCR)</p>
              <p className="text-emerald-400">STREAM: events:candle:tribute (Kafka / PubSub)</p>
              <p className="text-slate-400">Write-Back Strategy: Batch asynchronous flush to PostgreSQL every 5 seconds</p>
            </div>

          </div>
        </div>
      )}

      {/* Tab 4: Scalability & CDN */}
      {activeTab === 'scalability' && (
        <div className="bg-white rounded-2xl p-6 border border-slate-200/80 shadow-xs space-y-6">
          <div>
            <h3 className="text-base font-bold text-slate-900">Estrategia de Concurrencia & Resiliencia Global</h3>
            <p className="text-xs text-slate-500 mt-0.5">
              Manejo de picos virales de velas conmemorativas y distribución global de imágenes
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="p-4 rounded-2xl bg-amber-50 border border-amber-200 space-y-2">
              <div className="flex items-center gap-2 text-amber-900 font-bold text-sm">
                <Zap className="w-4 h-4 text-amber-600" />
                <h4>Picos de Velas (50k+ req/s)</h4>
              </div>
              <p className="text-xs text-slate-700 leading-relaxed">
                Uso de Redis in-memory atomic increments con deduplicación por IP/UserID y posterior persistencia asíncrona mediante colas de mensajes.
              </p>
            </div>

            <div className="p-4 rounded-2xl bg-blue-50 border border-blue-200 space-y-2">
              <div className="flex items-center gap-2 text-blue-900 font-bold text-sm">
                <Cloud className="w-4 h-4 text-blue-600" />
                <h4>CDN Multi-Región</h4>
              </div>
              <p className="text-xs text-slate-700 leading-relaxed">
                Todas las fotos y álbumes de recuerdos se procesan en pipelines WebP/AVIF con compresión inteligente y se distribuyen en Cloud CDN Edge.
              </p>
            </div>

            <div className="p-4 rounded-2xl bg-emerald-50 border border-emerald-200 space-y-2">
              <div className="flex items-center gap-2 text-emerald-900 font-bold text-sm">
                <ShieldCheck className="w-4 h-4 text-emerald-600" />
                <h4>Zero-Downtime DR</h4>
              </div>
              <p className="text-xs text-slate-700 leading-relaxed">
                Replicación multirregional síncrona en PostgreSQL, failover automático en menos de 30 segundos y backups inmutables en frío.
              </p>
            </div>
          </div>
        </div>
      )}

      {/* Tab 5: API Specification */}
      {activeTab === 'api' && (
        <div className="bg-white rounded-2xl p-6 border border-slate-200/80 shadow-xs space-y-4">
          <div>
            <h3 className="text-base font-bold text-slate-900">Catálogo de Endpoints REST & Microservicios</h3>
            <p className="text-xs text-slate-500 mt-0.5">
              Endpoints principales expuestos por el backend de TodaMascota
            </p>
          </div>

          <div className="divide-y divide-slate-100 text-xs font-mono">
            {[
              { method: 'GET', path: '/api/posts', desc: 'Obtiene feed filtrado (todos, memorial, aventuras, salud)' },
              { method: 'POST', path: '/api/posts', desc: 'Crea nuevo recuerdo con etiquetado de mascota y fotos' },
              { method: 'POST', path: '/api/posts/:id/react', desc: 'Registra reacciones (huella, amor, arcoíris, abrazo)' },
              { method: 'POST', path: '/api/pets/:id/candle', desc: 'Enciende vela virtual con incremento atómico' },
              { method: 'POST', path: '/api/ai/memorial-tribute', desc: 'Genera homenaje/elegía con Gemini AI y fallback' },
              { method: 'GET', path: '/api/conversations', desc: 'Mensajería directa cifrada entre tutores de mascotas' }
            ].map((ep, idx) => (
              <div key={idx} className="py-2.5 flex items-center justify-between gap-3">
                <div className="flex items-center gap-2">
                  <span
                    className={`px-2 py-0.5 rounded-md font-bold text-[10px] ${
                      ep.method === 'GET' ? 'bg-blue-100 text-blue-800' : 'bg-emerald-100 text-emerald-800'
                    }`}
                  >
                    {ep.method}
                  </span>
                  <span className="font-bold text-slate-800">{ep.path}</span>
                </div>
                <span className="text-slate-500 font-sans text-[11px]">{ep.desc}</span>
              </div>
            ))}
          </div>
        </div>
      )}

    </div>
  );
};
