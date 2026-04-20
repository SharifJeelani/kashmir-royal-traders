'use client';

import { useState, useRef } from 'react';
import Image from 'next/image';

export default function ImageUpload({ bucket, onUpload, existingImages = [], multiple = true }) {
  const [uploading, setUploading] = useState(false);
  const [dragOver, setDragOver] = useState(false);
  const [uploadProgress, setUploadProgress] = useState({});
  const fileInputRef = useRef(null);

  const uploadFile = async (file) => {
    const formData = new FormData();
    formData.append('file', file);
    formData.append('bucket', bucket);

    const fileId = file.name + Date.now();
    setUploadProgress((prev) => ({ ...prev, [fileId]: 0 }));

    try {
      const res = await fetch('/api/upload', {
        method: 'POST',
        body: formData,
      });

      if (!res.ok) {
        const error = await res.json();
        throw new Error(error.error || 'Upload failed');
      }

      const data = await res.json();
      setUploadProgress((prev) => ({ ...prev, [fileId]: 100 }));
      return data.url;
    } catch (err) {
      setUploadProgress((prev) => { const p = {...prev}; delete p[fileId]; return p; });
      throw err;
    }
  };

  const handleFiles = async (files) => {
    if (!files || files.length === 0) return;

    setUploading(true);
    const urls = [];

    for (const file of Array.from(files)) {
      if (!file.type.startsWith('image/')) continue;

      try {
        const url = await uploadFile(file);
        urls.push(url);
      } catch (err) {
        console.error('Upload error:', err);
      }
    }

    setUploading(false);
    setUploadProgress({});

    if (urls.length > 0) {
      onUpload(urls);
    }
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setDragOver(false);
    handleFiles(e.dataTransfer.files);
  };

  const handleFileInput = (e) => {
    handleFiles(e.target.files);
    e.target.value = '';
  };

  return (
    <div className="space-y-4">
      {/* Existing Images */}
      {existingImages.length > 0 && (
        <div className="grid grid-cols-3 md:grid-cols-4 gap-3">
          {existingImages.map((url, index) => (
            <div key={index} className="relative group">
              <div className="relative h-24 rounded-lg overflow-hidden border-2 border-gold/30">
                <Image
                  src={url}
                  alt={`Upload ${index + 1}`}
                  fill
                  className="object-cover"
                  sizes="150px"
                />
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Drop Zone */}
      <div
        onClick={() => fileInputRef.current?.click()}
        onDragOver={(e) => { e.preventDefault(); setDragOver(true); }}
        onDragLeave={() => setDragOver(false)}
        onDrop={handleDrop}
        className={`border-2 border-dashed rounded-lg p-8 text-center cursor-pointer transition-all ${
          dragOver
            ? 'border-gold bg-gold/10'
            : 'border-gray-300 hover:border-gold hover:bg-gold/5'
        }`}
      >
        <div className="flex flex-col items-center gap-3">
          <svg className="w-12 h-12 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
          </svg>
          <div>
            <p className="text-gray-600 font-medium">
              {uploading ? 'Uploading...' : 'Drag images here or click to upload'}
            </p>
            <p className="text-gray-400 text-sm mt-1">PNG, JPG, WEBP up to 10MB</p>
          </div>
        </div>

        {/* Progress bars */}
        {Object.keys(uploadProgress).length > 0 && (
          <div className="mt-4 space-y-2">
            {Object.entries(uploadProgress).map(([id, progress]) => (
              <div key={id} className="bg-gray-200 rounded-full h-2">
                <div
                  className="bg-gold h-2 rounded-full transition-all duration-300"
                  style={{ width: `${progress}%` }}
                />
              </div>
            ))}
          </div>
        )}
      </div>

      <input
        ref={fileInputRef}
        type="file"
        accept="image/*"
        multiple={multiple}
        onChange={handleFileInput}
        className="hidden"
      />
    </div>
  );
}
