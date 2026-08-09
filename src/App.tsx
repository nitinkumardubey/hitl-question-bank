import React, { useState, useEffect } from 'react';
import { PaperMetadata, UserProfile } from './types';
import { SAMPLE_PAPERS } from './data/samplePapers';
import { Navbar } from './components/Navbar';
import { UploadView } from './components/UploadView';
import { WorkspaceView } from './components/WorkspaceView';

export default function App() {
  const [papers, setPapers] = useState<PaperMetadata[]>(() => {
    const saved = localStorage.getItem('exam_analyst_papers');
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {
        console.error('Failed to parse saved papers from localStorage', e);
      }
    }
    return SAMPLE_PAPERS;
  });

  const [activePaperId, setActivePaperId] = useState<string | null>(null);
  const [currentPage, setCurrentPage] = useState<'upload' | 'workspace'>('upload');

  // Google SSO User state
  const [user, setUser] = useState<UserProfile>(() => {
    const savedUser = localStorage.getItem('exam_analyst_user');
    if (savedUser) {
      try {
        return JSON.parse(savedUser);
      } catch (e) {
        console.error('Failed to parse saved user from localStorage', e);
      }
    }
    return {
      name: 'Nitin Kumar Dubey',
      email: 'nitinkumardubey60@gmail.com',
      avatarUrl: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80',
      isLoggedIn: true,
      googleAccessToken: 'ya29.sample_oauth_token',
    };
  });

  // Persist papers and user to localStorage
  useEffect(() => {
    localStorage.setItem('exam_analyst_papers', JSON.stringify(papers));
  }, [papers]);

  useEffect(() => {
    localStorage.setItem('exam_analyst_user', JSON.stringify(user));
  }, [user]);

  const activePaper = papers.find((p) => p.id === activePaperId) || null;

  const handleSelectPaper = (paper: PaperMetadata) => {
    setActivePaperId(paper.id);
    setCurrentPage('workspace');
  };

  const handleAddNewPaper = (newPaper: PaperMetadata) => {
    setPapers((prev) => [newPaper, ...prev]);
    setActivePaperId(newPaper.id);
    setCurrentPage('workspace');
  };

  const handleUpdatePaper = (updatedPaper: PaperMetadata) => {
    setPapers((prev) => prev.map((p) => (p.id === updatedPaper.id ? updatedPaper : p)));
  };

  const handleGoHome = () => {
    setCurrentPage('upload');
  };

  const handleLoginGoogle = () => {
    setUser({
      name: 'Nitin Kumar Dubey',
      email: 'nitinkumardubey60@gmail.com',
      avatarUrl: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80',
      isLoggedIn: true,
      googleAccessToken: `ya29.google_workspace_oauth_${Date.now()}`,
    });
  };

  const handleLogoutGoogle = () => {
    setUser({
      name: 'Guest User',
      email: '',
      avatarUrl: '',
      isLoggedIn: false,
    });
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 font-sans antialiased selection:bg-indigo-100 selection:text-indigo-900">
      <Navbar
        currentPaperName={activePaper?.examName}
        currentPage={currentPage}
        onGoHome={handleGoHome}
        user={user}
        onLoginGoogle={handleLoginGoogle}
        onLogoutGoogle={handleLogoutGoogle}
      />

      <main>
        {currentPage === 'upload' || !activePaper ? (
          <UploadView
            uploadHistory={papers}
            onSelectPaper={handleSelectPaper}
            onAddNewPaper={handleAddNewPaper}
            user={user}
            onLoginGoogle={handleLoginGoogle}
          />
        ) : (
          <WorkspaceView
            paper={activePaper}
            onUpdatePaper={handleUpdatePaper}
            onGoBack={handleGoHome}
            user={user}
            onLoginGoogle={handleLoginGoogle}
          />
        )}
      </main>
    </div>
  );
}
