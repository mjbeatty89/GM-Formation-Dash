import React from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import Agenda from './components/Agenda';
import Studies from './components/Studies';
import LiveBriefing from './components/LiveBriefing';
import Transcript from './components/Transcript';
import ChatInterface from './components/ChatInterface';

function App() {
  return (
    <>
      <Header />
      <main className="flex-1 flex flex-col p-6 gap-6 max-w-[1920px] mx-auto w-full">
        <Hero />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 pb-10">
          <section className="lg:col-span-3 flex flex-col gap-6" id="left-column">
             <Agenda />
             <Studies />
          </section>

          <section className="lg:col-span-6 flex flex-col gap-6" id="middle-column">
             <LiveBriefing />
             <Transcript />
          </section>

          <section className="lg:col-span-3 flex flex-col gap-4 h-full" id="right-column">
             <ChatInterface />
          </section>
        </div>
      </main>
    </>
  );
}

export default App;
