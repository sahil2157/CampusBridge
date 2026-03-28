import React, { useState, useEffect, useRef } from 'react';
import { api } from '../../utils/api';
import { useAuth } from '../../context/AuthContext';
import LoadingSpinner from '../common/LoadingSpinner';

const ChatSystem = () => {
  const { user } = useAuth();
  const [chats, setChats] = useState([]);
  const [selectedChat, setSelectedChat] = useState(null);
  const [messages, setMessages] = useState([]);
  const [newMessage, setNewMessage] = useState('');
  const [loading, setLoading] = useState(true);
  const messagesEndRef = useRef(null);

  useEffect(() => {
    fetchChats();
  }, []);

  useEffect(() => {
    if (selectedChat) {
      fetchMessages(selectedChat._id);
    }
  }, [selectedChat]);

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  const fetchChats = async () => {
    try {
      const response = await api.get('/chat');
      setChats(response.data);
    } catch (error) {
      console.error('Error fetching chats:', error);
    } finally {
      setLoading(false);
    }
  };

  const fetchMessages = async (chatId) => {
    try {
      const response = await api.get(`/chat/${chatId}`);
      setMessages(response.data.messages);
    } catch (error) {
      console.error('Error fetching messages:', error);
    }
  };

  const sendMessage = async (e) => {
    e.preventDefault();
    if (!newMessage.trim() || !selectedChat) return;

    try {
      await api.post('/chat/message', {
        chatId: selectedChat._id,
        content: newMessage
      });
      
      setNewMessage('');
      fetchMessages(selectedChat._id);
      fetchChats();
    } catch (error) {
      console.error('Error sending message:', error);
    }
  };

  const getApiUrl = () => {
    return window.location.hostname === 'localhost' ? 'http://localhost:5000' : '';
  };

  const formatTime = (timestamp) => {
    return new Date(timestamp).toLocaleTimeString([], { 
      hour: '2-digit', 
      minute: '2-digit' 
    });
  };

  const formatDate = (timestamp) => {
    const date = new Date(timestamp);
    const today = new Date();
    const yesterday = new Date(today);
    yesterday.setDate(yesterday.getDate() - 1);

    if (date.toDateString() === today.toDateString()) {
      return 'Today';
    } else if (date.toDateString() === yesterday.toDateString()) {
      return 'Yesterday';
    } else {
      return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
    }
  };

  if (loading) return <LoadingSpinner />;

  return (
    <div className="container-fluid h-100 py-4">
      <div className="row h-100">
        <div className="col-12">
          <div className="card shadow-sm border-0 h-100" style={{ minHeight: '600px', maxHeight: '85vh' }}>
            <div className="row g-0 h-100">
              {/* Chat List Sidebar */}
              <div className="col-12 col-md-4 col-lg-3 border-end d-flex flex-column">
                {/* Sidebar Header */}
                <div className="p-4 border-bottom bg-light">
                  <h4 className="mb-0 fw-bold text-dark">
                    <i className="bi bi-chat-dots-fill me-2 text-primary"></i>
                    Messages
                  </h4>
                </div>
                
                {/* Chat List */}
                <div className="flex-fill overflow-auto">
                  {chats.length > 0 ? (
                    chats.map((chat) => {
                      const otherParticipant = chat.participants.find(p => p._id !== user._id);
                      const isActive = selectedChat?._id === chat._id;
                      
                      return (
                        <div
                          key={chat._id}
                          onClick={() => setSelectedChat(chat)}
                          className={`chat-item p-3 border-bottom ${isActive ? 'active' : ''}`}
                          style={{ cursor: 'pointer' }}
                        >
                          <div className="d-flex align-items-start">
                            {/* Profile Picture */}
                            <div className="flex-shrink-0 me-3">
                              {otherParticipant?.profilePicture ? (
                                <img
                                  src={`${getApiUrl()}/${otherParticipant.profilePicture}`}
                                  alt={otherParticipant.name}
                                  className="rounded-circle border"
                                  style={{ 
                                    width: '48px', 
                                    height: '48px', 
                                    objectFit: 'cover' 
                                  }}
                                  onError={(e) => {
                                    e.target.style.display = 'none';
                                    e.target.nextSibling.style.display = 'flex';
                                  }}
                                />
                              ) : null}
                              {!otherParticipant?.profilePicture && (
                                <div 
                                  className="rounded-circle bg-gradient d-flex align-items-center justify-content-center text-white fw-bold"
                                  style={{ width: '48px', height: '48px', background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)' }}
                                >
                                  {otherParticipant?.name?.charAt(0).toUpperCase()}
                                </div>
                              )}
                            </div>
                            
                            {/* Chat Info */}
                            <div className="flex-fill overflow-hidden">
                              <div className="d-flex justify-content-between align-items-center mb-1">
                                <h6 className="mb-0 fw-semibold text-dark text-truncate">
                                  {otherParticipant?.name}
                                </h6>
                                <small className="text-muted ms-2 flex-shrink-0">
                                  {formatTime(chat.lastMessageTime)}
                                </small>
                              </div>
                              
                              <p className="small text-muted mb-1 text-truncate">
                                {chat.lastMessage || 'No messages yet'}
                              </p>
                              
                              {chat.relatedJob && (
                                <div className="d-flex align-items-center">
                                  <span className="badge bg-primary bg-opacity-10 text-primary border border-primary text-truncate">
                                    <i className="bi bi-briefcase me-1"></i>
                                    {chat.relatedJob.title}
                                  </span>
                                </div>
                              )}
                            </div>
                          </div>
                        </div>
                      );
                    })
                  ) : (
                    <div className="p-5 text-center">
                      <div className="mb-3">
                        <i className="bi bi-chat-left-text display-1 text-muted opacity-50"></i>
                      </div>
                      <h5 className="text-muted mb-2">No conversations yet</h5>
                      <p className="text-muted small mb-0">
                        Start chatting with freelancers or employers
                      </p>
                    </div>
                  )}
                </div>
              </div>

              {/* Chat Messages Area */}
              <div className="col-12 col-md-8 col-lg-9 d-flex flex-column">
                {selectedChat ? (
                  <>
                    {/* Chat Header */}
                    <div className="p-3 border-bottom bg-light">
                      <div className="d-flex align-items-center">
                        {/* Profile Picture */}
                        <div className="flex-shrink-0 me-3">
                          {selectedChat.participants.find(p => p._id !== user._id)?.profilePicture ? (
                            <img
                              src={`${getApiUrl()}/${selectedChat.participants.find(p => p._id !== user._id)?.profilePicture}`}
                              alt="Profile"
                              className="rounded-circle border"
                              style={{ 
                                width: '40px', 
                                height: '40px', 
                                objectFit: 'cover' 
                              }}
                              onError={(e) => {
                                e.target.style.display = 'none';
                                e.target.nextSibling.style.display = 'flex';
                              }}
                            />
                          ) : null}
                          {!selectedChat.participants.find(p => p._id !== user._id)?.profilePicture && (
                            <div 
                              className="rounded-circle bg-gradient d-flex align-items-center justify-content-center text-white fw-bold"
                              style={{ width: '40px', height: '40px', background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)' }}
                            >
                              {selectedChat.participants.find(p => p._id !== user._id)?.name?.charAt(0).toUpperCase()}
                            </div>
                          )}
                        </div>
                        
                        {/* Chat Info */}
                        <div className="flex-fill">
                          <h6 className="mb-0 fw-semibold text-dark">
                            {selectedChat.participants.find(p => p._id !== user._id)?.name}
                          </h6>
                          {selectedChat.relatedJob && (
                            <small className="text-muted">
                              <i className="bi bi-briefcase me-1"></i>
                              {selectedChat.relatedJob.title}
                            </small>
                          )}
                        </div>
                      </div>
                    </div>

                    {/* Messages Container */}
                    <div 
                      className="flex-fill overflow-auto p-4 bg-light bg-opacity-25" 
                      style={{ minHeight: '400px' }}
                    >
                      {messages.length > 0 ? (
                        <>
                          {messages.map((message, index) => {
                            const isCurrentUser = message.sender._id === user._id;
                            const showDate = index === 0 || 
                              formatDate(message.timestamp) !== formatDate(messages[index - 1].timestamp);

                            return (
                              <div key={message._id}>
                                {showDate && (
                                  <div className="text-center my-4">
                                    <span className="badge bg-secondary bg-opacity-50 text-dark px-3 py-2">
                                      {formatDate(message.timestamp)}
                                    </span>
                                  </div>
                                )}
                                
                                <div className={`d-flex mb-3 ${isCurrentUser ? 'justify-content-end' : 'justify-content-start'}`}>
                                  <div 
                                    className={`message-bubble px-4 py-2 rounded-3 shadow-sm ${
                                      isCurrentUser 
                                        ? 'bg-primary text-white' 
                                        : 'bg-white text-dark border'
                                    }`}
                                    style={{ 
                                      maxWidth: '70%',
                                      wordBreak: 'break-word'
                                    }}
                                  >
                                    <p className="mb-1" style={{ lineHeight: '1.5' }}>
                                      {message.content}
                                    </p>
                                    <div className="text-end">
                                      <small className={`${isCurrentUser ? 'text-white-50' : 'text-muted'}`}>
                                        {formatTime(message.timestamp)}
                                      </small>
                                    </div>
                                  </div>
                                </div>
                              </div>
                            );
                          })}
                          <div ref={messagesEndRef} />
                        </>
                      ) : (
                        <div className="text-center mt-5">
                          <div className="mb-3">
                            <i className="bi bi-chat-heart display-1 text-primary opacity-50"></i>
                          </div>
                          <h5 className="text-muted mb-2">Start the conversation</h5>
                          <p className="text-muted small">
                            Send a message to begin chatting
                          </p>
                        </div>
                      )}
                    </div>

                    {/* Message Input */}
                    <div className="p-3 border-top bg-white">
                      <form onSubmit={sendMessage}>
                        <div className="input-group">
                          <input
                            type="text"
                            value={newMessage}
                            onChange={(e) => setNewMessage(e.target.value)}
                            placeholder="Type your message..."
                            className="form-control border-0 shadow-sm"
                            style={{ 
                              fontSize: '15px',
                              padding: '12px 16px'
                            }}
                          />
                          <button
                            type="submit"
                            disabled={!newMessage.trim()}
                            className="btn btn-primary px-4 shadow-sm"
                          >
                            <i className="bi bi-send-fill"></i>
                            <span className="ms-2 d-none d-md-inline">Send</span>
                          </button>
                        </div>
                      </form>
                    </div>
                  </>
                ) : (
                  <div className="flex-fill d-flex align-items-center justify-content-center">
                    <div className="text-center">
                      <div className="mb-4">
                        <i className="bi bi-chat-square-text display-1 text-muted opacity-25"></i>
                      </div>
                      <h4 className="fw-semibold text-dark mb-2">Select a conversation</h4>
                      <p className="text-muted mb-0">
                        Choose a chat from the sidebar to start messaging
                      </p>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Custom Styles */}
      <style>{`
        .chat-item {
          transition: all 0.2s ease;
          background-color: white;
        }

        .chat-item:hover {
          background-color: #f8f9fa;
        }

        .chat-item.active {
          background-color: #e7f1ff;
          border-left: 4px solid #0d6efd;
        }

        .message-bubble {
          animation: messageSlide 0.3s ease;
        }

        @keyframes messageSlide {
          from {
            opacity: 0;
            transform: translateY(10px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        .bg-gradient {
          background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
        }
      `}</style>
    </div>
  );
};

export default ChatSystem;