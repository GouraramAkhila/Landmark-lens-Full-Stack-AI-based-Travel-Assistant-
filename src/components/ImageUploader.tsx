import React, { useCallback, useState } from 'react';
import { useDropzone } from 'react-dropzone';
import { motion } from 'framer-motion';
import { Camera, Upload, X } from 'lucide-react';

interface ImageUploaderProps {
  onImageSelected: (file: File) => void;
}

const ImageUploader: React.FC<ImageUploaderProps> = ({ onImageSelected }) => {
  const [previewImage, setPreviewImage] = useState<string | null>(null);

  const onDrop = useCallback((acceptedFiles: File[]) => {
    if (acceptedFiles && acceptedFiles.length > 0) {
      const file = acceptedFiles[0];
      const imageUrl = URL.createObjectURL(file);
      setPreviewImage(imageUrl);
      onImageSelected(file);
    }
  }, [onImageSelected]);

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: {
      'image/*': ['.png', '.jpg', '.jpeg', '.webp']
    },
    maxFiles: 1,
    multiple: false
  });

  const clearImage = (e: React.MouseEvent) => {
    e.stopPropagation();
    setPreviewImage(null);
  };

  return (
    <div className="w-full">
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        {...getRootProps()}
        className={`border-2 border-dashed rounded-lg p-6 cursor-pointer transition-colors flex flex-col items-center justify-center ${
          isDragActive 
            ? 'border-orange-500 bg-orange-50' 
            : 'border-gray-300 hover:border-orange-400 hover:bg-orange-50'
        } ${previewImage ? 'h-auto' : 'h-64'}`}
      >
        <input {...getInputProps()} />
        
        {previewImage ? (
          <div className="relative w-full">
            <button
              onClick={clearImage}
              className="absolute top-2 right-2 bg-gray-800/70 text-white p-1 rounded-full hover:bg-gray-900/90 transition-colors z-10"
            >
              <X size={16} />
            </button>
            <img
              src={previewImage}
              alt="Preview"
              className="w-full h-auto max-h-[500px] object-contain rounded-md"
            />
          </div>
        ) : (
          <>
            <div className="mb-4 text-orange-500">
              {isDragActive ? (
                <Upload size={40} />
              ) : (
                <Camera size={40} />
              )}
            </div>
            <p className="text-gray-700 font-medium mb-2">
              {isDragActive
                ? 'Drop your image here...'
                : 'Drag & drop a landmark photo or click to browse'}
            </p>
            <p className="text-sm text-gray-500 text-center">
              Supports JPG, PNG, JPEG files
              <br />
              (Max size: 10MB)
            </p>
          </>
        )}
      </motion.div>
    </div>
  );
};

export default ImageUploader;
