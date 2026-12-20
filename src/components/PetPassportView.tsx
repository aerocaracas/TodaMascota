import React, { useState, useRef, useEffect } from 'react';
import {
  Globe,
  Plane,
  Compass,
  Sparkles,
  MapPin,
  Camera,
  Award,
  CheckCircle2,
  Share2,
  Download,
  PlusCircle,
  Search,
  Filter,
  Loader2,
  Heart,
  ChevronRight,
  Stamp,
  FileText,
  ShieldCheck,
  RefreshCw,
  Sparkle,
  MessageSquare
} from 'lucide-react';
import confetti from 'canvas-confetti';
import { Pet, UserProfile, PassportStamp } from '../types';
import { api } from '../lib/api';

export interface LandmarkItem {
  id: string;
  country: string;
  countryCode: string;
  flag: string;
  city: string;
  landmarkName: string;
  description: string;
  imageUrl: string;
  category: 'Monumentos' | 'Naturaleza' | 'Maravillas' | 'Cultura';
}

export const ICONIC_LANDMARKS: LandmarkItem[] = [
  // 🇫🇷 Francia
  {
    id: 'fr-eiffel',
    country: 'Francia',
    countryCode: 'FR',
    flag: '🇫🇷',
    city: 'París',
    landmarkName: 'Torre Eiffel',
    description: 'El símbolo más romántico e icónico de Francia a orillas del río Sena.',
    imageUrl: 'https://images.unsplash.com/photo-1511739001486-6bfe10ce785f?w=1000&auto=format&fit=crop&q=80',
    category: 'Monumentos'
  },
  {
    id: 'fr-louvre',
    country: 'Francia',
    countryCode: 'FR',
    flag: '🇫🇷',
    city: 'París',
    landmarkName: 'Museo del Louvre',
    description: 'La célebre pirámide de cristal y el museo de arte más grande del mundo.',
    imageUrl: 'https://images.unsplash.com/photo-1499856871958-5b9627545d1a?w=1000&auto=format&fit=crop&q=80',
    category: 'Cultura'
  },
  {
    id: 'fr-mont-saint-michel',
    country: 'Francia',
    countryCode: 'FR',
    flag: '🇫🇷',
    city: 'Normandía',
    landmarkName: 'Mont Saint-Michel',
    description: 'Majestuosa abadía medieval sobre una isla rocosa rodeada de marea.',
    imageUrl: 'https://images.unsplash.com/photo-1589708233008-0115049b422a?w=1000&auto=format&fit=crop&q=80',
    category: 'Maravillas'
  },

  // 🇯🇵 Japón
  {
    id: 'jp-fuji',
    country: 'Japón',
    countryCode: 'JP',
    flag: '🇯🇵',
    city: 'Shizuoka',
    landmarkName: 'Monte Fuji',
    description: 'El volcán sagrado nevado, la cima más alta e inspiradora de Japón.',
    imageUrl: 'https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?w=1000&auto=format&fit=crop&q=80',
    category: 'Naturaleza'
  },
  {
    id: 'jp-tokyo-sakura',
    country: 'Japón',
    countryCode: 'JP',
    flag: '🇯🇵',
    city: 'Tokio',
    landmarkName: 'Cerezos en Flor (Sakura)',
    description: 'Los mágicos jardines de cerezos en flor durante la primavera japonesa.',
    imageUrl: 'https://images.unsplash.com/photo-1522383225653-ed111181a951?w=1000&auto=format&fit=crop&q=80',
    category: 'Naturaleza'
  },
  {
    id: 'jp-miyajima',
    country: 'Japón',
    countryCode: 'JP',
    flag: '🇯🇵',
    city: 'Miyajima',
    landmarkName: 'Torii Flotante de Itsukushima',
    description: 'El pórtico sagrado shinto que flota sobre el mar al atardecer.',
    imageUrl: 'https://images.unsplash.com/photo-1503899036084-c55cdd92da26?w=1000&auto=format&fit=crop&q=80',
    category: 'Cultura'
  },

  // 🇮🇹 Italia
  {
    id: 'it-colosseum',
    country: 'Italia',
    countryCode: 'IT',
    flag: '🇮🇹',
    city: 'Roma',
    landmarkName: 'Coliseo Romano',
    description: 'El imponente anfiteatro de la Roma Antigua, joya de la humanidad.',
    imageUrl: 'https://images.unsplash.com/photo-1552832230-c0197dd311b5?w=1000&auto=format&fit=crop&q=80',
    category: 'Monumentos'
  },
  {
    id: 'it-venice',
    country: 'Italia',
    countryCode: 'IT',
    flag: '🇮🇹',
    city: 'Venecia',
    landmarkName: 'Canales & Góndolas de Venecia',
    description: 'Navegación poética por los románticos canales y puentes venecianos.',
    imageUrl: 'https://images.unsplash.com/photo-1514890547357-a9ee288728e0?w=1000&auto=format&fit=crop&q=80',
    category: 'Cultura'
  },
  {
    id: 'it-pisa',
    country: 'Italia',
    countryCode: 'IT',
    flag: '🇮🇹',
    city: 'Pisa',
    landmarkName: 'Torre Inclinada de Pisa',
    description: 'El campanario más famoso y fotografiado del mundo por su célebre inclinación.',
    imageUrl: 'https://images.unsplash.com/photo-1543429776-2782fc8e1acd?w=1000&auto=format&fit=crop&q=80',
    category: 'Monumentos'
  },

  // 🇲🇽 México
  {
    id: 'mx-chichen',
    country: 'México',
    countryCode: 'MX',
    flag: '🇲🇽',
    city: 'Yucatán',
    landmarkName: 'Chichén Itzá',
    description: 'La gran pirámide maya de Kukulcán, Maravilla del Mundo Moderno.',
    imageUrl: 'https://images.unsplash.com/photo-1518638150340-f706e86654de?w=1000&auto=format&fit=crop&q=80',
    category: 'Maravillas'
  },
  {
    id: 'mx-bellasartes',
    country: 'México',
    countryCode: 'MX',
    flag: '🇲🇽',
    city: 'Ciudad de México',
    landmarkName: 'Palacio de Bellas Artes',
    description: 'Mármol blanco deslumbrante y cúpula de bronce en el centro histórico.',
    imageUrl: 'https://images.unsplash.com/photo-1585464231875-d9ef1f5ad396?w=1000&auto=format&fit=crop&q=80',
    category: 'Cultura'
  },
  {
    id: 'mx-cabo',
    country: 'México',
    countryCode: 'MX',
    flag: '🇲🇽',
    city: 'Los Cabos',
    landmarkName: 'El Arco de Cabo San Lucas',
    description: 'Espectacular formación rocosa natural donde se unen el Mar de Cortés y el Pacífico.',
    imageUrl: 'https://images.unsplash.com/photo-1512813195386-6cf811ad3542?w=1000&auto=format&fit=crop&q=80',
    category: 'Naturaleza'
  },

  // 🇪🇸 España
  {
    id: 'es-sagrada-familia',
    country: 'España',
    countryCode: 'ES',
    flag: '🇪🇸',
    city: 'Barcelona',
    landmarkName: 'La Sagrada Familia',
    description: 'La obra maestra del arquitecto Antoni Gaudí, templo único en el planeta.',
    imageUrl: 'https://images.unsplash.com/photo-1583772289965-0ef4b207a9d0?w=1000&auto=format&fit=crop&q=80',
    category: 'Monumentos'
  },
  {
    id: 'es-alhambra',
    country: 'España',
    countryCode: 'ES',
    flag: '🇪🇸',
    city: 'Granada',
    landmarkName: 'La Alhambra',
    description: 'Majestuosa ciudad palatina andalusí rodeada de bosques y la Sierra Nevada.',
    imageUrl: 'https://images.unsplash.com/photo-1568849676085-51415703900f?w=1000&auto=format&fit=crop&q=80',
    category: 'Cultura'
  },
  {
    id: 'es-plaza-mayor',
    country: 'España',
    countryCode: 'ES',
    flag: '🇪🇸',
    city: 'Madrid',
    landmarkName: 'Plaza Mayor de Madrid',
    description: 'El corazón palpitante de Madrid rodeado de soportales, balcones e historia.',
    imageUrl: 'https://images.unsplash.com/photo-1539037116277-4db20889f2d4?w=1000&auto=format&fit=crop&q=80',
    category: 'Cultura'
  },

  // 🇺🇸 Estados Unidos
  {
    id: 'us-statue-liberty',
    country: 'Estados Unidos',
    countryCode: 'US',
    flag: '🇺🇸',
    city: 'Nueva York',
    landmarkName: 'Estatua de la Libertad',
    description: 'El faro mundial de libertad en la bahía del puerto de Nueva York.',
    imageUrl: 'https://images.unsplash.com/photo-1605130284535-11dd9ede6523?w=1000&auto=format&fit=crop&q=80',
    category: 'Monumentos'
  },
  {
    id: 'us-golden-gate',
    country: 'Estados Unidos',
    countryCode: 'US',
    flag: '🇺🇸',
    city: 'San Francisco',
    landmarkName: 'Puente Golden Gate',
    description: 'El icónico puente colgante de color rojo bermellón entre la niebla marina.',
    imageUrl: 'https://images.unsplash.com/photo-1506146332389-18140dc7b2fb?w=1000&auto=format&fit=crop&q=80',
    category: 'Monumentos'
  },
  {
    id: 'us-grand-canyon',
    country: 'Estados Unidos',
    countryCode: 'US',
    flag: '🇺🇸',
    city: 'Arizona',
    landmarkName: 'Gran Cañón del Colorado',
    description: 'Impresionante desfiladero tallado por el río Colorado durante millones de años.',
    imageUrl: 'https://images.unsplash.com/photo-1474044159687-1ee9f3a51722?w=1000&auto=format&fit=crop&q=80',
    category: 'Naturaleza'
  },

  // 🇬🇧 Reino Unido
  {
    id: 'uk-big-ben',
    country: 'Reino Unido',
    countryCode: 'GB',
    flag: '🇬🇧',
    city: 'Londres',
    landmarkName: 'Big Ben & Palacio de Westminster',
    description: 'La gran torre del reloj británica junto a las aguas del río Támesis.',
    imageUrl: 'https://images.unsplash.com/photo-1529655683826-aba9b3e77383?w=1000&auto=format&fit=crop&q=80',
    category: 'Monumentos'
  },
  {
    id: 'uk-edinburgh-castle',
    country: 'Reino Unido',
    countryCode: 'GB',
    flag: '🇬🇧',
    city: 'Edimburgo',
    landmarkName: 'Castillo de Edimburgo',
    description: 'Antigua fortaleza escocesa erigida sobre la roca de un volcán extinto.',
    imageUrl: 'https://images.unsplash.com/photo-1506377247377-2a5b3b417ebb?w=1000&auto=format&fit=crop&q=80',
    category: 'Maravillas'
  },

  // 🇪🇬 Egipto
  {
    id: 'eg-pyramids',
    country: 'Egipto',
    countryCode: 'EG',
    flag: '🇪🇬',
    city: 'El Cairo',
    landmarkName: 'Pirámides de Guiza',
    description: 'Las milenarias pirámides de Keops y la Esfinge en el desierto egipcio.',
    imageUrl: 'https://images.unsplash.com/photo-1503177119275-0aa32b3a9368?w=1000&auto=format&fit=crop&q=80',
    category: 'Maravillas'
  },

  // 🇵🇪 Perú
  {
    id: 'pe-machu-picchu',
    country: 'Perú',
    countryCode: 'PE',
    flag: '🇵🇪',
    city: 'Cusco',
    landmarkName: 'Machu Picchu',
    description: 'La legendaria ciudadela inca oculta entre las nubes de los Andes peruanos.',
    imageUrl: 'https://images.unsplash.com/photo-1526392060635-9d6019884377?w=1000&auto=format&fit=crop&q=80',
    category: 'Maravillas'
  },

  // 🇧🇷 Brasil
  {
    id: 'br-christ',
    country: 'Brasil',
    countryCode: 'BR',
    flag: '🇧🇷',
    city: 'Río de Janeiro',
    landmarkName: 'Cristo Redentor',
    description: 'La monumental estatua en la cima del Corcovado velando por la bahía carioca.',
    imageUrl: 'https://images.unsplash.com/photo-1483729558449-99ef09a8c325?w=1000&auto=format&fit=crop&q=80',
    category: 'Monumentos'
  },

  // 🇨🇭 Suiza
  {
    id: 'ch-alps',
    country: 'Suiza',
    countryCode: 'CH',
    flag: '🇨🇭',
    city: 'Zermatt',
    landmarkName: 'Los Alpes Suizos (Matterhorn)',
    description: 'Picos nevados alpinos, prados verdes y la silueta inconfundible del Matterhorn.',
    imageUrl: 'https://images.unsplash.com/photo-1530122037265-a5f1f91d3b99?w=1000&auto=format&fit=crop&q=80',
    category: 'Naturaleza'
  },

  // 🇮🇳 India
  {
    id: 'in-taj-mahal',
    country: 'India',
    countryCode: 'IN',
    flag: '🇮🇳',
    city: 'Agra',
    landmarkName: 'Taj Mahal',
    description: 'El mausoelo de mármol blanco más deslumbrante del mundo, poema de amor eterno.',
    imageUrl: 'https://images.unsplash.com/photo-1564507592333-c60657eea523?w=1000&auto=format&fit=crop&q=80',
    category: 'Maravillas'
  }
];

