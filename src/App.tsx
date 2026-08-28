import React, { useState } from 'react';
import { PageView, Course, ResourceItem } from './types';
import { COURSES } from './data/mockData';
import { ShaderBackground } from './components/ShaderBackground';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { CoursesHomeView } from './views/CoursesHomeView';
import { IeltsPrepView } from './views/IeltsPrepView';
import { AboutFounderView } from './views/AboutFounderView';
import { ResourcesView } from './views/ResourcesView';
import { DiagnosticModal } from './components/DiagnosticModal';
import { CourseDetailModal } from './components/CourseDetailModal';
import { PremiumModal } from './components/PremiumModal';
import { LoginModal } from './components/LoginModal';
import { TrailerModal } from './components/TrailerModal';
import { ResourceViewerModal } from './components/ResourceViewerModal';

export default function App() {
  const [currentView, setCurrentView] = useState<PageView>('courses');
  const [isArabic, setIsArabic] = useState<boolean>(false);

  // Modals state
  const [selectedCourse, setSelectedCourse] = useState<Course | null>(null);
  const [selectedResource, setSelectedResource] = useState<ResourceItem | null>(null);
  const [isDiagnosticOpen, setIsDiagnosticOpen] = useState(false);
  const [isPremiumOpen, setIsPremiumOpen] = useState(false);
  const [isLoginOpen, setIsLoginOpen] = useState(false);
  const [isTrailerOpen, setIsTrailerOpen] = useState(false);

  const handleNavigate = (view: PageView) => {
    setCurrentView(view);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleEnrollCourse = (course?: Course) => {
    setIsPremiumOpen(true);
  };

  return (
    <div
      dir={isArabic ? 'rtl' : 'ltr'}
      className="min-h-screen bg-[#080808] text-slate-100 relative selection:bg-orange-500/30 selection:text-orange-300 font-sans overflow-x-hidden"
    >
      {/* Interactive WebGL Atmospheric Wave Shader Canvas */}
      <ShaderBackground />

      {/* Primary Navigation Header */}
      <Header
        currentView={currentView}
        onNavigate={handleNavigate}
        onOpenLogin={() => setIsLoginOpen(true)}
        onOpenPremium={() => setIsPremiumOpen(true)}
        isArabic={isArabic}
        onToggleLanguage={() => setIsArabic(!isArabic)}
      />

      {/* Main View Container */}
      <main className="relative min-h-[calc(100vh-200px)]">
        {currentView === 'courses' && (
          <CoursesHomeView
            onNavigate={handleNavigate}
            onSelectCourse={(course) => setSelectedCourse(course)}
            onOpenTrailer={() => setIsTrailerOpen(true)}
            onOpenDiagnostic={() => setIsDiagnosticOpen(true)}
            onOpenPremium={() => setIsPremiumOpen(true)}
            isArabic={isArabic}
          />
        )}

        {currentView === 'ielts-prep' && (
          <IeltsPrepView
            onNavigate={handleNavigate}
            onOpenDiagnostic={() => setIsDiagnosticOpen(true)}
            onOpenPremium={() => setIsPremiumOpen(true)}
            isArabic={isArabic}
          />
        )}

        {currentView === 'about-founder' && (
          <AboutFounderView
            onNavigate={handleNavigate}
            onOpenPremium={() => setIsPremiumOpen(true)}
            isArabic={isArabic}
          />
        )}

        {currentView === 'resources' && (
          <ResourcesView
            onNavigate={handleNavigate}
            onSelectResource={(res) => setSelectedResource(res)}
            onOpenPremium={() => setIsPremiumOpen(true)}
            isArabic={isArabic}
          />
        )}
      </main>

      {/* Global Modals */}
      <DiagnosticModal
        isOpen={isDiagnosticOpen}
        onClose={() => setIsDiagnosticOpen(false)}
        onEnrollCourse={() => handleEnrollCourse()}
      />

      <CourseDetailModal
        course={selectedCourse}
        onClose={() => setSelectedCourse(null)}
        onEnroll={(c) => {
          setSelectedCourse(null);
          setIsPremiumOpen(true);
        }}
        onWatchTrailer={() => setIsTrailerOpen(true)}
      />

      <PremiumModal
        isOpen={isPremiumOpen}
        onClose={() => setIsPremiumOpen(false)}
        isArabic={isArabic}
      />

      <LoginModal
        isOpen={isLoginOpen}
        onClose={() => setIsLoginOpen(false)}
        isArabic={isArabic}
      />

      <TrailerModal
        isOpen={isTrailerOpen}
        onClose={() => setIsTrailerOpen(false)}
        onEnroll={() => {
          setIsTrailerOpen(false);
          setIsPremiumOpen(true);
        }}
      />

      <ResourceViewerModal
        resource={selectedResource}
        onClose={() => setSelectedResource(null)}
        onOpenPremium={() => {
          setSelectedResource(null);
          setIsPremiumOpen(true);
        }}
      />

      {/* App Footer */}
      <Footer onNavigate={handleNavigate} isArabic={isArabic} />
    </div>
  );
}
