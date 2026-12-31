import React, { useState, useEffect } from 'react';
import {
  Upload,
  FileText,
  PlayCircle,
  CheckCircle2,
  AlertCircle,
  Layers,
  User,
  ArrowLeft,
  X,
  FileUp,
} from 'lucide-react';
import { uploadMaterial } from '../services/api';
import { CLASS_SUBJECTS } from '../data/subjectsData';
import { INDIA_BOARDS } from '../data/boardsData';

const CLASSES = [8, 9, 10, 11, 12];
const MEDIUMS = ['English', 'Hindi'];

export default function UploadMaterialView({ onBack, onUploadSuccess }) {
  const [formData, setFormData] = useState({
    uploader_name: '',
    class_num: 10,
    board: 'CBSE',
    medium: 'English',
    material_type: 'NOTES',
    subject_name: CLASS_SUBJECTS[10][0],
    topic_name: '',
    description: '',
    pages: 1,
    badge_type: 'Handmade',
    video_lecture_url: '',
  });
  const [isCustomSubject, setIsCustomSubject] = useState(false);
  const [customSubject, setCustomSubject] = useState('');
  const [pdfFile, setPdfFile] = useState(null);
  const [isDragging, setIsDragging] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [successMsg, setSuccessMsg] = useState('');

  const subjectOptions = CLASS_SUBJECTS[formData.class_num] || [];

  useEffect(() => {
    const defaultSubj = (CLASS_SUBJECTS[formData.class_num] || [])[0] || '';
    setIsCustomSubject(false);
    setCustomSubject('');
    setFormData((prev) => ({ ...prev, subject_name: defaultSubj }));
  }, [formData.class_num]);

  const handleFileSelect = (file) => {
    setErrorMsg('');
    if (!file) return;
    if (file.type !== 'application/pdf') {
      setErrorMsg('Only PDF (.pdf) files are allowed.');
      return;
    }
    if (file.size > 25 * 1024 * 1024) {
      setErrorMsg('PDF file size must be under 25MB.');
      return;
    }
    setPdfFile(file);
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setIsDragging(false);
    const droppedFile = e.dataTransfer.files?.[0];
    handleFileSelect(droppedFile);
  };

  const formatFileSize = (bytes) => {
    if (!bytes) return '';
    return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrorMsg('');
    setSuccessMsg('');

    const finalSubject = isCustomSubject ? customSubject.trim() : formData.subject_name;

    if (!finalSubject) {
      setErrorMsg('Please select a subject or enter a custom subject name.');
      return;
    }

    if (!pdfFile && !formData.video_lecture_url.trim()) {
      setErrorMsg('Please attach a PDF file from your device or provide a Video Lecture URL.');
      return;
    }

    setSubmitting(true);
    try {
      const payload = new FormData();
      Object.entries({ ...formData, subject_name: finalSubject }).forEach(([key, value]) => {
        if (value !== '' && value !== null) {
          payload.append(key, value);
        }
      });
      if (pdfFile) {
        payload.append('pdfFile', pdfFile);
      }

      await uploadMaterial(payload);

      setSuccessMsg('Study material published successfully to RKStudypoint!');
      setPdfFile(null);
      setCustomSubject('');
      setFormData((prev) => ({
        ...prev,
        topic_name: '',
        description: '',
        pages: 1,
        video_lecture_url: '',
      }));

      if (onUploadSuccess) onUploadSuccess(formData.material_type);
    } catch (err) {
      setErrorMsg(err.message || 'Upload failed');
    } finally {
      setSubmitting(false);
    }
  };

  const inputClass =
    'w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100 placeholder-slate-400 focus:border-indigo-500 focus:outline-none transition';

  return (
    <div className="max-w-3xl mx-auto">
      {onBack && (
        <button
          type="button"
          onClick={onBack}
          className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-bold text-slate-600 dark:text-slate-300 hover:text-indigo-600 dark:hover:text-indigo-400 mb-4 cursor-pointer transition"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Study Library</span>
        </button>
      )}

      <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-5 sm:p-8 shadow-2xs transition-colors">
        <div className="flex items-center gap-3 pb-4 mb-6 border-b border-slate-100 dark:border-slate-800">
          <div className="bg-indigo-600 text-white p-2.5 rounded-xl">
            <Layers className="w-5 h-5" />
          </div>
          <div>
            <h2 className="text-lg sm:text-xl font-extrabold text-slate-900 dark:text-white">
              Upload Notes, Syllabus, or PYQ
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Upload a PDF directly from your device or share a YouTube lecture link
            </p>
          </div>
        </div>

        {errorMsg && (
          <div className="flex items-center gap-2 text-xs font-medium bg-rose-50 dark:bg-rose-950/60 text-rose-700 dark:text-rose-300 border border-rose-200 dark:border-rose-800 px-3.5 py-2.5 rounded-xl mb-4">
            <AlertCircle className="w-4 h-4 shrink-0" />
            <span>{errorMsg}</span>
          </div>
        )}

        {successMsg && (
          <div className="flex items-center gap-2 text-xs font-medium bg-emerald-50 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800 px-3.5 py-2.5 rounded-xl mb-4">
            <CheckCircle2 className="w-4 h-4 shrink-0" />
            <span>{successMsg}</span>
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4 text-sm">
          {/* Contributor Name */}
          <div>
            <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
              Uploaded By (Your Name)
            </label>
            <div className="relative">
              <User className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                required
                placeholder="e.g. Rohit Kumar"
                value={formData.uploader_name}
                onChange={(e) => setFormData({ ...formData, uploader_name: e.target.value })}
                className={`${inputClass} pl-10 pr-3.5 py-2.5`}
              />
            </div>
          </div>

          {/* Class, Board, Medium, Type */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            <div>
              <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                Class
              </label>
              <select
                value={formData.class_num}
                onChange={(e) => setFormData({ ...formData, class_num: Number(e.target.value) })}
                className={`${inputClass} px-3 py-2.5 font-semibold`}
              >
                {CLASSES.map((c) => (
                  <option key={c} value={c}>Class {c}th</option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                Board
              </label>
              <select
                value={formData.board}
                onChange={(e) => setFormData({ ...formData, board: e.target.value })}
                className={`${inputClass} px-3 py-2.5 font-semibold`}
              >
                {INDIA_BOARDS.map((grp) => (
                  <optgroup key={grp.group} label={grp.group}>
                    {grp.boards.map((b) => (
                      <option key={b.code} value={b.code}>
                        {b.label}
                      </option>
                    ))}
                  </optgroup>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                Medium
              </label>
              <select
                value={formData.medium}
                onChange={(e) => setFormData({ ...formData, medium: e.target.value })}
                className={`${inputClass} px-3 py-2.5 font-semibold`}
              >
                {MEDIUMS.map((m) => (
                  <option key={m} value={m}>{m}</option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                Material Type
              </label>
              <select
                value={formData.material_type}
                onChange={(e) => setFormData({ ...formData, material_type: e.target.value })}
                className={`${inputClass} px-3 py-2.5 font-semibold`}
              >
                <option value="NOTES">Chapter Notes</option>
                <option value="SYLLABUS">Official Syllabus</option>
                <option value="PYQ">PYQ Paper</option>
              </select>
            </div>
          </div>

          {/* Subject Dropdown + Badge */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div className="sm:col-span-2">
              <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                Subject Name (Class {formData.class_num}th)
              </label>
              <select
                value={isCustomSubject ? 'OTHER' : formData.subject_name}
                onChange={(e) => {
                  if (e.target.value === 'OTHER') {
                    setIsCustomSubject(true);
                  } else {
                    setIsCustomSubject(false);
                    setFormData({ ...formData, subject_name: e.target.value });
                  }
                }}
                className={`${inputClass} px-3.5 py-2.5 font-semibold`}
              >
                {subjectOptions.map((subj) => (
                  <option key={subj} value={subj}>{subj}</option>
                ))}
                <option value="OTHER">+ Other (Enter Custom Subject)</option>
              </select>

              {isCustomSubject && (
                <input
                  type="text"
                  required
                  placeholder="Enter custom subject name..."
                  value={customSubject}
                  onChange={(e) => setCustomSubject(e.target.value)}
                  className={`${inputClass} mt-2 px-3.5 py-2`}
                />
              )}
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                Tag / Badge
              </label>
              <select
                value={formData.badge_type}
                onChange={(e) => setFormData({ ...formData, badge_type: e.target.value })}
                className={`${inputClass} px-3 py-2.5 font-semibold`}
              >
                <option value="Handmade">Handmade</option>
                <option value="Verified">Verified</option>
              </select>
            </div>
          </div>

          {/* Topic Name */}
          <div>
            <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
              Chapter / Syllabus / Topic Name (Include session/year, e.g., 2026–27)
            </label>
            <input
              type="text"
              required
              placeholder="e.g. Class 10 Science Syllabus 2026-27 or Ch. 01 Notes"
              value={formData.topic_name}
              onChange={(e) => setFormData({ ...formData, topic_name: e.target.value })}
              className={`${inputClass} px-3.5 py-2.5`}
            />
          </div>

          {/* Summary */}
          <div>
            <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
              Short Summary (Optional)
            </label>
            <textarea
              rows={2}
              placeholder="Unit-wise weightage, deleted topics, or key chapter formulas..."
              value={formData.description}
              onChange={(e) => setFormData({ ...formData, description: e.target.value })}
              className={`${inputClass} px-3.5 py-2`}
            />
          </div>

          {/* Direct Device PDF Upload Dropzone + Total Pages */}
          <div className="grid grid-cols-1 sm:grid-cols-4 gap-3 items-start">
            <div className="sm:col-span-3">
              <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                Upload PDF from Device (Max 25MB)
              </label>

              {!pdfFile ? (
                <label
                  onDragOver={(e) => {
                    e.preventDefault();
                    setIsDragging(true);
                  }}
                  onDragLeave={() => setIsDragging(false)}
                  onDrop={handleDrop}
                  className={`flex flex-col items-center justify-center rounded-2xl border-2 border-dashed p-5 text-center cursor-pointer transition ${
                    isDragging
                      ? 'border-indigo-500 bg-indigo-50/70 dark:bg-indigo-950/50'
                      : 'border-slate-300 dark:border-slate-700 bg-slate-50/80 dark:bg-slate-800/60 hover:border-indigo-400'
                  }`}
                >
                  <div className="bg-indigo-100 dark:bg-indigo-950 text-indigo-600 dark:text-indigo-400 p-2.5 rounded-xl mb-2">
                    <FileUp className="w-5 h-5" />
                  </div>
                  <p className="text-xs sm:text-sm font-bold text-slate-800 dark:text-slate-100">
                    Click to select PDF from your device
                  </p>
                  <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5">
                    or drag and drop your .pdf file here (Phone / Laptop storage)
                  </p>
                  <input
                    type="file"
                    accept=".pdf,application/pdf"
                    onChange={(e) => handleFileSelect(e.target.files?.[0])}
                    className="hidden"
                  />
                </label>
              ) : (
                <div className="flex items-center justify-between gap-3 rounded-xl border border-indigo-200 dark:border-indigo-800 bg-indigo-50/60 dark:bg-indigo-950/60 px-4 py-3">
                  <div className="flex items-center gap-2.5 min-w-0">
                    <div className="bg-indigo-600 text-white p-2 rounded-lg shrink-0">
                      <FileText className="w-4 h-4" />
                    </div>
                    <div className="min-w-0">
                      <p className="text-xs sm:text-sm font-bold text-slate-900 dark:text-white truncate">
                        {pdfFile.name}
                      </p>
                      <p className="text-[11px] text-slate-500 dark:text-slate-400">
                        {formatFileSize(pdfFile.size)} • Ready to upload
                      </p>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => setPdfFile(null)}
                    title="Remove file"
                    className="p-1.5 rounded-lg text-slate-500 hover:text-rose-600 hover:bg-white dark:hover:bg-slate-800 cursor-pointer"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>
              )}
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                Total Pages
              </label>
              <input
                type="number"
                min={1}
                max={500}
                value={formData.pages}
                onChange={(e) => setFormData({ ...formData, pages: Number(e.target.value) })}
                className={`${inputClass} px-3.5 py-2.5`}
              />
            </div>
          </div>

          {/* Video Lecture URL */}
          <div>
            <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
              Video Lecture URL (Optional — YouTube Link)
            </label>
            <div className="relative">
              <PlayCircle className="w-4 h-4 text-rose-500 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="url"
                placeholder="https://youtube.com..."
                value={formData.video_lecture_url}
                onChange={(e) => setFormData({ ...formData, video_lecture_url: e.target.value })}
                className={`${inputClass} pl-10 pr-3.5 py-2.5`}
              />
            </div>
          </div>

          <div className="pt-2">
            <button
              type="submit"
              disabled={submitting}
              className="w-full flex items-center justify-center gap-2 bg-indigo-600 hover:bg-indigo-700 disabled:bg-indigo-400 text-white font-bold py-3 rounded-xl shadow-xs cursor-pointer transition"
            >
              <Upload className="w-4 h-4" />
              <span>{submitting ? 'Publishing to RKStudypoint...' : 'Publish Study Material'}</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
