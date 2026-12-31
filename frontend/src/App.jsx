import React, { useState, useEffect, useMemo } from 'react';
import Navbar from './components/Navbar';
import FilterBar from './components/FilterBar';
import PdfSplitView from './components/PdfSplitView';
import VideoLecturesView from './pages/VideoLecturesView';
import PyqPapersView from './pages/PyqPapersView';
import UploadMaterialView from './pages/UploadMaterialView';
import StudyGuidesSection from './components/StudyGuidesSection';
import Footer from './components/Footer';
import { fetchMaterials, deleteMaterial } from './services/api';

export default function App() {
  const [activeTab, setActiveTab] = useState('NOTES');
  const [selectedClass, setSelectedClass] = useState(10);
  const [selectedBoard, setSelectedBoard] = useState('ALL');
  const [selectedMedium, setSelectedMedium] = useState('ALL');
  const [selectedSubject, setSelectedSubject] = useState('ALL');
  const [searchQuery, setSearchQuery] = useState('');

  const [materials, setMaterials] = useState([]);
  const [loading, setLoading] = useState(true);

  // Dark / Bright Mode State
  const [isDark, setIsDark] = useState(() => localStorage.getItem('rk_theme') === 'dark');

  useEffect(() => {
    const root = document.documentElement;
    if (isDark) {
      root.classList.add('dark');
      localStorage.setItem('rk_theme', 'dark');
    } else {
      root.classList.remove('dark');
      localStorage.setItem('rk_theme', 'light');
    }
  }, [isDark]);

  // Admin Secret Key State
  const [adminKey, setAdminKey] = useState(() => sessionStorage.getItem('rk_admin_key') || '');
  const isAdmin = Boolean(adminKey);

  const handleToggleAdmin = () => {
    if (isAdmin) {
      sessionStorage.removeItem('rk_admin_key');
      setAdminKey('');
    } else {
      const entered = window.prompt('Enter Admin Secret Key to enable delete mode:');
      if (entered && entered.trim()) {
        sessionStorage.setItem('rk_admin_key', entered.trim());
        setAdminKey(entered.trim());
      }
    }
  };

  const loadMaterials = async () => {
    setLoading(true);
    try {
      const typeParam =
        activeTab === 'NOTES'
          ? 'NOTES'
          : activeTab === 'SYLLABUS'
          ? 'SYLLABUS'
          : activeTab === 'PYQ'
          ? 'PYQ'
          : 'ALL';

      const data = await fetchMaterials({
        classNum: selectedClass,
        board: selectedBoard,
        medium: selectedMedium,
        materialType: typeParam,
        search: searchQuery,
      });

      setMaterials(data);
    } catch (err) {
      console.error('Error loading materials:', err.message);
      setMaterials([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (activeTab !== 'UPLOAD') {
      loadMaterials();
    }
  }, [selectedClass, selectedBoard, selectedMedium, activeTab, searchQuery]);

  const handleClassChange = (cls) => {
    setSelectedClass(cls);
    setSelectedSubject('ALL');
  };

  const availableSubjects = useMemo(() => {
    const set = new Set();
    materials.forEach((item) => {
      if (item.subject_name) set.add(item.subject_name.trim());
    });
    return Array.from(set).sort();
  }, [materials]);

  const subjectFilteredMaterials = useMemo(() => {
    if (selectedSubject === 'ALL') return materials;
    return materials.filter(
      (item) => (item.subject_name || '').trim().toLowerCase() === selectedSubject.toLowerCase()
    );
  }, [materials, selectedSubject]);

  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to permanently delete this material?')) {
      return;
    }
    try {
      await deleteMaterial(id, adminKey);
      loadMaterials();
    } catch (err) {
      alert(err.message || 'Invalid Admin Key!');
      sessionStorage.removeItem('rk_admin_key');
      setAdminKey('');
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 font-sans transition-colors">
      <Navbar
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        onUploadClick={() => setActiveTab('UPLOAD')}
        isAdmin={isAdmin}
        onToggleAdmin={handleToggleAdmin}
        isDark={isDark}
        onToggleTheme={() => setIsDark((prev) => !prev)}
      />

      <main className="max-w-7xl mx-auto px-4 py-6">
        {activeTab === 'UPLOAD' ? (
          <UploadMaterialView
            onBack={() => setActiveTab('NOTES')}
            onUploadSuccess={(uploadedType) => {
              setActiveTab(uploadedType || 'NOTES');
              loadMaterials();
            }}
          />
        ) : (
          <>
            <FilterBar
              selectedClass={selectedClass}
              onClassChange={handleClassChange}
              selectedBoard={selectedBoard}
              onBoardChange={setSelectedBoard}
              selectedMedium={selectedMedium}
              onMediumChange={setSelectedMedium}
              selectedSubject={selectedSubject}
              onSubjectChange={setSelectedSubject}
              availableSubjects={availableSubjects}
              activeTab={activeTab}
              onTabChange={setActiveTab}
            />

            {activeTab === 'NOTES' && (
              <PdfSplitView
                items={subjectFilteredMaterials}
                loading={loading}
                sectionTitle="Filtered Notes PDFs"
                isAdmin={isAdmin}
                onDelete={handleDelete}
              />
            )}

            {activeTab === 'SYLLABUS' && (
              <PdfSplitView
                items={subjectFilteredMaterials}
                loading={loading}
                sectionTitle="Official Class & Subject Syllabus"
                isAdmin={isAdmin}
                onDelete={handleDelete}
              />
            )}

            {activeTab === 'VIDEOS' && (
              <VideoLecturesView
                items={subjectFilteredMaterials}
                loading={loading}
                isAdmin={isAdmin}
                onDelete={handleDelete}
              />
            )}

            {activeTab === 'PYQ' && (
              <PyqPapersView
                items={subjectFilteredMaterials}
                loading={loading}
                isAdmin={isAdmin}
                onDelete={handleDelete}
              />
            )}
          </>
        )}

        <StudyGuidesSection />
      </main>

      <Footer onNavigateTab={setActiveTab} />
    </div>
  );
}
