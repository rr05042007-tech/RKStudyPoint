import React, { useState, useEffect, useMemo } from 'react';
import {
  PlayCircle,
  Video,
  User,
  ExternalLink,
  FileText,
  Trash2,
  BookOpen,
} from 'lucide-react';
import { resolveAssetUrl } from '../services/api';

const getYouTubeEmbedUrl = (url) => {
  if (!url) return null;
  try {
    const parsed = new URL(url);
    if (parsed.hostname.includes('youtu.be')) {
      const id = parsed.pathname.slice(1);
      return id ? `https://youtube.com{id}` : null;
    }
    if (parsed.hostname.includes('youtube.com')) {
      if (parsed.pathname.startsWith('/embed/')) return url;
      if (parsed.pathname.startsWith('/shorts/')) {
        const id = parsed.pathname.split('/shorts/')[1];
        return id ? `https://youtube.com{id}` : null;
      }
      const v = parsed.searchParams.get('v');
      return v ? `https://youtube.com{v}` : null;
    }
  } catch {
    return null;
  }
  return null;
};

export default function VideoLecturesView({
  items = [],
  loading = false,
  isAdmin = false,
  onDelete,
}) {
  const videoItems = useMemo(
    () => items.filter((item) => item.video_lecture_url && item.video_lecture_url.trim() !== ''),
    [items]
  );

  const [selectedVideo, setSelectedVideo] = useState(null);

  useEffect(() => {
    if (videoItems.length > 0) {
      const stillExists = selectedVideo && videoItems.some((v) => v.id === selectedVideo.id);
      if (!stillExists) {
        setSelectedVideo(videoItems[0]);
      }
    } else {
      setSelectedVideo(null);
    }
  }, [videoItems]);

  if (loading) {
    return (
      <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-12 text-center text-slate-500 dark:text-slate-400 text-sm transition-colors">
        Loading video lectures...
      </div>
    );
  }

  if (videoItems.length === 0) {
    return (
      <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-12 text-center transition-colors">
        <Video className="w-10 h-10 text-slate-300 dark:text-slate-600 mx-auto mb-3" />
        <p className="text-slate-700 dark:text-slate-200 font-semibold">
          No video lectures available for this filter yet.
        </p>
        <p className="text-xs text-slate-400 dark:text-slate-500 mt-1">
          Click &ldquo;Upload Handmade Notes&rdquo; to attach a YouTube video lecture link to any topic.
        </p>
      </div>
    );
  }

  const embedUrl = selectedVideo ? getYouTubeEmbedUrl(selectedVideo.video_lecture_url) : null;
  const attachedPdfUrl = selectedVideo ? resolveAssetUrl(selectedVideo.pdf_url) : '';

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
      {/* Left Column: Video Lectures Playlist */}
      <div className="lg:col-span-5 space-y-3">
        <div className="flex items-center justify-between px-1">
          <h2 className="font-bold text-slate-900 dark:text-slate-100 text-sm sm:text-base">
            Filtered Video Lectures
          </h2>
          <span className="text-xs font-semibold text-rose-600 dark:text-rose-400 bg-rose-50 dark:bg-rose-950/60 border border-rose-100 dark:border-rose-900/50 px-2.5 py-0.5 rounded-full">
            {videoItems.length} Video{videoItems.length > 1 ? 's' : ''}
          </span>
        </div>

        <div className="space-y-3 max-h-[75vh] overflow-y-auto pr-1">
          {videoItems.map((item) => {
            const isSelected = selectedVideo?.id === item.id;

            return (
              <div
                key={item.id}
                onClick={() => setSelectedVideo(item)}
                className={`bg-white dark:bg-slate-900 rounded-2xl border p-4 transition cursor-pointer ${
                  isSelected
                    ? 'border-rose-500 ring-2 ring-rose-500/20 shadow-sm'
                    : 'border-slate-200 dark:border-slate-800 hover:border-rose-400 dark:hover:border-rose-500'
                }`}
              >
                <div className="flex items-center justify-between gap-2 mb-2">
                  <span className="text-xs font-bold px-2.5 py-0.5 rounded-md bg-indigo-50 dark:bg-indigo-950/70 text-indigo-700 dark:text-indigo-300 border border-indigo-100 dark:border-indigo-800/50">
                    {item.board} • {item.subject_name}
                  </span>

                  <div className="flex items-center gap-1.5">
                    <span className="text-[11px] font-semibold px-2 py-0.5 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300">
                      {item.medium}
                    </span>

                    {isAdmin && onDelete && (
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          onDelete(item.id);
                        }}
                        title="Delete Lecture"
                        className="p-1.5 bg-rose-50 dark:bg-rose-950/60 text-rose-600 dark:text-rose-400 hover:bg-rose-100 rounded-lg cursor-pointer"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    )}
                  </div>
                </div>

                <h3 className="font-bold text-slate-900 dark:text-white text-sm sm:text-base leading-snug mb-1">
                  {item.topic_name}
                </h3>

                {item.description && (
                  <p className="text-xs text-slate-600 dark:text-slate-400 line-clamp-2 mb-2.5">
                    {item.description}
                  </p>
                )}

                <div className="pt-2.5 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between gap-2">
                  <span className="text-[11px] text-slate-400 dark:text-slate-500 flex items-center gap-1">
                    <User className="w-3 h-3" /> {item.uploaded_by_name || 'RKStudypoint'}
                  </span>

                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      setSelectedVideo(item);
                    }}
                    className="inline-flex items-center gap-1.5 text-xs font-bold px-3 py-1.5 rounded-lg bg-rose-600 text-white hover:bg-rose-700 cursor-pointer"
                  >
                    <PlayCircle className="w-3.5 h-3.5" />
                    <span>{isSelected ? 'Now Playing' : 'Watch Lecture'}</span>
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Right Column: Embedded Video Player & Companion Notes */}
      <div className="lg:col-span-7 bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 overflow-hidden shadow-2xs sticky top-20">
        {selectedVideo ? (
          <>
            <div className="px-4 py-3 border-b border-slate-200 dark:border-slate-800 flex flex-wrap items-center justify-between gap-2 bg-slate-50/70 dark:bg-slate-800/60">
              <div className="min-w-0">
                <div className="text-[11px] font-bold text-rose-600 dark:text-rose-400">
                  Class {selectedVideo.class_num}th • {selectedVideo.board} • {selectedVideo.subject_name}
                </div>
                <h4 className="font-bold text-slate-900 dark:text-white text-sm sm:text-base truncate">
                  {selectedVideo.topic_name}
                </h4>
              </div>

              <a
                href={selectedVideo.video_lecture_url}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-1 text-xs font-semibold px-3 py-1.5 rounded-lg bg-rose-50 dark:bg-rose-950/70 text-rose-600 dark:text-rose-300 hover:bg-rose-100 shrink-0"
              >
                <ExternalLink className="w-3.5 h-3.5" />
                <span>Open on YouTube</span>
              </a>
            </div>

            <div className="bg-slate-950 aspect-video w-full">
              {embedUrl ? (
                <iframe
                  key={selectedVideo.id}
                  src={embedUrl}
                  title={selectedVideo.topic_name}
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                  className="w-full h-full border-0"
                />
              ) : (
                <div className="h-full flex flex-col items-center justify-center text-slate-300 p-6 text-center">
                  <PlayCircle className="w-10 h-10 mb-2 text-rose-400" />
                  <p className="text-sm font-semibold mb-3">
                    Direct embed preview is unavailable for this video link.
                  </p>
                  <a
                    href={selectedVideo.video_lecture_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 bg-rose-600 hover:bg-rose-700 text-white text-xs font-bold px-4 py-2 rounded-xl"
                  >
                    <ExternalLink className="w-4 h-4" /> Open External Video Link
                  </a>
                </div>
              )}
            </div>

            <div className="p-4 sm:p-5 space-y-3">
              {selectedVideo.description && (
                <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                  {selectedVideo.description}
                </p>
              )}

              {attachedPdfUrl && (
                <div className="flex flex-wrap items-center justify-between gap-3 p-3 rounded-xl bg-indigo-50/70 dark:bg-indigo-950/60 border border-indigo-100 dark:border-indigo-800/60">
                  <div className="flex items-center gap-2 text-xs font-semibold text-indigo-900 dark:text-indigo-200">
                    <FileText className="w-4 h-4 text-indigo-600 dark:text-indigo-400 shrink-0" />
                    <span>Companion PDF notes are attached to this lecture</span>
                  </div>
                  <a
                    href={`${attachedPdfUrl}#toolbar=0`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs font-bold px-3 py-1.5 rounded-lg bg-indigo-600 text-white hover:bg-indigo-700"
                  >
                    <ExternalLink className="w-3.5 h-3.5" /> Read PDF
                  </a>
                </div>
              )}
            </div>
          </>
        ) : (
          <div className="h-[55vh] flex flex-col items-center justify-center text-slate-400 text-sm">
            <BookOpen className="w-8 h-8 mb-2 text-slate-300 dark:text-slate-600" />
            Select a lecture from the playlist
          </div>
        )}
      </div>
    </div>
  );
}
