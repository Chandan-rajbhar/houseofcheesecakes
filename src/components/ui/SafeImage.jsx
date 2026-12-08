import React, { useState } from 'react';

/**
 * SafeImage renders extracted local site images and hides or shows an empty frame if no image exists.
 */
export function SafeImage({
  src,
  alt = '',
  className = '',
  loading = 'lazy',
}) {
  const [failed, setFailed] = useState(false);

  if (!src || failed) {
    return <div className={`bg-surface-low ${className}`} aria-hidden="true" />;
  }

  return (
    <img
      src={src}
      alt={alt}
      loading={loading}
      onError={() => setFailed(true)}
      className={className}
    />
  );
}
