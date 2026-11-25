'use client';

import * as React from 'react';
import { Download, FileText, Lock, Check, Loader2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { getAuthorizedResourceDownloadUrl } from '@/features/learning/actions';

interface ResourceItem {
  id: string;
  title: string;
  storage_path: string;
  mime_type: string;
  is_downloadable: boolean;
}

interface ResourceDownloadListProps {
  courseId: string;
  resources: ResourceItem[];
  canAccess: boolean;
}

export function ResourceDownloadList({
  courseId,
  resources,
  canAccess,
}: ResourceDownloadListProps) {
  const [downloadedIds, setDownloadedIds] = React.useState<Record<string, boolean>>({});
  const [loadingId, setLoadingId] = React.useState<string | null>(null);
  const [error, setError] = React.useState<string | null>(null);

  if (!resources || resources.length === 0) {
    return null;
  }

  async function handleDownload(res: ResourceItem) {
    if (!canAccess) return;
    setLoadingId(res.id);
    setError(null);

    try {
      const result = await getAuthorizedResourceDownloadUrl(res.id, courseId);

      if ('error' in result && result.error) {
        setError(result.error);
        setLoadingId(null);
        return;
      }

      if ('signedUrl' in result && result.signedUrl) {
        window.open(result.signedUrl, '_blank', 'noopener,noreferrer');
        setDownloadedIds((prev) => ({ ...prev, [res.id]: true }));
        setLoadingId(null);
        return;
      }

      // Local dev preview fallback when Supabase Storage is not yet configured
      const blob = new Blob(
        [
          `TAV Language Hub — Study Guide\nTitle: ${res.title}\nProtected Learning Resource for Enrolled Students.\n\nVisit: https://tavlanguagehub.com`,
        ],
        { type: res.mime_type || 'text/plain' }
      );
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = res.title;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
      setDownloadedIds((prev) => ({ ...prev, [res.id]: true }));
    } catch {
      setError('Unable to download resource right now. Please try again.');
    } finally {
      setLoadingId(null);
    }
  }

  return (
    <div className="pt-6 border-t border-[#E8D9C9] space-y-3">
      <div className="flex items-center justify-between">
        <h4 className="text-sm font-serif font-bold text-[#35251F] flex items-center gap-2">
          <FileText className="h-4 w-4 text-[#B96549]" />
          <span>Protected Lesson Resources</span>
        </h4>
        <span className="text-[11px] text-[#82745F]">
          {resources.length} {resources.length === 1 ? 'file' : 'files'} included
        </span>
      </div>

      {error && (
        <div className="p-2.5 rounded-lg bg-red-50 border border-red-200 text-xs text-red-800">
          {error}
        </div>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        {resources.map((res) => {
          const isDownloaded = downloadedIds[res.id];
          const isLoading = loadingId === res.id;
          return (
            <div
              key={res.id}
              className="p-3.5 rounded-xl border border-[#E8D9C9] bg-white flex items-center justify-between gap-3 shadow-xs hover:border-[#DCC6AE] transition-all"
            >
              <div className="min-w-0 flex-1">
                <p className="text-xs font-semibold text-[#35251F] truncate" title={res.title}>
                  {res.title}
                </p>
                <p className="text-[10px] text-[#82745F] mt-0.5">
                  PDF Study Guide • Lifetime Access
                </p>
              </div>

              {canAccess ? (
                <Button
                  onClick={() => handleDownload(res)}
                  disabled={isLoading}
                  size="sm"
                  variant="outline"
                  className="h-8 text-xs gap-1 border-[#E8D9C9] text-[#35251F] hover:bg-[#F6F0E7] shrink-0"
                >
                  {isLoading ? (
                    <Loader2 className="h-3.5 w-3.5 animate-spin text-[#B96549]" />
                  ) : isDownloaded ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-emerald-600" />
                      <span>Downloaded</span>
                    </>
                  ) : (
                    <>
                      <Download className="h-3.5 w-3.5 text-[#B96549]" />
                      <span>Download</span>
                    </>
                  )}
                </Button>
              ) : (
                <div className="flex items-center gap-1 text-[11px] text-[#82745F] shrink-0">
                  <Lock className="h-3.5 w-3.5 text-[#82745F]/60" />
                  <span>Enrol to access</span>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
