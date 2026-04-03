import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Canvas } from '@react-three/fiber';
import { Environment } from '@react-three/drei';
import Sidebar from './Sidebar';
import HeroSection from './HeroSection';
import ChatInputBar from './ChatInputBar';
import RobotMascot from './RobotMascot';
import Background3D from './Background3D';
import MyJourney from './MyJourney';
import ResourceHub from './ResourceHub';
import MyNotes from './MyNotes';
import NoteEditor from './NoteEditor';
import ResourceDetail from './ResourceDetail';
import ResourceSubDetail from './ResourceSubDetail';
import Profile from './Profile';
import EditProfile from './EditProfile';
import GeneralSettings from './GeneralSettings';
import SecuritySettings from './SecuritySettings';
import NotificationSettings from './NotificationSettings';

const MainLayout = () => {
  const [isHovered, setIsHovered] = useState(false);
  const [currentView, setCurrentView] = useState('home');
  const [activeNoteTitle, setActiveNoteTitle] = useState('');
  const [activeResourceTitle, setActiveResourceTitle] = useState('');
  const [activeSubDetailTitle, setActiveSubDetailTitle] = useState('');

  const enterNoteEditor = (title) => {
    setActiveNoteTitle(title);
    setCurrentView('note-editor');
  };

  const enterResourceDetail = (title) => {
    setActiveResourceTitle(title);
    setCurrentView('resource-detail');
  };

  const enterResourceSubDetail = (title) => {
    setActiveSubDetailTitle(title);
    setCurrentView('resource-sub-detail');
  };

  return (
    <motion.div
      className="w-full h-full relative flex"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      initial={{ filter: 'blur(40px)' }}
      animate={{ filter: isHovered ? 'blur(0px)' : 'blur(40px)' }}
      transition={{ duration: 1.8, ease: [0.16, 1, 0.3, 1] }}
    >
      {/* 3D Background Layer */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        <Canvas camera={{ position: [0, 0, 5], fov: 50 }}>
          <ambientLight intensity={0.5} />
          <directionalLight position={[10, 10, 5]} intensity={1.5} />
          <Environment preset="city" />
          <Background3D />
          {/* Conditional Robot Mascot based on view */}
          {(currentView === 'home' || currentView === 'vault' || currentView === 'resource-detail' || currentView === 'profile') && (
            <group position={[3.5, 0, 0]}>
              <RobotMascot />
            </group>
          )}
        </Canvas>
      </div>

      <Sidebar currentView={currentView} onViewChange={setCurrentView} />
      <div className="flex-1 ml-32 flex flex-col items-center relative z-10 pt-32 px-8 pointer-events-auto min-h-screen overflow-y-auto">
        <div className="max-w-4xl w-full flex flex-col items-center">
          {currentView === 'home' ? (
            <>
              <HeroSection />
              <ChatInputBar />
            </>
          ) : currentView === 'journey' ? (
            <MyJourney />
          ) : currentView === 'vault' ? (
            <ResourceHub onViewChange={setCurrentView} onEnterResourceDetail={enterResourceDetail} />
          ) : currentView === 'resource-detail' ? (
            <ResourceDetail title={activeResourceTitle} onBack={() => setCurrentView('vault')} onEnterSubDetail={enterResourceSubDetail} />
          ) : currentView === 'resource-sub-detail' ? (
            <ResourceSubDetail title={activeSubDetailTitle} onBack={() => setCurrentView('resource-detail')} />
          ) : currentView === 'my-notes' ? (
            <MyNotes onEnterEditor={enterNoteEditor} />
          ) : currentView === 'note-editor' ? (
            <NoteEditor title={activeNoteTitle} onBack={() => setCurrentView('my-notes')} />
          ) : currentView === 'profile' ? (
            <Profile onViewChange={setCurrentView} />
          ) : currentView === 'edit-profile' ? (
            <EditProfile onBack={() => setCurrentView('profile')} />
          ) : currentView === 'settings-general' ? (
            <GeneralSettings onBack={() => setCurrentView('profile')} />
          ) : currentView === 'settings-security' ? (
            <SecuritySettings onBack={() => setCurrentView('profile')} />
          ) : currentView === 'settings-notifications' ? (
            <NotificationSettings onBack={() => setCurrentView('profile')} />
          ) : (
            <div className="text-zinc-500 text-xl font-light mt-20">Coming Soon: {currentView}</div>
          )}
        </div>
      </div>
    </motion.div>
  );
};

export default MainLayout;
