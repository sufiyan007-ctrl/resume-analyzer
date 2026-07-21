import React, { useState, useRef } from 'react';
import { Upload, FileText, AlertCircle, Check, X } from 'lucide-react';

interface UploadResumeProps {
  onFileSelect: (file: File | null) => void;
  selectedFile: File | null;
}

export default function UploadResume({ onFileSelect, selectedFile }: UploadResumeProps) {
  const [isDragActive, setIsDragActive] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const validateAndSetFile = (file: File) => {
    setError(null);
    const validExtensions = ['.pdf', '.docx', '.doc'];
    const filename = file.name.toLowerCase();
    const isValidExt = validExtensions.some(ext => filename.endsWith(ext));
    const isValidMime = [
      'application/pdf',
      'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
      'application/msword'
    ].includes(file.type);

    if (!isValidExt && !isValidMime) {
      setError('Invalid file type. Please upload a PDF or DOCX file.');
      onFileSelect(null);
      return;
    }

    if (file.size > 10 * 1024 * 1024) {
      setError('File size too large. Maximum size allowed is 10MB.');
      onFileSelect(null);
      return;
    }

    onFileSelect(file);
  };

  const handleDrag = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === 'dragenter' || e.type === 'dragover') {
      setIsDragActive(true);
    } else if (e.type === 'dragleave') {
      setIsDragActive(false);
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragActive(false);
    
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      validateAndSetFile(e.dataTransfer.files[0]);
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      validateAndSetFile(e.target.files[0]);
    }
  };

  const clearFile = (e: React.MouseEvent) => {
    e.stopPropagation();
    onFileSelect(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  return (
    <div id="resume-uploader-card" className="flex flex-col gap-3">
      <div className="flex items-center justify-between">
        <label id="resume-label" className="text-xs font-bold text-zinc-400 uppercase tracking-widest">
          Your Resume
        </label>
        <span className="text-[11px] text-zinc-400 font-medium">PDF, DOCX up to 10MB</span>
      </div>

      <div
        id="resume-drop-zone"
        onDragEnter={handleDrag}
        onDragOver={handleDrag}
        onDragLeave={handleDrag}
        onDrop={handleDrop}
        onClick={() => fileInputRef.current?.click()}
        className={`relative flex min-h-[190px] cursor-pointer flex-col items-center justify-center rounded-3xl border border-dashed p-6 text-center transition-all ${
          selectedFile
            ? 'border-zinc-900 bg-zinc-50/40'
            : isDragActive
            ? 'border-zinc-900 bg-zinc-50/60 shadow-sm'
            : 'border-zinc-200 bg-white hover:border-zinc-400 hover:bg-zinc-50/10'
        }`}
      >
        <input
          ref={fileInputRef}
          type="file"
          accept=".pdf,.docx,.doc"
          onChange={handleFileChange}
          className="hidden"
        />

        {selectedFile ? (
          <div id="resume-file-info" className="flex flex-col items-center gap-3">
            <div className="flex h-12 w-12 items-center justify-center rounded-full bg-zinc-900 text-white">
              <Check className="h-5 w-5" />
            </div>
            <div>
              <p className="max-w-[240px] truncate text-xs font-bold text-zinc-900 uppercase tracking-wider font-mono">
                {selectedFile.name}
              </p>
              <p className="text-[10px] text-zinc-400 font-mono mt-0.5">
                {(selectedFile.size / (1024 * 1024)).toFixed(2)} MB
              </p>
            </div>
            <button
              id="clear-resume-btn"
              type="button"
              onClick={clearFile}
              className="mt-1 flex items-center gap-1 rounded-md px-2 py-1 text-xs font-bold text-zinc-500 hover:bg-zinc-100 hover:text-zinc-900 transition-colors uppercase tracking-wider"
            >
              <X className="h-3.5 w-3.5" />
              Remove File
            </button>
          </div>
        ) : (
          <div className="flex flex-col items-center gap-3.5">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-zinc-50 text-zinc-400 border border-zinc-200 shadow-xs">
              <Upload className="h-5 w-5 text-zinc-800" />
            </div>
            <div>
              <p className="text-xs font-semibold text-zinc-800">
                Drag & drop your resume here, or <span className="text-zinc-950 underline underline-offset-4 font-bold">browse</span>
              </p>
              <p className="mt-1 text-[10px] text-zinc-400 font-medium tracking-wide">
                Supports standard PDF and DOCX file structures
              </p>
            </div>
          </div>
        )}
      </div>

      {error && (
        <div id="resume-upload-error" className="flex items-center gap-2 rounded-xl bg-red-50 p-3 text-xs text-red-600 border border-red-100">
          <AlertCircle className="h-4 w-4 shrink-0" />
          <span>{error}</span>
        </div>
      )}
    </div>
  );
}
