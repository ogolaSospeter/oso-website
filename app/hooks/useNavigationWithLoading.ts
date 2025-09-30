"use client";
import { useRouter } from 'next/navigation';
import { useLoading } from '../context/LoadingContext';

export function useNavigationWithLoading() {
  const router = useRouter();
  const { setIsLoading } = useLoading();

  const navigateWithLoading = (path: string) => {
    setIsLoading(true);
    router.push(path);
    setTimeout(() => {
      setIsLoading(false);
    }, 500); // Adjust the timeout duration as needed
  };

  return { navigateWithLoading };
} 