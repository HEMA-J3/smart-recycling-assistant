import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  AlertCircle,
  Camera,
  CameraOff,
  CheckCircle2,
  Cpu,
  FileImage,
  Info,
  RefreshCw,
  Save,
  Sparkles,
  Trash2,
  Upload,
} from 'lucide-react';
import { PortalLayout } from '../components/PortalLayout';
import { CategoryIcon } from '../components/CategoryIcon';
import { getDispositionForCategory, useApp } from '../context/AppContext';
import { WASTE_CATEGORIES } from '../data/wasteData';
import { WasteCategoryId } from '../types/waste';

interface CapturedMetadata {
  fileName: string;
  dimensions: string;
  sizeLabel: string;
  source: 'Live Camera' | 'Image Upload';
}

export const ScannerPage: React.FC = () => {
  const { addScannedItem, user } = useApp();

  const videoRef = useRef<HTMLVideoElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const streamRef = useRef<MediaStream | null>(null);

  const [cameraActive, setCameraActive] = useState(false);
  const [facingMode, setFacingMode] = useState<'environment' | 'user'>('environment');
  const [cameraError, setCameraError] = useState('');
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [metadata, setMetadata] = useState<CapturedMetadata | null>(null);
  const [dragActive, setDragActive] = useState(false);

  // Manual Phase 1 classification & log state (no fake AI)
  const [selectedCategoryId, setSelectedCategoryId] = useState<WasteCategoryId>('plastic');
  const [itemName, setItemName] = useState('');
  const [estimatedWeightKg, setEstimatedWeightKg] = useState('1.2');
  const [locationZone, setLocationZone] = useState(user.wardOrCampusZone);
  const [logSuccess, setLogSuccess] = useState(false);

  const selectedCategory =
    WASTE_CATEGORIES.find((c) => c.id === selectedCategoryId) ?? WASTE_CATEGORIES[0];

  const stopCamera = () => {
    if (streamRef.current) {
      streamRef.current.getTracks().forEach((track) => track.stop());
      streamRef.current = null;
    }
    if (videoRef.current) {
      videoRef.current.srcObject = null;
    }
    setCameraActive(false);
  };

  useEffect(() => {
    return () => {
      if (streamRef.current) {
        streamRef.current.getTracks().forEach((track) => track.stop());
      }
    };
  }, []);

  const startCamera = async (mode: 'environment' | 'user' = facingMode) => {
    setCameraError('');
    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
      setCameraError(
        'Camera API is unavailable in this browser context. Please use Image Upload below or open over HTTPS/localhost.'
      );
      return;
    }
    try {
      stopCamera();
      const stream = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: mode, width: { ideal: 1280 }, height: { ideal: 720 } },
        audio: false,
      });
      streamRef.current = stream;
      setCameraActive(true);
      setTimeout(() => {
        if (videoRef.current) {
          videoRef.current.srcObject = stream;
        }
      }, 50);
    } catch {
      setCameraError(
        'Camera permission was denied or no camera device was detected. You can still upload any waste image using the upload panel.'
      );
      setCameraActive(false);
    }
  };

  const handleFlipCamera = () => {
    const next = facingMode === 'environment' ? 'user' : 'environment';
    setFacingMode(next);
    if (cameraActive) {
      startCamera(next);
    }
  };

  const handleCaptureFrame = () => {
    if (!videoRef.current || !canvasRef.current) return;
    const video = videoRef.current;
    const canvas = canvasRef.current;
    const width = video.videoWidth || 1280;
    const height = video.videoHeight || 720;
    canvas.width = width;
    canvas.height = height;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    ctx.drawImage(video, 0, 0, width, height);
    const dataUrl = canvas.toDataURL('image/jpeg', 0.9);
    const approxBytes = Math.round((dataUrl.length * 3) / 4);
    setPreviewUrl(dataUrl);
    setMetadata({
      fileName: `camera-capture-${new Date().toISOString().slice(11, 19).replace(/:/g, '')}.jpg`,
      dimensions: `${width} × ${height} px`,
      sizeLabel: `${Math.round(approxBytes / 1024)} KB`,
      source: 'Live Camera',
    });
    stopCamera();
  };

  const processImageFile = (file: File) => {
    if (!file.type.startsWith('image/')) {
      setCameraError('Please select a valid image file (PNG, JPG, WEBP).');
      return;
    }
    setCameraError('');
    stopCamera();
    const reader = new FileReader();
    reader.onload = () => {
      const dataUrl = reader.result as string;
      const img = new Image();
      img.onload = () => {
        setPreviewUrl(dataUrl);
        setMetadata({
          fileName: file.name,
          dimensions: `${img.naturalWidth} × ${img.naturalHeight} px`,
          sizeLabel:
            file.size >= 1024 * 1024
              ? `${(file.size / (1024 * 1024)).toFixed(2)} MB`
              : `${Math.max(1, Math.round(file.size / 1024))} KB`,
          source: 'Image Upload',
        });
      };
      img.src = dataUrl;
    };
    reader.readAsDataURL(file);
  };

  const handleClearMedia = () => {
    setPreviewUrl(null);
    setMetadata(null);
    setLogSuccess(false);
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  const handleLogEntry = (e: React.FormEvent) => {
    e.preventDefault();
    const weight = Math.max(0.1, parseFloat(estimatedWeightKg) || 1.0);
    const co2Factor = selectedCategory.recoveryRatePct >= 75 ? 1.5 : 0.9;
    addScannedItem({
      itemName: itemName.trim() || `${selectedCategory.shortName} Waste Item`,
      categoryId: selectedCategoryId,
      classificationMode: 'Manual Log (Phase 1)',
      disposition: getDispositionForCategory(selectedCategoryId),
      estimatedWeightKg: weight,
      co2AvoidedKg: Number((weight * co2Factor).toFixed(1)),
      locationZone: locationZone.trim() || user.wardOrCampusZone,
      imagePreviewUrl: previewUrl ?? undefined,
      imageMetadata: metadata
        ? {
            fileName: metadata.fileName,
            dimensions: metadata.dimensions,
            sizeLabel: metadata.sizeLabel,
          }
        : undefined,
    });
    setLogSuccess(true);
    setItemName('');
    setTimeout(() => setLogSuccess(false), 4500);
  };

  return (
    <PortalLayout
      title="AI Waste Scanner"
      subtitle="Live camera capture & image upload interface prepared for Phase 2 AI Vision integration."
      actions={
        <Link
          to="/dashboard"
          className="px-4 py-2 rounded-xl border border-slate-300 bg-white hover:bg-slate-50 text-xs font-semibold text-slate-700 transition"
        >
          View Logged Scans
        </Link>
      }
    >
      {/* Honest Phase 2 Integration Notice */}
      <div className="mb-6 rounded-2xl bg-forest-950 text-white p-4 sm:p-5 border border-emerald-800/70 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="flex items-start gap-3">
          <div className="w-10 h-10 rounded-xl bg-emerald-500/20 border border-emerald-400/30 flex items-center justify-center shrink-0">
            <Cpu className="w-5 h-5 text-emerald-400" />
          </div>
          <div>
            <div className="flex items-center gap-2 flex-wrap">
              <h2 className="text-sm font-bold text-white">Phase 2 AI Vision Pipeline Ready</h2>
              <span className="text-[11px] font-semibold px-2.5 py-0.5 rounded-full bg-amber-500/20 text-amber-300 border border-amber-400/30">
                Model Connection Pending
              </span>
            </div>
            <p className="text-xs text-slate-300 mt-1 leading-relaxed">
              This interface provides real live camera capture and image upload without fabricating fake AI
              predictions. While the automated computer-vision API is scheduled for Phase 2, you can inspect
              captured frames and manually tag items into the 11 Universal Waste Categories below.
            </p>
          </div>
        </div>
      </div>

      {cameraError && (
        <div className="mb-6 p-4 rounded-2xl bg-amber-50 border border-amber-300 text-amber-900 flex items-start gap-2.5 text-sm">
          <AlertCircle className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
          <span>{cameraError}</span>
        </div>
      )}

      {logSuccess && (
        <div className="mb-6 p-4 rounded-2xl bg-emerald-50 border border-emerald-300 text-emerald-900 flex items-center justify-between gap-3 text-sm font-medium">
          <div className="flex items-center gap-2.5">
            <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />
            <span>Waste item logged to your dashboard under Phase 1 Manual Classification.</span>
          </div>
          <Link to="/dashboard" className="text-xs font-bold text-emerald-800 underline shrink-0">
            Go to Dashboard
          </Link>
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* LEFT: Camera & Upload Stage */}
        <div className="lg:col-span-7 space-y-5">
          <div className="rounded-2xl bg-white border border-slate-200 p-5 sm:p-6 shadow-sm">
            <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
              <div>
                <h3 className="text-base font-bold text-slate-900">Capture &amp; Preview Stage</h3>
                <p className="text-xs text-slate-500">
                  Use live device camera or upload an image file (JPG, PNG, WEBP)
                </p>
              </div>
              <div className="flex items-center gap-2">
                {!cameraActive ? (
                  <button
                    type="button"
                    onClick={() => startCamera()}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-semibold transition"
                  >
                    <Camera className="w-4 h-4" />
                    Start Live Camera
                  </button>
                ) : (
                  <>
                    <button
                      type="button"
                      onClick={handleFlipCamera}
                      className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl border border-slate-300 text-xs font-semibold text-slate-700 hover:bg-slate-50"
                    >
                      <RefreshCw className="w-3.5 h-3.5" />
                      Switch Lens
                    </button>
                    <button
                      type="button"
                      onClick={stopCamera}
                      className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-red-600 hover:bg-red-700 text-white text-xs font-semibold"
                    >
                      <CameraOff className="w-3.5 h-3.5" />
                      Stop
                    </button>
                  </>
                )}
              </div>
            </div>

            {/* Viewport */}
            <div
              onDragOver={(e) => {
                e.preventDefault();
                setDragActive(true);
              }}
              onDragLeave={() => setDragActive(false)}
              onDrop={(e) => {
                e.preventDefault();
                setDragActive(false);
                const file = e.dataTransfer.files?.[0];
                if (file) processImageFile(file);
              }}
              className={`relative aspect-video w-full rounded-2xl overflow-hidden border-2 border-dashed flex items-center justify-center transition ${
                dragActive
                  ? 'border-emerald-500 bg-emerald-50'
                  : 'border-slate-300 bg-slate-950'
              }`}
            >
              {cameraActive ? (
                <>
                  <video
                    ref={videoRef}
                    autoPlay
                    playsInline
                    muted
                    className="w-full h-full object-cover"
                  />
                  {/* Scanner reticle overlay */}
                  <div className="absolute inset-6 border-2 border-emerald-400/60 rounded-2xl pointer-events-none">
                    <div className="absolute top-3 left-3 bg-forest-950/80 text-emerald-300 text-[11px] font-semibold px-2.5 py-1 rounded-full">
                      LIVE FEED · {facingMode === 'environment' ? 'REAR' : 'FRONT'}
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={handleCaptureFrame}
                    className="absolute bottom-4 left-1/2 -translate-x-1/2 inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-emerald-500 hover:bg-emerald-400 text-forest-950 font-bold text-sm shadow-lg transition"
                  >
                    <Camera className="w-4 h-4" />
                    Capture Frame
                  </button>
                </>
              ) : previewUrl ? (
                <>
                  <img
                    src={previewUrl}
                    alt="Captured waste preview"
                    className="w-full h-full object-contain bg-slate-900"
                  />
                  <button
                    type="button"
                    onClick={handleClearMedia}
                    className="absolute top-3 right-3 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-900/80 hover:bg-red-600 text-white text-xs font-semibold transition"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                    Clear Image
                  </button>
                </>
              ) : (
                <div className="text-center p-6 max-w-sm">
                  <div className="w-14 h-14 rounded-2xl bg-emerald-500/15 border border-emerald-400/30 flex items-center justify-center mx-auto mb-4">
                    <Upload className="w-7 h-7 text-emerald-400" />
                  </div>
                  <p className="text-sm font-semibold text-white">
                    Drag &amp; drop a waste photo here, or start live camera
                  </p>
                  <p className="text-xs text-slate-400 mt-1.5">
                    Supports high-resolution JPEG, PNG, and WEBP inspection frames
                  </p>
                  <button
                    type="button"
                    onClick={() => fileInputRef.current?.click()}
                    className="mt-4 inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white text-slate-900 hover:bg-emerald-50 text-xs font-bold transition"
                  >
                    <FileImage className="w-4 h-4 text-emerald-700" />
                    Choose Image from Device
                  </button>
                </div>
              )}
              <canvas ref={canvasRef} className="hidden" />
              <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                onChange={(e) => {
                  const file = e.target.files?.[0];
                  if (file) processImageFile(file);
                }}
                className="hidden"
              />
            </div>

            {/* Secondary Upload Bar & Metadata */}
            <div className="mt-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-4 border-t border-slate-100">
              <div className="flex items-center gap-2 text-xs text-slate-600">
                <Info className="w-4 h-4 text-emerald-600 shrink-0" />
                {metadata ? (
                  <span>
                    <strong>{metadata.source}:</strong> {metadata.fileName} ({metadata.dimensions},{' '}
                    {metadata.sizeLabel})
                  </span>
                ) : (
                  <span>No image loaded yet. Capture or upload to attach visual evidence.</span>
                )}
              </div>

              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                className="inline-flex items-center justify-center gap-1.5 px-3.5 py-2 rounded-xl border border-slate-300 hover:bg-slate-50 text-xs font-semibold text-slate-700 shrink-0"
              >
                <Upload className="w-3.5 h-3.5" />
                Upload File
              </button>
            </div>
          </div>

          {/* Phase 2 API Contract Card */}
          <div className="rounded-2xl bg-slate-100 border border-slate-200 p-5">
            <div className="flex items-center justify-between gap-2 mb-2">
              <span className="text-xs font-bold uppercase tracking-wider text-slate-700">
                Phase 2 Computer Vision Integration Spec
              </span>
              <span className="text-[11px] font-semibold px-2 py-0.5 rounded bg-slate-200 text-slate-700">
                Awaiting Backend Model
              </span>
            </div>
            <p className="text-xs text-slate-600 leading-relaxed">
              When the vision microservice is connected in Phase 2, captured frames will dispatch to{' '}
              <code className="px-1.5 py-0.5 rounded bg-white border border-slate-300 text-slate-800">
                POST /api/v1/vision/classify
              </code>{' '}
              to return multi-label waste taxonomy predictions, resin codes, and contamination flags.
            </p>
          </div>
        </div>

        {/* RIGHT: Phase 1 Classification & Guidance Panel */}
        <div className="lg:col-span-5 space-y-5">
          <form
            onSubmit={handleLogEntry}
            className="rounded-2xl bg-white border border-slate-200 p-5 sm:p-6 shadow-sm space-y-4"
          >
            <div className="flex items-center justify-between gap-2 pb-3 border-b border-slate-100">
              <div>
                <h3 className="text-base font-bold text-slate-900">Phase 1 Waste Classification Log</h3>
                <p className="text-xs text-slate-500">
                  Select category manually to inspect protocol &amp; record item
                </p>
              </div>
              <span className="text-[11px] font-semibold px-2.5 py-1 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200">
                Manual Mode
              </span>
            </div>

            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-slate-600 mb-1.5">
                Universal Waste Category (11 Streams)
              </label>
              <select
                value={selectedCategoryId}
                onChange={(e) => setSelectedCategoryId(e.target.value as WasteCategoryId)}
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-emerald-500"
              >
                {WASTE_CATEGORIES.map((cat) => (
                  <option key={cat.id} value={cat.id}>
                    {cat.name} ({cat.streamCode})
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-slate-600 mb-1.5">
                Item Description
              </label>
              <input
                type="text"
                value={itemName}
                onChange={(e) => setItemName(e.target.value)}
                placeholder={`e.g., ${selectedCategory.commonExamples[0]}`}
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500"
              />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-slate-600 mb-1.5">
                  Est. Weight (kg)
                </label>
                <input
                  type="number"
                  min="0.1"
                  step="0.1"
                  value={estimatedWeightKg}
                  onChange={(e) => setEstimatedWeightKg(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-slate-600 mb-1.5">
                  Collection Zone
                </label>
                <input
                  type="text"
                  value={locationZone}
                  onChange={(e) => setLocationZone(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500"
                />
              </div>
            </div>

            {/* Live Protocol Preview for Selected Category */}
            <div className="rounded-xl bg-emerald-50/70 border border-emerald-200 p-4 space-y-2.5">
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded-lg bg-white border border-emerald-200 flex items-center justify-center text-emerald-700">
                    <CategoryIcon name={selectedCategory.iconName} className="w-4 h-4" />
                  </div>
                  <div>
                    <p className="text-xs font-bold text-slate-900">{selectedCategory.binColor}</p>
                    <p className="text-[11px] text-emerald-800">{selectedCategory.recyclability}</p>
                  </div>
                </div>
                <span className="text-[11px] font-bold px-2 py-0.5 rounded bg-white border border-emerald-200 text-slate-700">
                  {selectedCategory.hazardLevel} Risk
                </span>
              </div>

              <ul className="text-xs text-slate-700 space-y-1 pl-4 list-disc">
                {selectedCategory.disposalSteps.slice(0, 2).map((step) => (
                  <li key={step}>{step}</li>
                ))}
              </ul>

              <div className="pt-2 border-t border-emerald-200/70 flex items-center gap-1.5 text-[11px] font-medium text-emerald-900">
                <Sparkles className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                <span>Value Potential: {selectedCategory.valuePotential}</span>
              </div>
            </div>

            <button
              type="submit"
              className="w-full inline-flex items-center justify-center gap-2 py-3 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-sm shadow-sm transition"
            >
              <Save className="w-4 h-4" />
              Save Item to Dashboard Log
            </button>

            <button
              type="button"
              disabled
              title="Automated AI recognition will be activated in Phase 2"
              className="w-full inline-flex items-center justify-center gap-2 py-2.5 rounded-xl bg-slate-100 border border-slate-200 text-slate-400 font-semibold text-xs cursor-not-allowed"
            >
              <Cpu className="w-4 h-4" />
              Run Automated AI Detection (Available in Phase 2)
            </button>
          </form>
        </div>
      </div>
    </PortalLayout>
  );
};
