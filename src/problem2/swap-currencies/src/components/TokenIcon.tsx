import React, { useState } from 'react';

interface TokenIconProps {
  src: string | undefined;
  alt: string;
}

const TokenIcon: React.FC<TokenIconProps> = ({ src, alt }) => {
  const [hasError, setHasError] = useState(false);

  const handleError = () => {
    setHasError(true);
  };

  return (
    <img
      src={hasError ? `https://robohash.org/${alt}` : src}
      alt={alt}
      width="24"
      height="24"
      style={{ marginRight: 8 }}
      onError={handleError}
    />
  );
};

export default TokenIcon;
