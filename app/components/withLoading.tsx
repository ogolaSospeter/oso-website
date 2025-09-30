"use client";
import { useEffect } from 'react';
import { useLoading } from '../context/LoadingContext';

export function withLoading<P extends object>(
  WrappedComponent: React.ComponentType<P>
) {
  return function WithLoadingComponent(props: P) {
    const { setIsLoading } = useLoading();

    useEffect(() => {
      setIsLoading(true);
      // Simulate a minimum loading time to prevent flickering
      const timer = setTimeout(() => {
        setIsLoading(false);
      }, 500);

      return () => {
        clearTimeout(timer);
        setIsLoading(false);
      };
    }, [setIsLoading]);

    return <WrappedComponent {...props} />;
  };
} 