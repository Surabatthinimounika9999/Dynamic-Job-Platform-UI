import { useState } from 'react';
import { Search, Send, Paperclip, MoreVertical, Phone, Video } from 'lucide-react';

interface MessagesPanelProps {
  userType: 'jobseeker' | 'recruiter';
}

export default function MessagesPanel({ userType }: MessagesPanelProps) {
  const [selectedChat, setSelectedChat] = useState(1);
  const [messageText, setMessageText] = useState('');

  const chats = userType === 'jobseeker' 
    ? [
        {
          id: 1,
          name: 'Sarah Johnson',
          role: 'HR Manager at TechCorp',
          avatar: 'SJ',
          lastMessage: 'Great! We would like to schedule a technical interview.',
          timestamp: '10:30 AM',
          unread: 2,
          online: true
        },
        {
          id: 2,
          name: 'Mike Chen',
          role: 'Recruiter at StartupXYZ',
          avatar: 'MC',
          lastMessage: 'Thanks for your application. We will review it soon.',
          timestamp: 'Yesterday',
          unread: 0,
          online: false
        },
        {
          id: 3,
          name: 'Emily Davis',
          role: 'Talent Acquisition at MegaSoft',
          avatar: 'ED',
          lastMessage: 'Could you send me your portfolio?',
          timestamp: 'Dec 27',
          unread: 1,
          online: true
        }
      ]
    : [
        {
          id: 1,
          name: 'John Doe',
          role: 'Senior Frontend Developer',
          avatar: 'JD',
          lastMessage: 'I am very interested in this position.',
          timestamp: '11:45 AM',
          unread: 1,
          online: true
        },
        {
          id: 2,
          name: 'Jane Smith',
          role: 'Full Stack Engineer',
          avatar: 'JS',
          lastMessage: 'When can we schedule the interview?',
          timestamp: 'Yesterday',
          unread: 0,
          online: false
        },
        {
          id: 3,
          name: 'Alex Johnson',
          role: 'React Developer',
          avatar: 'AJ',
          lastMessage: 'Thank you for considering my application.',
          timestamp: 'Dec 26',
          unread: 0,
          online: true
        }
      ];

  const messages = [
    {
      id: 1,
      sender: 'other',
      text: 'Hello! Thank you for applying to the Senior Frontend Developer position.',
      timestamp: '10:15 AM',
      avatar: 'SJ'
    },
    {
      id: 2,
      sender: 'me',
      text: 'Thank you for reaching out! I am very excited about this opportunity.',
      timestamp: '10:20 AM',
      avatar: 'ME'
    },
    {
      id: 3,
      sender: 'other',
      text: 'Great! We would like to schedule a technical interview with our engineering team. Are you available next week?',
      timestamp: '10:30 AM',
      avatar: 'SJ'
    },
    {
      id: 4,
      sender: 'me',
      text: 'Yes, I am available Monday through Wednesday next week. What time works best for you?',
      timestamp: '10:32 AM',
      avatar: 'ME'
    }
  ];

  const selectedChatData = chats.find(chat => chat.id === selectedChat);

  const handleSendMessage = () => {
    if (messageText.trim()) {
      // Handle send message
      setMessageText('');
    }
  };

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden h-[700px] flex">
      {/* Chats List */}
      <div className="w-full md:w-80 border-r border-gray-200 flex flex-col">
        <div className="p-4 border-b border-gray-200">
          <h2 className="text-lg mb-3">Messages</h2>
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
            <input
              type="text"
              placeholder="Search conversations..."
              className="w-full pl-9 pr-4 py-2 bg-gray-50 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none text-sm"
            />
          </div>
        </div>

        <div className="flex-1 overflow-y-auto">
          {chats.map((chat) => (
            <button
              key={chat.id}
              onClick={() => setSelectedChat(chat.id)}
              className={`w-full p-4 border-b border-gray-100 hover:bg-gray-50 transition text-left ${
                selectedChat === chat.id ? 'bg-blue-50' : ''
              }`}
            >
              <div className="flex items-start gap-3">
                <div className="relative">
                  <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-purple-500 rounded-full flex items-center justify-center text-white flex-shrink-0">
                    {chat.avatar}
                  </div>
                  {chat.online && (
                    <div className="absolute bottom-0 right-0 w-3 h-3 bg-green-500 border-2 border-white rounded-full"></div>
                  )}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between gap-2 mb-1">
                    <div>
                      <p className="text-sm truncate">{chat.name}</p>
                      <p className="text-xs text-gray-500 truncate">{chat.role}</p>
                    </div>
                    <span className="text-xs text-gray-400 whitespace-nowrap">{chat.timestamp}</span>
                  </div>
                  <div className="flex items-center justify-between gap-2">
                    <p className="text-xs text-gray-600 truncate">{chat.lastMessage}</p>
                    {chat.unread > 0 && (
                      <span className="bg-blue-600 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center flex-shrink-0">
                        {chat.unread}
                      </span>
                    )}
                  </div>
                </div>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Chat Area */}
      <div className="flex-1 flex flex-col">
        {selectedChatData ? (
          <>
            {/* Chat Header */}
            <div className="p-4 border-b border-gray-200 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="relative">
                  <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-purple-500 rounded-full flex items-center justify-center text-white">
                    {selectedChatData.avatar}
                  </div>
                  {selectedChatData.online && (
                    <div className="absolute bottom-0 right-0 w-3 h-3 bg-green-500 border-2 border-white rounded-full"></div>
                  )}
                </div>
                <div>
                  <p className="text-sm">{selectedChatData.name}</p>
                  <p className="text-xs text-gray-500">{selectedChatData.role}</p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <button className="p-2 text-gray-600 hover:bg-gray-100 rounded-lg transition">
                  <Phone className="w-5 h-5" />
                </button>
                <button className="p-2 text-gray-600 hover:bg-gray-100 rounded-lg transition">
                  <Video className="w-5 h-5" />
                </button>
                <button className="p-2 text-gray-600 hover:bg-gray-100 rounded-lg transition">
                  <MoreVertical className="w-5 h-5" />
                </button>
              </div>
            </div>

            {/* Messages */}
            <div className="flex-1 overflow-y-auto p-4 space-y-4">
              {messages.map((message) => (
                <div
                  key={message.id}
                  className={`flex gap-3 ${message.sender === 'me' ? 'flex-row-reverse' : ''}`}
                >
                  <div className="w-8 h-8 bg-gradient-to-br from-blue-500 to-purple-500 rounded-full flex items-center justify-center text-white text-xs flex-shrink-0">
                    {message.avatar}
                  </div>
                  <div className={`max-w-md ${message.sender === 'me' ? 'items-end' : 'items-start'}`}>
                    <div
                      className={`px-4 py-2 rounded-2xl ${
                        message.sender === 'me'
                          ? 'bg-gradient-to-r from-blue-600 to-purple-600 text-white'
                          : 'bg-gray-100 text-gray-900'
                      }`}
                    >
                      <p className="text-sm">{message.text}</p>
                    </div>
                    <p className="text-xs text-gray-400 mt-1 px-2">{message.timestamp}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* Message Input */}
            <div className="p-4 border-t border-gray-200">
              <div className="flex items-end gap-2">
                <button className="p-2 text-gray-600 hover:bg-gray-100 rounded-lg transition">
                  <Paperclip className="w-5 h-5" />
                </button>
                <div className="flex-1">
                  <textarea
                    value={messageText}
                    onChange={(e) => setMessageText(e.target.value)}
                    onKeyPress={(e) => {
                      if (e.key === 'Enter' && !e.shiftKey) {
                        e.preventDefault();
                        handleSendMessage();
                      }
                    }}
                    placeholder="Type your message..."
                    rows={1}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none resize-none"
                  />
                </div>
                <button
                  onClick={handleSendMessage}
                  className="p-2 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-lg hover:shadow-lg transition"
                >
                  <Send className="w-5 h-5" />
                </button>
              </div>
            </div>
          </>
        ) : (
          <div className="flex-1 flex items-center justify-center text-gray-400">
            <p>Select a conversation to start messaging</p>
          </div>
        )}
      </div>
    </div>
  );
}
