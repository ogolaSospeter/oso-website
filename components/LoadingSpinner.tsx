import { Loader } from 'lucide-react';
import React from 'react';

const LoadingSpinner = () => {
  return (
    <div className="flex flex-col items-center justify-center min-h-[60vh]">
      <Loader className="animate-spin h-16 w-16 text-green-500" />
      <div className="mt-4 text-gray-600 text-lg font-medium">Loading...</div>
    </div>
  );
};

export default LoadingSpinner;
