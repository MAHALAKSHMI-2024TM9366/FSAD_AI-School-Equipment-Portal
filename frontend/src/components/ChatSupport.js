import React, { useState, useRef, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import './ChatSupport.css';

const ChatSupport = () => {
  const { user } = useAuth();
  const messagesEndRef = useRef(null);
  const [messages, setMessages] = useState([
    { 
      id: 1, 
      text: "Hi! I'm your Equipment Portal Assistant. How can I help you today?", 
      sender: 'bot',
      timestamp: new Date().toLocaleTimeString()
    }
  ]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  // Expanded response templates organized by category
  const responses = {
    equipment: {
      borrow: "To borrow equipment: Browse equipment, click Request, choose dates, and submit. Staff will review your request.",
      return: "Return equipment to the equipment desk during operating hours (Mon-Fri, 9 AM - 5 PM). Staff will check condition and mark it returned.",
      available: "Check equipment availability on the Equipment page. Green items are available now.",
      damaged: "Report any damage immediately. You won't be penalized if you report it promptly.",
      maintenance: "Equipment undergoes regular maintenance checks. If you notice any issues, please report them when returning."
    },
    policies: {
      late: "If you're running late, please contact the equipment desk ASAP. Late fees may apply after the due date.",
      fees: "Late returns incur a fee of $5 per day. Damaged equipment may result in repair or replacement costs.",
      duration: "Standard borrowing duration is up to 7 days. Extensions may be granted upon request.",
      eligibility: "All registered students can borrow equipment. Some items may require department approval."
    },
    contact: {
      hours: "Equipment desk hours: Monday-Friday, 9 AM - 5 PM",
      location: "The equipment desk is located in the Technology Building, Room 101.",
      emergency: "For urgent issues outside office hours, contact campus security at 555-0911.",
      email: "For general inquiries: equipment@school.edu"
    },
    help: "I can help with:\n- Equipment borrowing and returns\n- Checking availability\n- Operating hours and location\n- Policies and fees\n- Reporting issues\n- Contact information",
    default: "I'm not sure about that. Please contact the equipment desk or check the FAQ section."
  };

  // Enhanced keyword matching with categories
  const getResponse = (input) => {
    const text = input.toLowerCase();
    
    // Equipment related queries
    if (text.includes('borrow') || text.includes('request')) return responses.equipment.borrow;
    if (text.includes('return')) return responses.equipment.return;
    if (text.includes('available')) return responses.equipment.available;
    if (text.includes('damage') || text.includes('broken')) return responses.equipment.damaged;
    if (text.includes('maintenance') || text.includes('repair')) return responses.equipment.maintenance;
    
    // Policy related queries
    if (text.includes('late') || text.includes('overdue')) return responses.policies.late;
    if (text.includes('fee') || text.includes('cost')) return responses.policies.fees;
    if (text.includes('long') || text.includes('duration')) return responses.policies.duration;
    if (text.includes('eligible') || text.includes('allowed')) return responses.policies.eligibility;
    
    // Contact and hours related queries
    if (text.includes('hour') || text.includes('time')) return responses.contact.hours;
    if (text.includes('where') || text.includes('location')) return responses.contact.location;
    if (text.includes('emergency') || text.includes('urgent')) return responses.contact.emergency;
    if (text.includes('email') || text.includes('contact')) return responses.contact.email;
    
    // Help and general queries
    if (text.includes('help') || text.includes('?')) return responses.help;
    
    return responses.default;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!input.trim()) return;

    // Add user message
    const userMessage = { 
      id: Date.now(), 
      text: input, 
      sender: 'user',
      timestamp: new Date().toLocaleTimeString()
    };
    setMessages(prev => [...prev, userMessage]);
    setInput('');
    setIsTyping(true);

    // Simulate bot thinking with variable response time
    const thinkingTime = Math.random() * 1000 + 500; // Random time between 500ms and 1500ms
    setTimeout(() => {
      const response = getResponse(input);
      setMessages(prev => [...prev, { 
        id: Date.now(), 
        text: response,
        sender: 'bot',
        timestamp: new Date().toLocaleTimeString()
      }]);
      setIsTyping(false);
    }, thinkingTime);
  };

  return (
    <div className="chat-support-card card">
      <div className="card-header d-flex justify-content-between align-items-center">
        <h5 className="mb-0">
          <i className="fas fa-robot me-2"></i>
          Equipment Assistant
        </h5>
        <span className="badge bg-success">Online</span>
      </div>
      
      <div className="chat-messages card-body">
        {messages.map(message => (
          <div key={message.id} className={`message ${message.sender}`}>
            <div className="message-content">
              {message.text.split('\n').map((line, i) => (
                <p key={i} className="mb-1">{line}</p>
              ))}
              <small className="message-timestamp">{message.timestamp}</small>
            </div>
          </div>
        ))}
            {isTyping && (
          <div className="message bot">
            <div className="message-content typing">
              <span></span><span></span><span></span>
            </div>
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>

      <div className="card-footer bg-white">
        <form onSubmit={handleSubmit}>
          <div className="input-group">
            <input
              type="text"
              className="form-control"
              placeholder="Ask about borrowing, returns, hours..."
              value={input}
              onChange={e => setInput(e.target.value)}
            />
            <button 
              className="btn btn-primary" 
              type="submit"
              disabled={!input.trim()}
            >
              <i className="fas fa-paper-plane"></i>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default ChatSupport;