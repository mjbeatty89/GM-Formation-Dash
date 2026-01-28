import React, { useState } from 'react';

const INITIAL_MESSAGES = [
  {
    id: 1,
    role: 'system',
    content: "I'm ready to assist with operational data queries. You can ask about study trends, equipment status, or yield reports.",
    timestamp: 'Today 09:00 AM'
  },
  {
    id: 2,
    role: 'user',
    content: 'Check Equipment Status for Sector 4.',
    timestamp: null
  },
  {
    id: 3,
    role: 'system',
    type: 'alert',
    timestamp: 'Just now',
    data: {
      status: 'Caution',
      sector: 'Sector 4',
      messagePrefix: 'Valve pressure is ',
      highlight: '15% above nominal',
      messageSuffix: '. Maintenance team has been notified automatically.',
      metrics: [
        { label: 'Pressure', value: '1,240 PSI' },
        { label: 'Temp', value: '85°C' }
      ]
    }
  }
];

const ChatMessage = ({ message }) => {
  const isUser = message.role === 'user';

  if (isUser) {
    return (
      <div className="flex flex-col gap-1 items-end self-end max-w-[90%] w-full">
        <div className="flex flex-col items-end w-full">
          <div className="bg-primary text-white text-sm p-3 rounded-2xl rounded-tr-none shadow-md shadow-primary/20">
            {message.content}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-1 items-start max-w-[90%]">
      <div className="bg-[#2a3449] text-white text-sm p-3 rounded-2xl rounded-tl-none border border-[#374151]">
        {message.type === 'alert' ? (
          <div className="flex flex-col gap-2">
            <div className="flex items-center gap-2">
              <span className="material-symbols-outlined text-accent-warning text-lg">warning</span>
              <span className="font-bold text-accent-warning">{message.data.sector} Status: {message.data.status}</span>
            </div>
            <p className="text-[#d1d5db]">{message.data.messagePrefix}<strong className="text-white">{message.data.highlight}</strong>{message.data.messageSuffix}</p>
            <div className="bg-[#111722] rounded p-2 mt-1 border border-[#374151] flex items-center justify-between">
              <div className="flex flex-col">
                <span className="text-[10px] text-[#92a4c9] uppercase">{message.data.metrics[0].label}</span>
                <span className="text-sm font-mono text-white">{message.data.metrics[0].value}</span>
              </div>
              <div className="h-8 w-[1px] bg-[#374151]"></div>
              <div className="flex flex-col text-right">
                <span className="text-[10px] text-[#92a4c9] uppercase">{message.data.metrics[1].label}</span>
                <span className="text-sm font-mono text-white">{message.data.metrics[1].value}</span>
              </div>
            </div>
            <button className="bg-[#111722] hover:bg-[#324467] text-xs py-1.5 px-3 rounded border border-[#586580] transition-colors text-center w-full mt-1">
              View Full Diagnostic
            </button>
          </div>
        ) : (
          <p>{message.content}</p>
        )}
      </div>
      {message.timestamp && (
        <span className="text-[#586580] text-[10px] ml-1">{message.timestamp}</span>
      )}
    </div>
  );
};

const ChatInterface = () => {
  const [messages] = useState(INITIAL_MESSAGES);

  return (
    <>
      <div className="flex items-center justify-between px-1">
        <h3 className="text-white text-lg font-bold">Data Query AI</h3>
        <button className="p-1 rounded hover:bg-[#2a3449] text-[#92a4c9] transition-colors" title="Chat History">
          <span className="material-symbols-outlined text-[20px]">history</span>
        </button>
      </div>
      <div className="bg-[#1e2433] border border-[#2a3449] rounded-xl flex flex-col overflow-hidden shadow-lg shadow-black/20 h-[600px] lg:h-full lg:min-h-0">
        <div className="flex-1 p-4 overflow-y-auto space-y-4 bg-[#1e2433] scroll-smooth">
          {messages.map((msg) => (
            <ChatMessage key={msg.id} message={msg} />
          ))}
        </div>
        <div className="px-4 py-3 flex flex-wrap gap-2 border-t border-[#2a3449] bg-[#111722]/40 backdrop-blur-sm">
          <button className="text-[10px] bg-[#2a3449]/50 hover:bg-primary/20 hover:text-primary hover:border-primary/30 border border-[#2a3449] text-[#92a4c9] px-2.5 py-1.5 rounded-full transition-all whitespace-nowrap">
            Analyze Study Trends
          </button>
          <button className="text-[10px] bg-[#2a3449]/50 hover:bg-primary/20 hover:text-primary hover:border-primary/30 border border-[#2a3449] text-[#92a4c9] px-2.5 py-1.5 rounded-full transition-all whitespace-nowrap">
            Check Equipment Status
          </button>
          <button className="text-[10px] bg-[#2a3449]/50 hover:bg-primary/20 hover:text-primary hover:border-primary/30 border border-[#2a3449] text-[#92a4c9] px-2.5 py-1.5 rounded-full transition-all whitespace-nowrap">
            Yield Report
          </button>
        </div>
        <div className="p-3 bg-[#111722] border-t border-[#2a3449]">
          <div className="flex gap-2 relative">
            <input className="flex-1 bg-[#1e2433] border border-[#2a3449] rounded-lg pl-3 pr-10 py-2.5 text-sm text-white focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary placeholder:text-[#586580] transition-all" placeholder="Ask Wallace AI..." type="text" />
            <button className="absolute right-12 top-1/2 -translate-y-1/2 text-[#586580] hover:text-white transition-colors">
              <span className="material-symbols-outlined text-[20px]">mic</span>
            </button>
            <button className="bg-primary hover:bg-primary/90 text-white p-2 rounded-lg flex items-center justify-center transition-colors shadow-lg shadow-primary/20">
              <span className="material-symbols-outlined text-[20px]">send</span>
            </button>
          </div>
        </div>
      </div>
    </>
  );
};

export default ChatInterface;
