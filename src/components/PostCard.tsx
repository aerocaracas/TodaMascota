import React, { useState } from 'react';
import {
  Heart,
  MessageCircle,
  Share2,
  Flame,
  Sparkles,
  MapPin,
  Send,
  Smile,
  MoreHorizontal,
  Bookmark,
  CheckCircle2,
  Eye
} from 'lucide-react';
import confetti from 'canvas-confetti';
import { Post, ReactionType, Comment } from '../types';

interface PostCardProps {
  post: Post;
  currentUserId: string;
  isSeniorMode?: boolean;
  onReact: (postId: string, reaction: ReactionType) => void;
  onCandle: (postId: string) => void;
  onAddComment: (postId: string, text: string) => void;
  onPetClick?: (petId: string) => void;
}

export const PostCard: React.FC<PostCardProps> = ({
  post,
  currentUserId,
  isSeniorMode,
  onReact,
  onCandle,
  onAddComment,
  onPetClick
}) => {
  const [showReactionsMenu, setShowReactionsMenu] = useState(false);
  const [commentText, setCommentText] = useState('');
  const [showAllComments, setShowAllComments] = useState(false);
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const [copiedLink, setCopiedLink] = useState(false);

  const handleCandleClick = () => {
    onCandle(post.id);
    // Trigger subtle golden tribute burst
    confetti({
      particleCount: 30,
      spread: 60,
      origin: { y: 0.8 },
      colors: ['#f59e0b', '#fbbf24', '#f43f5e', '#a855f7']
    });
  };

  const handleShare = () => {
    navigator.clipboard.writeText(window.location.href);
    setCopiedLink(true);
    setTimeout(() => setCopiedLink(false), 2000);
  };

  const handleCommentSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!commentText.trim()) return;
    onAddComment(post.id, commentText);
    setCommentText('');
    setShowAllComments(true);
  };

  const reactionEmojis: Record<ReactionType, { label: string; icon: string; color: string }> = {
    paw: { label: 'Huellita', icon: '🐾', color: 'text-amber-600' },
    love: { label: 'Amor', icon: '❤️', color: 'text-rose-600' },
    rainbow: { label: 'Arcoíris', icon: '🌈', color: 'text-indigo-600' },
    hug: { label: 'Abrazo', icon: '🤗', color: 'text-emerald-600' }
  };

  const currentReaction = post.reactions.userReaction;
  const totalReactionsCount =
    post.reactions.paw + post.reactions.love + post.reactions.rainbow + post.reactions.hug;

  return (
    <article
      id={`post-${post.id}`}
      className={`bg-white rounded-2xl border transition-shadow duration-200 overflow-hidden shadow-xs hover:shadow-md ${
        post.isMemorialPost
          ? 'border-indigo-200/90 ring-1 ring-indigo-100 bg-gradient-to-b from-indigo-50/20 via-white to-white'
          : 'border-slate-200/80'
      }`}
    >
      {/* Memorial Banner Tag */}
      {post.isMemorialPost && (
        <div className="bg-gradient-to-r from-indigo-500 via-purple-500 to-rose-500 px-4 py-1.5 flex items-center justify-between text-white text-xs font-semibold">
          <div className="flex items-center gap-1.5">
            <span>🌈</span>
            <span>En Memoria y Homenaje Eterno</span>
          </div>
          <div className="flex items-center gap-1 text-amber-200">
            <Flame className="w-3.5 h-3.5 fill-amber-300 animate-pulse" />
            <span>{post.candleCount} Velas Encendidas</span>
          </div>
        </div>
      )}

      {/* Post Header */}
      <div className="p-4 sm:p-5 pb-3">
        <div className="flex items-start justify-between gap-3">
          
          <div className="flex items-center gap-3 min-w-0">
            <div className="relative">
              <img
                src={post.authorAvatar}
                alt={post.authorName}
                className="w-11 h-11 sm:w-12 sm:h-12 rounded-full object-cover border border-slate-200"
              />
              {post.petAvatar && (
                <img
                  src={post.petAvatar}
                  alt={post.petName || 'Mascota'}
                  className="absolute -bottom-1 -right-1 w-6 h-6 rounded-full object-cover border-2 border-white shadow-xs"
                />
              )}
            </div>

            <div className="min-w-0">
              <div className="flex items-center gap-1.5 flex-wrap">
                <span className={`font-bold text-slate-900 truncate ${isSeniorMode ? 'text-lg' : 'text-base'}`}>
                  {post.authorName}
                </span>

                {post.petName && (
                  <button
                    onClick={() => post.petId && onPetClick && onPetClick(post.petId)}
                    className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-semibold bg-amber-50 text-amber-800 border border-amber-200/60 hover:bg-amber-100 transition-colors"
                  >
                    <span>🐾</span>
                    <span>{post.petName}</span>
                  </button>
                )}
              </div>

              <div className="flex items-center gap-2 text-xs text-slate-400 mt-0.5">
                <span>{post.timestamp}</span>
                {post.location && (
                  <>
                    <span>•</span>
                    <span className="flex items-center gap-0.5">
                      <MapPin className="w-3 h-3" />
                      {post.location}
                    </span>
                  </>
                )}
                {post.category && (
                  <>
                    <span>•</span>
                    <span className="capitalize text-slate-500 font-medium">
                      {post.category === 'tribute' ? 'Homenaje 🕯️' : post.category === 'memory' ? 'Recuerdo 📸' : post.category}
                    </span>
                  </>
                )}
              </div>
            </div>
          </div>

          <div className="flex items-center gap-1">
            <button className="p-1.5 text-slate-400 hover:text-slate-600 rounded-full hover:bg-slate-100">
              <MoreHorizontal className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Post Text Content */}
        <p
          className={`mt-3.5 text-slate-800 whitespace-pre-line leading-relaxed ${
            isSeniorMode ? 'text-lg font-medium' : 'text-sm sm:text-base'
          }`}
        >
          {post.content}
        </p>
      </div>

      {/* Media Images */}
      {post.mediaUrls && post.mediaUrls.length > 0 && (
        <div className="px-4 sm:px-5 pb-3">
          <div
            className={`grid gap-2 rounded-2xl overflow-hidden ${
              post.mediaUrls.length === 1 ? 'grid-cols-1 max-h-[420px]' : 'grid-cols-2 max-h-[380px]'
            }`}
          >
            {post.mediaUrls.map((url, idx) => (
              <div
                key={idx}
                className="relative overflow-hidden bg-slate-100 cursor-pointer group"
                onClick={() => setSelectedImage(url)}
              >
                <img
                  src={url}
                  alt="Recuerdo de mascota"
                  className="w-full h-full object-cover group-hover:scale-102 transition-transform duration-300"
                />
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Social Feedback Bar (Counters) */}
      <div className="px-4 sm:px-5 py-2.5 border-t border-slate-100 flex items-center justify-between text-xs text-slate-500">
        <div className="flex items-center gap-1.5">
          <div className="flex -space-x-1 items-center">
            <span className="w-5 h-5 rounded-full bg-rose-100 flex items-center justify-center text-xs shadow-xs">❤️</span>
            <span className="w-5 h-5 rounded-full bg-amber-100 flex items-center justify-center text-xs shadow-xs">🐾</span>
            <span className="w-5 h-5 rounded-full bg-indigo-100 flex items-center justify-center text-xs shadow-xs">🌈</span>
          </div>
          <span className="font-semibold text-slate-700 ml-1">
            {totalReactionsCount} {totalReactionsCount === 1 ? 'reacción' : 'reacciones'}
          </span>
        </div>

        <div className="flex items-center gap-3">
          {post.candleCount > 0 && (
            <span className="flex items-center gap-1 text-amber-600 font-semibold">
              <Flame className="w-3.5 h-3.5 fill-amber-500" />
              {post.candleCount} velas
            </span>
          )}
          <span>{post.commentsCount} comentarios</span>
          <span>{post.sharesCount} compartidos</span>
        </div>
      </div>

      {/* Action Buttons Row */}
      <div className="px-2 sm:px-4 py-1.5 border-t border-slate-100 flex items-center justify-around gap-1 relative">
        
        {/* Reactions Button with Popup */}
        <div
          className="relative flex-1"
          onMouseEnter={() => setShowReactionsMenu(true)}
          onMouseLeave={() => setShowReactionsMenu(false)}
        >
          <button
            id={`btn-react-${post.id}`}
            onClick={() => onReact(post.id, currentReaction || 'love')}
            className={`w-full py-2 px-2 rounded-xl flex items-center justify-center gap-1.5 text-xs sm:text-sm font-semibold transition-colors ${
              currentReaction
                ? `${reactionEmojis[currentReaction].color} bg-rose-50/60`
                : 'text-slate-600 hover:bg-slate-100'
            }`}
          >
            <span className="text-base sm:text-lg">
              {currentReaction ? reactionEmojis[currentReaction].icon : '🐾'}
            </span>
            <span>
              {currentReaction ? reactionEmojis[currentReaction].label : 'Reaccionar'}
            </span>
          </button>

          {/* Facebook-style Reaction Selector Floating Pill */}
          {showReactionsMenu && (
            <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 bg-white rounded-full shadow-2xl border border-slate-200 px-3 py-1.5 flex items-center gap-2 z-30 animate-in fade-in zoom-in-95 duration-100">
              {(['paw', 'love', 'rainbow', 'hug'] as ReactionType[]).map((rKey) => (
                <button
                  key={rKey}
                  onClick={() => {
                    onReact(post.id, rKey);
                    setShowReactionsMenu(false);
                  }}
                  title={reactionEmojis[rKey].label}
                  className="w-9 h-9 sm:w-10 sm:h-10 rounded-full hover:scale-125 transition-transform flex items-center justify-center text-xl sm:text-2xl hover:bg-slate-50"
                >
                  {reactionEmojis[rKey].icon}
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Tribute Candle Button */}
        <button
          id={`btn-candle-${post.id}`}
          onClick={handleCandleClick}
          className={`flex-1 py-2 px-2 rounded-xl flex items-center justify-center gap-1.5 text-xs sm:text-sm font-semibold transition-all ${
            post.hasUserCandled
              ? 'bg-amber-100/80 text-amber-900 border border-amber-300/80 shadow-xs'
              : 'text-amber-700 hover:bg-amber-50'
          }`}
          title="Encender una vela virtual en memoria o bendición"
        >
          <Flame
            className={`w-4 h-4 ${
              post.hasUserCandled ? 'fill-amber-500 text-amber-500 animate-bounce' : 'text-amber-600'
            }`}
          />
          <span>{post.hasUserCandled ? 'Vela Encendida 🕯️' : 'Encender Vela'}</span>
        </button>

        {/* Comment Button */}
        <button
          id={`btn-comment-${post.id}`}
          onClick={() => setShowAllComments(!showAllComments)}
          className="flex-1 py-2 px-2 rounded-xl flex items-center justify-center gap-1.5 text-xs sm:text-sm font-semibold text-slate-600 hover:bg-slate-100 transition-colors"
        >
          <MessageCircle className="w-4 h-4" />
          <span>Comentar</span>
        </button>

        {/* Share Button */}
        <button
          id={`btn-share-${post.id}`}
          onClick={handleShare}
          className="flex-1 py-2 px-2 rounded-xl flex items-center justify-center gap-1.5 text-xs sm:text-sm font-semibold text-slate-600 hover:bg-slate-100 transition-colors"
        >
          <Share2 className="w-4 h-4" />
          <span>{copiedLink ? '¡Copiado!' : 'Compartir'}</span>
        </button>

      </div>

      {/* Comments Section */}
      <div className="bg-slate-50/70 p-4 sm:p-5 border-t border-slate-100 space-y-3">
        
        {/* Comment Input */}
        <form onSubmit={handleCommentSubmit} className="flex items-center gap-2">
          <input
            type="text"
            value={commentText}
            onChange={(e) => setCommentText(e.target.value)}
            placeholder="Escribe un mensaje de cariño o recuerdo..."
            className="flex-1 bg-white px-4 py-2.5 text-xs sm:text-sm text-slate-800 rounded-full border border-slate-200 focus:border-amber-400 focus:ring-2 focus:ring-amber-200 outline-none shadow-2xs"
          />
          <button
            type="submit"
            disabled={!commentText.trim()}
            className="p-2.5 rounded-full bg-amber-500 hover:bg-amber-600 disabled:opacity-40 text-white shadow-xs transition-colors shrink-0"
          >
            <Send className="w-4 h-4" />
          </button>
        </form>

        {/* Comments List */}
        {post.comments && post.comments.length > 0 && (
          <div className="space-y-2.5 pt-2">
            {(showAllComments ? post.comments : post.comments.slice(0, 2)).map((c) => (
              <div key={c.id} className="flex items-start gap-2.5">
                <img
                  src={c.authorAvatar}
                  alt={c.authorName}
                  className="w-8 h-8 rounded-full object-cover shrink-0 border border-slate-200"
                />
                <div className="flex-1 bg-white p-3 rounded-2xl border border-slate-200/80 shadow-2xs">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-slate-900">{c.authorName}</span>
                    <span className="text-[10px] text-slate-400">{c.timestamp}</span>
                  </div>
                  <p className="text-xs sm:text-sm text-slate-700 mt-1 leading-snug">
                    {c.content}
                  </p>
                </div>
              </div>
            ))}

            {post.comments.length > 2 && !showAllComments && (
              <button
                onClick={() => setShowAllComments(true)}
                className="text-xs font-semibold text-amber-600 hover:text-amber-700 pt-1"
              >
                Ver los {post.comments.length} comentarios anteriores...
              </button>
            )}
          </div>
        )}

      </div>

      {/* Image Lightbox Modal */}
      {selectedImage && (
        <div
          className="fixed inset-0 z-50 bg-black/90 flex items-center justify-center p-4 backdrop-blur-xs"
          onClick={() => setSelectedImage(null)}
        >
          <div className="relative max-w-4xl max-h-[90vh]">
            <img
              src={selectedImage}
              alt="Ampliar recuerdo"
              className="max-w-full max-h-[85vh] object-contain rounded-xl shadow-2xl"
            />
            <button
              onClick={() => setSelectedImage(null)}
              className="absolute top-2 right-2 px-3 py-1.5 rounded-full bg-black/70 text-white text-xs font-bold hover:bg-black"
            >
              Cerrar ✕
            </button>
          </div>
        </div>
      )}

    </article>
  );
};
