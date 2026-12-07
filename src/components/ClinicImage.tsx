import {useState} from 'react';
import {Stethoscope} from 'lucide-react';

interface ClinicImageProps {
  src: string;
  alt: string;
  className?: string;
  eager?: boolean;
  fallbackLabel?: string;
}

export function ClinicImage({
  src,
  alt,
  className = '',
  eager = false,
  fallbackLabel = 'Dental Health Clinic',
}: ClinicImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError || !src) {
    return (
      <div
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-teal-50 via-slate-50 to-cyan-50 text-teal-800 p-6 text-center ${className}`}
        role="img"
        aria-label={alt}
      >
        <Stethoscope className="w-9 h-9 mb-2 text-teal-700 opacity-80" aria-hidden="true" />
        <span className="text-sm font-medium text-slate-700">{fallbackLabel}</span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      loading={eager ? 'eager' : 'lazy'}
      onError={() => setHasError(true)}
      className={className}
    />
  );
}