export const TRAVEL_STYLES = [
  { id: 'realistic', name: 'Fotografía Realista HD 📸', desc: 'Acabado fotográfico nítido' },
  { id: 'vintage', name: 'Postal Vintage 1970 ✉️', desc: 'Estilo retro analógico con grano' },
  { id: 'watercolor', name: 'Acuarela Artística 🎨', desc: 'Pinceladas poéticas y coloridas' },
  { id: 'night', name: 'Noche Mágica & Luces 🎆', desc: 'Iluminación nocturna brillante' },
  { id: 'adventure', name: 'Expedición Aventura 🏔️', desc: 'Tono explorador y campo' }
];

interface PetPassportViewProps {
  currentUser: UserProfile | null;
  pets: Pet[];
  onPetUpdated: () => void;
  onNavigateToFeed?: () => void;
}

export const PetPassportView: React.FC<PetPassportViewProps> = ({
  currentUser,
  pets,
  onPetUpdated,
  onNavigateToFeed
}) => {
  const [selectedPetId, setSelectedPetId] = useState<string>(pets[0]?.id || '');
  const [selectedCountryFilter, setSelectedCountryFilter] = useState<string>('all');
  const [selectedCategoryFilter, setSelectedCategoryFilter] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');

  // Travel Generator State
  const [selectedLandmark, setSelectedLandmark] = useState<LandmarkItem | null>(null);
  const [customDestinationName, setCustomDestinationName] = useState<string>('');
  const [customCountryName, setCustomCountryName] = useState<string>('');
  const [customCityName, setCustomCityName] = useState<string>('');
  const [selectedStyle, setSelectedStyle] = useState<string>('realistic');

  // Modal & Generation
  const [isGenerating, setIsGenerating] = useState<boolean>(false);
  const [generationResult, setGenerationResult] = useState<{
    photoUrl: string;
    travelStory: string;
    visaNumber: string;
  } | null>(null);
  const [isSaving, setIsSaving] = useState<boolean>(false);
  const [showGeneratorModal, setShowGeneratorModal] = useState<boolean>(false);
  const [toastMsg, setToastMsg] = useState<string | null>(null);

  const canvasRef = useRef<HTMLCanvasElement>(null);

  const activePet = pets.find((p) => p.id === selectedPetId) || pets[0];

  useEffect(() => {
    if (!selectedPetId && pets.length > 0) {
      setSelectedPetId(pets[0].id);
    }
  }, [pets, selectedPetId]);

  // Unique countries list
  const countries = Array.from(new Set(ICONIC_LANDMARKS.map((l) => l.country)));

  // Filtered Landmarks
  const filteredLandmarks = ICONIC_LANDMARKS.filter((item) => {
    const matchesCountry = selectedCountryFilter === 'all' || item.country === selectedCountryFilter;
    const matchesCategory = selectedCategoryFilter === 'all' || item.category === selectedCategoryFilter;
    const matchesSearch =
      !searchQuery.trim() ||
      item.landmarkName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.city.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.country.toLowerCase().includes(searchQuery.toLowerCase());

    return matchesCountry && matchesCategory && matchesSearch;
  });

  // Open Travel Generator Modal for a landmark
  const handleSelectLandmark = (landmark: LandmarkItem) => {
    setSelectedLandmark(landmark);
    setGenerationResult(null);
    setShowGeneratorModal(true);
  };

  // Open Custom Destination Generator
  const handleOpenCustomDestination = () => {
    setSelectedLandmark(null);
    setCustomDestinationName('');
    setCustomCountryName('');
    setCustomCityName('');
    setGenerationResult(null);
    setShowGeneratorModal(true);
  };

  // Generate Passport Travel Photo with Gemini AI
  const handleGenerateTravel = async () => {
    if (!activePet) return;

    setIsGenerating(true);
    setGenerationResult(null);

    const targetLandmarkName = selectedLandmark
      ? selectedLandmark.landmarkName
      : customDestinationName.trim() || 'Lugar Increíble';
    const targetCountry = selectedLandmark ? selectedLandmark.country : customCountryName.trim() || 'Mundo';
    const targetCity = selectedLandmark ? selectedLandmark.city : customCityName.trim() || 'Viaje';
    const landmarkImageUrl = selectedLandmark
      ? selectedLandmark.imageUrl
      : 'https://images.unsplash.com/photo-1488646953014-85cb44e25828?w=1000&auto=format&fit=crop&q=80';

    try {
      const res = await api.generatePassportAI({
        petName: activePet.name,
        species: activePet.species,
        breed: activePet.breed,
        country: targetCountry,
        landmarkName: targetLandmarkName,
        city: targetCity,
        style: selectedStyle,
        landmarkImageUrl
      });

      setGenerationResult({
        photoUrl: res.photoUrl,
        travelStory: res.travelStory,
        visaNumber: res.visaNumber
      });

      // Render Composite Canvas Badge
      setTimeout(() => renderCompositeCanvas(landmarkImageUrl, res.travelStory, targetCountry, targetLandmarkName), 200);

      confetti({
        particleCount: 40,
        spread: 70,
        origin: { y: 0.4 },
        colors: ['#f59e0b', '#3b82f6', '#ec4899', '#10b981']
      });
    } catch (err: any) {
      console.error('Error generating passport travel:', err);
      alert('Ocurrió un error al generar la experiencia de viaje: ' + (err.message || 'Error del servidor'));
    } finally {
      setIsGenerating(false);
    }
  };

  // Render High Quality Canvas Composite
  const renderCompositeCanvas = (bgUrl: string, storyText: string, countryName: string, landmark: string) => {
    const canvas = canvasRef.current;
    if (!canvas || !activePet) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    canvas.width = 1000;
    canvas.height = 1000;

    const bgImg = new Image();
    bgImg.crossOrigin = 'anonymous';
    bgImg.src = bgUrl;

    bgImg.onload = () => {
      // Draw background landmark
      ctx.drawImage(bgImg, 0, 0, 1000, 1000);

      // Vignette / Overlay gradient
      const grad = ctx.createLinearGradient(0, 0, 0, 1000);
      grad.addColorStop(0, 'rgba(0,0,0,0.3)');
      grad.addColorStop(0.6, 'rgba(0,0,0,0.1)');
      grad.addColorStop(1, 'rgba(0,0,0,0.85)');
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, 1000, 1000);

      // Passport Header Bar
      ctx.fillStyle = 'rgba(15, 23, 42, 0.85)';
      ctx.fillRect(30, 30, 940, 90);
      ctx.fillStyle = '#f59e0b';
      ctx.font = 'bold 32px sans-serif';
      ctx.fillText(`PASAPORTE OFICIAL DE VIAJE • ${countryName.toUpperCase()}`, 60, 75);

      ctx.fillStyle = '#ffffff';
      ctx.font = 'bold 22px sans-serif';
      ctx.fillText(`Viajero: ${activePet.name} (${activePet.breed || activePet.species})`, 60, 105);

      // Pet Avatar Circle Frame (Bottom Left)
      const avatarImg = new Image();
      avatarImg.crossOrigin = 'anonymous';
      avatarImg.src = activePet.avatar;

      avatarImg.onload = () => {
        ctx.save();
        ctx.beginPath();
        ctx.arc(150, 830, 100, 0, Math.PI * 2, true);
        ctx.closePath();
        ctx.clip();
        ctx.drawImage(avatarImg, 50, 730, 200, 200);
        ctx.restore();

        // Circle Gold Border
        ctx.lineWidth = 8;
        ctx.strokeStyle = '#f59e0b';
        ctx.beginPath();
        ctx.arc(150, 830, 100, 0, Math.PI * 2, true);
        ctx.stroke();

        // Stamp Seal (Top Right)
        ctx.save();
        ctx.translate(820, 160);
        ctx.rotate((-12 * Math.PI) / 180);
        ctx.fillStyle = 'rgba(225, 29, 72, 0.85)';
        ctx.beginPath();
        ctx.arc(0, 0, 85, 0, Math.PI * 2);
        ctx.fill();
        ctx.lineWidth = 4;
        ctx.strokeStyle = '#ffffff';
        ctx.stroke();

        ctx.fillStyle = '#ffffff';
        ctx.textAlign = 'center';
        ctx.font = 'bold 18px sans-serif';
        ctx.fillText('TODAMASCOTA VISA', 0, -20);
        ctx.font = 'bold 14px sans-serif';
        ctx.fillText(landmark.toUpperCase().slice(0, 18), 0, 5);
        ctx.fillText(new Date().getFullYear().toString(), 0, 30);
        ctx.restore();

        // Story Text Box (Bottom Right)
        ctx.fillStyle = 'rgba(255, 255, 255, 0.92)';
        ctx.roundRect ? ctx.roundRect(280, 750, 680, 180, 24) : ctx.fillRect(280, 750, 680, 180);
        ctx.fill();

        ctx.fillStyle = '#0f172a';
        ctx.font = 'bold 24px sans-serif';
        ctx.textAlign = 'left';
        ctx.fillText(`📍 ${landmark} • ${countryName}`, 310, 795);

        ctx.fillStyle = '#334155';
        ctx.font = 'italic 19px sans-serif';

        // Wrap story text lines
        const words = storyText.split(' ');
        let line = '';
        let y = 835;
        for (let n = 0; n < words.length; n++) {
          const testLine = line + words[n] + ' ';
          const metrics = ctx.measureText(testLine);
          if (metrics.width > 620 && n > 0) {
            ctx.fillText(line, 310, y);
            line = words[n] + ' ';
            y += 28;
            if (y > 900) break;
          } else {
            line = testLine;
          }
        }
        ctx.fillText(line, 310, y);
      };
    };
  };

  // Save Stamp to Pet's Passport
  const handleSavePassportStamp = async () => {
    if (!activePet || !generationResult) return;

    setIsSaving(true);
    const targetLandmarkName = selectedLandmark
      ? selectedLandmark.landmarkName
      : customDestinationName.trim() || 'Lugar Increíble';
    const targetCountry = selectedLandmark ? selectedLandmark.country : customCountryName.trim() || 'Mundo';
    const targetCity = selectedLandmark ? selectedLandmark.city : customCityName.trim() || 'Viaje';
    const flag = selectedLandmark ? selectedLandmark.flag : '🌍';
    const countryCode = selectedLandmark ? selectedLandmark.countryCode : 'XX';

    try {
      await api.addPassportStamp(activePet.id, {
        country: targetCountry,
        countryCode,
        flag,
        landmarkName: targetLandmarkName,
        city: targetCity,
        photoUrl: generationResult.photoUrl,
        style: selectedStyle,
        visaNumber: generationResult.visaNumber,
        travelStory: generationResult.travelStory
      });

      setToastMsg(`¡Sello de ${targetLandmarkName} registrado en el Pasaporte de ${activePet.name}! 🛂✈️`);
      setTimeout(() => setToastMsg(null), 4500);

      setShowGeneratorModal(false);
      onPetUpdated();
    } catch (err: any) {
      console.error('Error saving stamp:', err);
      alert('Error al guardar en el pasaporte: ' + (err.message || 'Error del servidor'));
    } finally {
      setIsSaving(false);
    }
  };

  // Download Composite Photo
  const handleDownloadPhoto = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const imageUri = canvas.toDataURL('image/jpeg', 0.95);
    const link = document.createElement('a');
    link.download = `Pasaporte_${activePet.name}_${selectedLandmark?.landmarkName || 'Viaje'}.jpg`;
    link.href = imageUri;
    link.click();
  };

  // Count unique countries visited
  const stamps = activePet?.passportStamps || [];
  const uniqueCountriesCount = new Set(stamps.map((s) => s.country)).size;

  return (
    <div id="todamascota-pet-passport-view" className="space-y-6 max-w-7xl mx-auto pb-12">
      {/* Toast Notification */}
      {toastMsg && (
        <div className="fixed top-20 left-1/2 -translate-x-1/2 z-50 px-5 py-3 rounded-full bg-slate-900/95 text-white text-xs sm:text-sm font-bold shadow-2xl border border-amber-400 flex items-center gap-2.5 animate-in fade-in slide-in-from-top-3 backdrop-blur-md">
          <Sparkles className="w-4 h-4 text-amber-400 animate-pulse" />
          <span>{toastMsg}</span>
        </div>
      )}

      {/* Header Banner */}
      <div className="relative rounded-3xl bg-gradient-to-r from-amber-950 via-slate-900 to-indigo-950 text-white p-6 sm:p-8 shadow-xl overflow-hidden border border-amber-500/20">
        <div className="absolute top-0 right-0 w-96 h-96 bg-amber-500/10 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute -bottom-10 -left-10 w-80 h-80 bg-indigo-500/10 rounded-full blur-3xl pointer-events-none" />

        <div className="relative z-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="space-y-2 max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/20 border border-amber-400/30 text-amber-300 text-xs font-bold uppercase tracking-wider">
              <Globe className="w-3.5 h-3.5 animate-spin-slow" />
              <span>TodaMascota World • Pasaporte de Mascotas</span>
            </div>
            <h1 className="text-2xl sm:text-4xl font-extrabold tracking-tight text-white leading-tight">
              Pasaporte Internacional & Fotos del Mundo ✈️
            </h1>
            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
              Genera imágenes de tu mascota posando en los monumentos y lugares más emblemáticos del planeta. Colecciona sellos de visado oficial y guarda sus recuerdos viajeros para siempre.
            </p>
          </div>

          <button
            type="button"
            id="btn-custom-destination-travel"
            onClick={handleOpenCustomDestination}
            className="px-5 py-3.5 rounded-2xl bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-slate-950 text-xs sm:text-sm font-extrabold shadow-lg hover:shadow-xl hover:scale-105 active:scale-95 transition-all flex items-center gap-2.5 cursor-pointer shrink-0"
          >
            <Plane className="w-5 h-5 text-slate-950" />
            <span>Viajar a Lugar Personalizado</span>
          </button>
        </div>
      </div>

      {/* Pet Switcher & Passport Card */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left: Active Pet Passport Booklet */}
        <div className="lg:col-col-span-5 lg:col-span-5 space-y-4">
          <div className="bg-white rounded-3xl p-5 border border-slate-200 shadow-sm space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-bold text-slate-800 flex items-center gap-2">
                <Stamp className="w-4 h-4 text-amber-500" />
                <span>Seleccionar Mascota Viajera</span>
              </h3>
              <span className="text-xs text-slate-400 font-medium">{pets.length} Registradas</span>
            </div>

            {/* Pet Roster Pills */}
            <div className="flex items-center gap-2.5 overflow-x-auto pb-1 scrollbar-none">
              {pets.map((p) => {
                const isSelected = p.id === activePet?.id;
                return (
                  <button
                    key={p.id}
                    onClick={() => setSelectedPetId(p.id)}
                    className={`flex items-center gap-2 px-3 py-2 rounded-2xl border transition-all cursor-pointer whitespace-nowrap shrink-0 ${
                      isSelected
                        ? 'bg-amber-500 text-white border-amber-500 font-bold shadow-sm'
                        : 'bg-slate-50 hover:bg-slate-100 text-slate-700 border-slate-200'
                    }`}
                  >
                    <img
                      src={p.avatar}
                      alt={p.name}
                      className="w-7 h-7 rounded-full object-cover ring-1 ring-white"
                    />
                    <span className="text-xs">{p.name}</span>
                  </button>
                );
              })}
            </div>

            {/* Official Passport Card Spec */}
            {activePet && (
              <div className="relative rounded-2xl bg-gradient-to-br from-slate-900 via-indigo-950 to-slate-900 text-white p-5 shadow-xl border border-amber-400/40 overflow-hidden space-y-4">
                {/* Gold Crest Ribbon */}
                <div className="flex items-center justify-between border-b border-white/10 pb-3">
                  <div className="flex items-center gap-2">
                    <div className="w-8 h-8 rounded-full bg-amber-500/20 text-amber-400 flex items-center justify-center border border-amber-400/40">
                      <ShieldCheck className="w-4 h-4" />
                    </div>
                    <div>
                      <h4 className="text-xs font-black tracking-widest uppercase text-amber-300">
                        PASAPORTE TODAMASCOTA WORLD
                      </h4>
                      <p className="text-[10px] text-slate-400">PASSPORT / PASSEPORT</p>
                    </div>
                  </div>
                  <span className="text-[10px] font-mono px-2 py-0.5 rounded-md bg-amber-400/20 text-amber-300 border border-amber-400/30 font-bold">
                    TM-2026-INT
                  </span>
                </div>

                {/* Main Pet Data & Photo */}
                <div className="flex items-center gap-4">
                  <div className="relative">
                    <img
                      src={activePet.avatar}
                      alt={activePet.name}
                      className="w-20 h-20 sm:w-24 sm:h-24 rounded-2xl object-cover ring-2 ring-amber-400/80 shadow-md"
                    />
                    <div className="absolute -bottom-2 -right-2 px-2 py-0.5 rounded-full bg-amber-500 text-slate-950 text-[10px] font-black shadow-md flex items-center gap-1">
                      <Award className="w-3 h-3" />
                      <span>OFICIAL</span>
                    </div>
                  </div>

                  <div className="flex-1 min-w-0 space-y-1">
                    <h2 className="text-lg font-black text-white truncate leading-tight">
                      {activePet.name}
                    </h2>
                    <p className="text-xs text-amber-300/90 font-medium truncate">
                      Especie: {activePet.species === 'dog' ? 'Canino' : activePet.species === 'cat' ? 'Felino' : activePet.species}
                    </p>
                    <p className="text-[11px] text-slate-300 truncate">Raza: {activePet.breed || 'Mascota'}</p>
                    <p className="text-[10px] text-slate-400 font-mono">
                      Nº: TM-PASSPORT-{activePet.id.toUpperCase().slice(0, 8)}
                    </p>
                  </div>
                </div>

                {/* Passport Travel Stats */}
                <div className="grid grid-cols-3 gap-2 pt-2 border-t border-white/10 text-center">
                  <div className="p-2 rounded-xl bg-white/5 border border-white/5">
                    <span className="block text-sm font-extrabold text-amber-400">
                      {uniqueCountriesCount}
                    </span>
                    <span className="text-[10px] text-slate-400">Países</span>
                  </div>
                  <div className="p-2 rounded-xl bg-white/5 border border-white/5">
                    <span className="block text-sm font-extrabold text-emerald-400">
                      {stamps.length}
                    </span>
                    <span className="text-[10px] text-slate-400">Sellos Visados</span>
                  </div>
                  <div className="p-2 rounded-xl bg-white/5 border border-white/5">
                    <span className="block text-sm font-extrabold text-sky-400">Eterno</span>
                    <span className="text-[10px] text-slate-400">Vigencia</span>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Stamp Book Gallery */}
          <div className="bg-white rounded-3xl p-5 border border-slate-200 shadow-sm space-y-3">
            <div className="flex items-center justify-between">
              <h4 className="text-xs font-bold text-slate-800 uppercase tracking-wider flex items-center gap-1.5">
                <Stamp className="w-4 h-4 text-amber-500" />
                <span>Colección de Sellos ({stamps.length})</span>
              </h4>
            </div>

            {stamps.length === 0 ? (
              <div className="text-center py-8 px-4 bg-slate-50 rounded-2xl border border-dashed border-slate-200 space-y-2">
                <Globe className="w-8 h-8 text-slate-300 mx-auto" />
                <p className="text-xs font-bold text-slate-700">Aún no tiene sellos de viaje</p>
                <p className="text-[11px] text-slate-400 max-w-xs mx-auto">
                  Selecciona uno de los lugares icónicos del mundo a continuación para estampar la primera aventura de {activePet?.name}.
                </p>
              </div>
            ) : (
              <div className="grid grid-cols-2 gap-2.5 max-h-80 overflow-y-auto pr-1">
                {stamps.map((stamp) => (
                  <div
                    key={stamp.id}
                    className="group relative rounded-2xl overflow-hidden border border-slate-200 bg-slate-900 shadow-xs hover:shadow-md transition-all cursor-pointer"
                  >
                    <img
                      src={stamp.photoUrl}
                      alt={stamp.landmarkName}
                      className="w-full h-24 object-cover opacity-80 group-hover:scale-105 transition-transform duration-300"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent p-2 flex flex-col justify-between">
                      <div className="flex justify-between items-start">
                        <span className="text-xs">{stamp.flag}</span>
                        <span className="text-[9px] font-mono px-1.5 py-0.5 rounded bg-amber-500/90 text-slate-950 font-bold">
                          {stamp.countryCode}
                        </span>
                      </div>
                      <div>
                        <p className="text-[11px] font-bold text-white truncate leading-tight">
                          {stamp.landmarkName}
                        </p>
                        <p className="text-[9px] text-amber-300 truncate">{stamp.city}, {stamp.country}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Right: Iconic Landmarks Catalogue by Countries */}
        <div className="lg:col-span-7 space-y-4">
          <div className="bg-white rounded-3xl p-5 border border-slate-200 shadow-sm space-y-4">
            {/* Section Header */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-100 pb-3">
              <div>
                <h3 className="text-base font-bold text-slate-900 flex items-center gap-2">
                  <Compass className="w-5 h-5 text-amber-500" />
                  <span>Sugerencias de Lugares Icónicos por País</span>
                </h3>
                <p className="text-xs text-slate-500">
                  Elige un destino para transportar a tu mascota y generar su foto de viaje
                </p>
              </div>
              <span className="text-xs font-semibold px-2.5 py-1 rounded-full bg-amber-100 text-amber-800 self-start sm:self-auto">
                {filteredLandmarks.length} Lugares Disponibles
              </span>
            </div>

            {/* Filters & Search */}
            <div className="space-y-3">
              {/* Search Bar */}
              <div className="relative">
                <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Buscar monumento, ciudad o país (ej: París, Torre Eiffel, México)..."
                  className="w-full pl-10 pr-4 py-2.5 bg-slate-50 border border-slate-200 rounded-2xl text-xs outline-none focus:border-amber-400 focus:bg-white transition-all"
                />
              </div>

              {/* Country Filter Chips */}
              <div className="flex items-center gap-2 overflow-x-auto pb-1 scrollbar-none">
                <button
                  type="button"
                  onClick={() => setSelectedCountryFilter('all')}
                  className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer whitespace-nowrap shrink-0 ${
                    selectedCountryFilter === 'all'
                      ? 'bg-slate-900 text-white shadow-xs'
                      : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                  }`}
                >
                  🌐 Todos los Países
                </button>
                {countries.map((c) => {
                  const landmark = ICONIC_LANDMARKS.find((l) => l.country === c);
                  const isSelected = selectedCountryFilter === c;
                  return (
                    <button
                      key={c}
                      type="button"
                      onClick={() => setSelectedCountryFilter(c)}
                      className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer whitespace-nowrap shrink-0 ${
                        isSelected
                          ? 'bg-amber-500 text-white shadow-xs'
                          : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                      }`}
                    >
                      <span>{landmark?.flag}</span>
                      <span>{c}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Landmarks Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 max-h-[600px] overflow-y-auto pr-1">
              {filteredLandmarks.map((landmark) => (
                <div
                  key={landmark.id}
                  className="group rounded-2xl border border-slate-200 overflow-hidden bg-white shadow-xs hover:shadow-md transition-all flex flex-col justify-between"
                >
                  <div className="relative h-40 overflow-hidden">
                    <img
                      src={landmark.imageUrl}
                      alt={landmark.landmarkName}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
                    <div className="absolute top-2.5 left-2.5 flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-black/60 backdrop-blur-md text-white text-[11px] font-bold border border-white/20">
                      <span>{landmark.flag}</span>
                      <span>{landmark.country}</span>
                    </div>
                    <div className="absolute bottom-2.5 left-2.5 right-2.5 text-white">
                      <h4 className="text-sm font-black truncate">{landmark.landmarkName}</h4>
                      <p className="text-[11px] text-amber-300 font-medium flex items-center gap-1">
                        <MapPin className="w-3 h-3 shrink-0" />
                        <span className="truncate">{landmark.city}</span>
                      </p>
                    </div>
                  </div>

                  <div className="p-3.5 space-y-3 flex-1 flex flex-col justify-between">
                    <p className="text-xs text-slate-600 line-clamp-2 leading-relaxed">
                      {landmark.description}
                    </p>

                    <button
                      type="button"
                      id={`btn-travel-to-${landmark.id}`}
                      onClick={() => handleSelectLandmark(landmark)}
                      className="w-full py-2.5 rounded-xl bg-amber-500 hover:bg-amber-600 text-white text-xs font-bold shadow-xs hover:shadow-sm transition-all flex items-center justify-center gap-2 cursor-pointer"
                    >
                      <Camera className="w-4 h-4" />
                      <span>Viajar Aquí con {activePet?.name || 'Mascota'}</span>
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Hidden Composite Canvas for Generation & Export */}
      <canvas ref={canvasRef} className="hidden" />

      {/* Modal: AI Passport Travel Photo Studio */}
      {showGeneratorModal && (
        <div
          id="modal-pet-passport-generator"
          className="fixed inset-0 z-50 bg-black/65 backdrop-blur-xs flex items-center justify-center p-4 overflow-y-auto"
        >
          <div className="bg-white w-full max-w-2xl rounded-3xl p-6 shadow-2xl border border-slate-200 max-h-[92vh] overflow-y-auto space-y-5 animate-in fade-in zoom-in-95 my-auto">
            {/* Modal Header */}
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <div className="flex items-center gap-2.5">
                <div className="w-10 h-10 rounded-2xl bg-amber-100 text-amber-700 flex items-center justify-center">
                  <Plane className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-base font-extrabold text-slate-900">
                    {selectedLandmark
                      ? `Estampar Viaje a ${selectedLandmark.landmarkName}`
                      : 'Destino Personalizado del Mundo'}
                  </h3>
                  <p className="text-xs text-slate-500">
                    Preparando la maleta de {activePet?.name} para volar a {selectedLandmark?.country || 'tu lugar soñado'}
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setShowGeneratorModal(false)}
                className="w-8 h-8 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-500 flex items-center justify-center transition-colors cursor-pointer"
              >
                ✕
              </button>
            </div>

            {/* Destination Inputs if Custom */}
            {!selectedLandmark && (
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 p-3.5 bg-slate-50 rounded-2xl border border-slate-200">
                <div>
                  <label className="block text-[11px] font-bold text-slate-700 mb-1">País:</label>
                  <input
                    type="text"
                    value={customCountryName}
                    onChange={(e) => setCustomCountryName(e.target.value)}
                    placeholder="Ej: Islandia"
                    className="w-full text-xs p-2 bg-white border border-slate-200 rounded-xl outline-none"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-bold text-slate-700 mb-1">Ciudad / Región:</label>
                  <input
                    type="text"
                    value={customCityName}
                    onChange={(e) => setCustomCityName(e.target.value)}
                    placeholder="Ej: Reikiavik"
                    className="w-full text-xs p-2 bg-white border border-slate-200 rounded-xl outline-none"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-bold text-slate-700 mb-1">Lugar Icónico:</label>
                  <input
                    type="text"
                    value={customDestinationName}
                    onChange={(e) => setCustomDestinationName(e.target.value)}
                    placeholder="Ej: Aurora Boreal"
                    className="w-full text-xs p-2 bg-white border border-slate-200 rounded-xl outline-none"
                  />
                </div>
              </div>
            )}

            {/* Travel Style Selector */}
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-2">
                Selecciona el estilo artístico de la fotografía:
              </label>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                {TRAVEL_STYLES.map((style) => (
                  <button
                    key={style.id}
                    type="button"
                    onClick={() => setSelectedStyle(style.id)}
                    className={`p-2.5 rounded-2xl border text-left transition-all cursor-pointer ${
                      selectedStyle === style.id
                        ? 'border-amber-500 bg-amber-50 ring-2 ring-amber-300'
                        : 'border-slate-200 hover:border-amber-300 bg-slate-50'
                    }`}
                  >
                    <p className="text-xs font-bold text-slate-800">{style.name}</p>
                    <p className="text-[10px] text-slate-500 truncate">{style.desc}</p>
                  </button>
                ))}
              </div>
            </div>

            {/* Generate Action Button */}
            {!generationResult && (
              <button
                type="button"
                id="btn-generate-ai-passport-photo"
                disabled={isGenerating}
                onClick={handleGenerateTravel}
                className="w-full py-3.5 rounded-2xl bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-600 hover:to-amber-700 text-white text-sm font-black shadow-md hover:shadow-lg transition-all flex items-center justify-center gap-2.5 cursor-pointer"
              >
                {isGenerating ? (
                  <>
                    <Loader2 className="w-5 h-5 animate-spin text-white" />
                    <span>Gemini AI está componiendo la foto de viaje de {activePet?.name}...</span>
                  </>
                ) : (
                  <>
                    <Sparkles className="w-5 h-5" />
                    <span>Generar Foto de Pasaporte e Historia con IA</span>
                  </>
                )}
              </button>
            )}

            {/* Generated Preview & Passport Stamp */}
            {generationResult && (
              <div className="space-y-4 animate-in fade-in zoom-in-95">
                <div className="relative rounded-2xl overflow-hidden border-2 border-amber-400 shadow-xl bg-slate-900 group">
                  <img
                    src={generationResult.photoUrl}
                    alt="Foto de Pasaporte"
                    className="w-full h-64 sm:h-80 object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent p-4 flex flex-col justify-between">
                    <div className="flex justify-between items-start">
                      <span className="px-3 py-1 rounded-full bg-black/60 backdrop-blur-md text-amber-300 text-xs font-bold border border-amber-400/40">
                        {selectedLandmark ? selectedLandmark.flag : '🌍'}{' '}
                        {selectedLandmark ? selectedLandmark.country : customCountryName || 'Mundo'}
                      </span>

                      <div className="w-20 h-20 rounded-full border-2 border-white/80 bg-rose-600/90 text-white flex flex-col items-center justify-center shadow-2xl -rotate-12">
                        <span className="text-[9px] font-black tracking-widest">VISADO</span>
                        <span className="text-[11px] font-extrabold uppercase">
                          {(selectedLandmark?.landmarkName || customDestinationName || 'TODAMASCOTA').slice(0, 10)}
                        </span>
                        <span className="text-[8px] font-mono">2026</span>
                      </div>
                    </div>

                    <div className="space-y-1">
                      <h4 className="text-base sm:text-lg font-black text-white">
                        {selectedLandmark?.landmarkName || customDestinationName || 'Lugar Icónico'}
                      </h4>
                      <p className="text-xs text-amber-200 italic font-medium leading-relaxed bg-black/40 p-2 rounded-xl backdrop-blur-xs border border-white/10">
                        "{generationResult.travelStory}"
                      </p>
                    </div>
                  </div>
                </div>

                {/* Buttons to Save Stamp or Download */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  <button
                    type="button"
                    id="btn-save-stamp-passport"
                    disabled={isSaving}
                    onClick={handleSavePassportStamp}
                    className="py-3 rounded-2xl bg-amber-500 hover:bg-amber-600 text-white text-xs font-extrabold shadow-sm hover:shadow-md transition-all flex items-center justify-center gap-2 cursor-pointer"
                  >
                    {isSaving ? (
                      <Loader2 className="w-4 h-4 animate-spin" />
                    ) : (
                      <>
                        <Stamp className="w-4 h-4" />
                        <span>Guardar en Pasaporte ({activePet?.name})</span>
                      </>
                    )}
                  </button>

                  <button
                    type="button"
                    onClick={handleDownloadPhoto}
                    className="py-3 rounded-2xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-extrabold shadow-sm hover:shadow-md transition-all flex items-center justify-center gap-2 cursor-pointer"
                  >
                    <Download className="w-4 h-4" />
                    <span>Descargar Postal Certificada</span>
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
