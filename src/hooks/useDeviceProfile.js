import { useEffect, useState } from 'react';

const getMatch = (query) => {
  if (typeof window === 'undefined') return false;
  return window.matchMedia(query).matches;
};

export const useDeviceProfile = () => {
  const [profile, setProfile] = useState({
    isMobile: false,
    prefersReducedMotion: false,
    hoverCapable: false,
  });

  useEffect(() => {
    const mobileQuery = window.matchMedia('(max-width: 640px)');
    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    const hoverQuery = window.matchMedia('(hover: hover)');

    const updateProfile = () => {
      setProfile({
        isMobile: mobileQuery.matches,
        prefersReducedMotion: motionQuery.matches,
        hoverCapable: hoverQuery.matches,
      });
    };

    updateProfile();

    mobileQuery.addEventListener('change', updateProfile);
    motionQuery.addEventListener('change', updateProfile);
    hoverQuery.addEventListener('change', updateProfile);

    return () => {
      mobileQuery.removeEventListener('change', updateProfile);
      motionQuery.removeEventListener('change', updateProfile);
      hoverQuery.removeEventListener('change', updateProfile);
    };
  }, []);

  return profile;
};
