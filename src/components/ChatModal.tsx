import React, { useState, useEffect } from 'react';
import {
  MessageCircle,
  Send,
  X,
  Smile,
  Heart,
  Image,
  ChevronLeft,
  Sparkles
} from 'lucide-react';
import { Conversation, UserProfile } from '../types';
import { api } from '../lib/api';

interface ChatModalProps {
  isOpen: boolean;
  onClose: () => void;
  currentUser: UserProfile | null;
}

export const ChatModal: React.FC<ChatModalProps> = ({ isOpen, onClose, currentUser }) => {
  const [conversations, setConversations] = useState<Conversation[]>([]);
  const [activeConvId, setActiveConvId] = useState<string | null>(null);
  const [messageText, setMessageText] = useState('');

  useEffect(() => {
    if (isOpen) {
      loadConversations();
    }
  }, [isOpen]);

  const loadConversations = async () => {
    try {
      const data = await api.getConversations();
      setConversations(data);
      if (data.length > 0 && !activeConvId) {
        setActiveConvId(data[0].id);
      }
    } catch (err) {
      console.error(err);
    }
  };

  const activeConv = conversations.find((c) => c.id === activeConvId);

  const handleSendMessage = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!messageText.trim() || !activeConvId) return;

    try {
      const newMsg = await api.sendMessage(activeConvId, messageText);
      setConversations((prev) =>
        prev.map((c) => {
          if (c.id === activeConvId) {
            return {
              ...c,
              lastMessage: messageText,
              lastMessageTime: 'Ahora mismo',
              messages: [...c.messages, newMsg]
            };
          }
          return c;
        })
      );
      setMessageText('');
    } catch (err) {
      console.error(err);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 bg-black/60 flex items-center justify-center p-3 sm:p-4 backdrop-blur-xs">
      <div className="bg-white rounded-3xl max-w-4xl w-full h-[600px] max-h-[90vh] shadow-2xl border border-slate-200 overflow-hidden flex flex-col sm:flex-row animate-in fade-in zoom-in-95">
        
        {/* Conversations List (Left Pane) */}
        <div
          className={`w-full sm:w-80 border-r border-slate-200 flex flex-col bg-slate-50/70 ${
            activeConvId && 'hidden sm:flex'
          }`}
        >
          <div className="p-4 border-b border-slate-200/80 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <MessageCircle className="w-5 h-5 text-amber-500" />
              <h3 className="font-bold text-slate-900 text-sm">Mensajes Directos</h3>
            </div>
            <button
              onClick={onClose}
              className="sm:hidden p-1 text-slate-400 hover:text-slate-600 rounded-full"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          <div className="flex-1 overflow-y-auto divide-y divide-slate-100">
            {conversations.map((conv) => {
              const isSelected = activeConvId === conv.id;
              return (
                <div
                  key={conv.id}
                  onClick={() => setActiveConvId(conv.id)}
                  className={`p-3.5 flex items-center gap-3 cursor-pointer transition-colors ${
                    isSelected ? 'bg-amber-50/80 border-l-4 border-amber-500' : 'hover:bg-white'
                  }`}
                >
                  <img
                    src={conv.participantAvatar}
                    alt={conv.participantName}
                    className="w-11 h-11 rounded-full object-cover shrink-0"
                  />
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between">
                      <h4 className="text-xs font-bold text-slate-900 truncate">
                        {conv.participantName}
                      </h4>
                      <span className="text-[10px] text-slate-400">{conv.lastMessageTime}</span>
                    </div>
                    {conv.participantPetName && (
                      <span className="text-[10px] text-amber-700 font-semibold block">
                        🐾 {conv.participantPetName}
                      </span>
                    )}
                    <p className="text-xs text-slate-500 truncate mt-0.5">{conv.lastMessage}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Active Chat Conversation (Right Pane) */}
        <div className={`flex-1 flex flex-col bg-white ${!activeConvId && 'hidden sm:flex'}`}>
          {activeConv ? (
            <>
              {/* Chat Header */}
              <div className="p-3.5 sm:p-4 border-b border-slate-200/80 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <button
                    onClick={() => setActiveConvId(null)}
                    className="sm:hidden p-1 text-slate-600 hover:bg-slate-100 rounded-full"
                  >
                    <ChevronLeft className="w-5 h-5" />
                  </button>
                  <img
                    src={activeConv.participantAvatar}
                    alt={activeConv.participantName}
                    className="w-10 h-10 rounded-full object-cover ring-1 ring-amber-400"
                  />
                  <div>
                    <h3 className="text-sm font-bold text-slate-900">{activeConv.participantName}</h3>
                    <p className="text-[11px] text-emerald-600 font-medium">● En línea ahora</p>
                  </div>
                </div>

                <button
                  onClick={onClose}
                  className="p-1.5 text-slate-400 hover:text-slate-600 hover:bg-slate-100 rounded-full"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Messages Flow */}
              <div className="flex-1 p-4 overflow-y-auto space-y-3 bg-slate-50/40">
                {activeConv.messages.map((msg) => {
                  const isMine = msg.senderId === currentUser?.id;
                  return (
                    <div
                      key={msg.id}
                      className={`flex items-end gap-2 ${isMine ? 'justify-end' : 'justify-start'}`}
                    >
                      {!isMine && (
                        <img
                          src={msg.senderAvatar}
                          alt={msg.senderName}
                          className="w-7 h-7 rounded-full object-cover shrink-0"
                        />
                      )}
                      <div
                        className={`max-w-[75%] p-3 rounded-2xl text-xs sm:text-sm leading-relaxed shadow-2xs ${
                          isMine
                            ? 'bg-amber-500 text-white rounded-br-xs'
                            : 'bg-white text-slate-800 border border-slate-200 rounded-bl-xs'
                        }`}
                      >
                        <p>{msg.text}</p>
                        <span
                          className={`text-[9px] block text-right mt-1 ${
                            isMine ? 'text-amber-100' : 'text-slate-400'
                          }`}
                        >
                          {msg.timestamp}
                        </span>
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Message Input Box */}
              <form onSubmit={handleSendMessage} className="p-3 border-t border-slate-200 flex items-center gap-2">
                <input
                  type="text"
                  value={messageText}
                  onChange={(e) => setMessageText(e.target.value)}
                  placeholder="Escribe un mensaje..."
                  className="flex-1 px-4 py-2.5 bg-slate-100 rounded-full text-xs sm:text-sm text-slate-800 outline-none focus:bg-white focus:ring-2 focus:ring-amber-300 border border-transparent focus:border-amber-400"
                />
                <button
                  type="submit"
                  disabled={!messageText.trim()}
                  className="p-2.5 rounded-full bg-amber-500 hover:bg-amber-600 disabled:opacity-40 text-white shadow-md transition-all shrink-0"
                >
                  <Send className="w-4 h-4" />
                </button>
              </form>
            </>
          ) : (
            <div className="flex-1 flex flex-col items-center justify-center p-6 text-slate-400">
              <MessageCircle className="w-12 h-12 stroke-1 mb-2" />
              <p className="text-sm">Selecciona una conversación para chatear</p>
            </div>
          )}
        </div>

      </div>
    </div>
  );
};
