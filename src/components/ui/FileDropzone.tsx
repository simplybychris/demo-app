import { useCallback, useState, type DragEvent, type ChangeEvent } from 'react';
import { Upload, ImageIcon } from 'lucide-react';

interface FileDropzoneProps {
  onFile: (file: File) => void;
  isLoading?: boolean;
  accept?: string;
}

export function FileDropzone({ onFile, isLoading = false, accept = 'image/*,.pdf' }: FileDropzoneProps) {
  const [isDragging, setIsDragging] = useState(false);

  const handleDrag = useCallback((e: DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
  }, []);

  const handleDragIn = useCallback((e: DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  }, []);

  const handleDragOut = useCallback((e: DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
  }, []);

  const handleDrop = useCallback(
    (e: DragEvent) => {
      e.preventDefault();
      setIsDragging(false);
      const file = e.dataTransfer.files[0];
      if (file) onFile(file);
    },
    [onFile]
  );

  const handleChange = useCallback(
    (e: ChangeEvent<HTMLInputElement>) => {
      const file = e.target.files?.[0];
      if (file) onFile(file);
    },
    [onFile]
  );

  return (
    <label
      onDragEnter={handleDragIn}
      onDragLeave={handleDragOut}
      onDragOver={handleDrag}
      onDrop={handleDrop}
      className={`flex flex-col items-center justify-center gap-3 p-8 rounded-[20px] border-2 border-dashed cursor-pointer transition-colors
        ${isDragging
          ? 'border-primary bg-primary-light dark:bg-primary/10'
          : 'border-text-muted/30 hover:border-primary/50 hover:bg-primary-light/50 dark:hover:bg-primary/5'
        }
        ${isLoading ? 'pointer-events-none opacity-60' : ''}`}
    >
      <input
        type="file"
        accept={accept}
        onChange={handleChange}
        className="hidden"
        disabled={isLoading}
      />
      {isLoading ? (
        <>
          <div className="w-10 h-10 border-3 border-primary border-t-transparent rounded-full animate-spin" />
          <span className="text-sm text-text-muted">Analizuję paragon...</span>
        </>
      ) : (
        <>
          <div className="w-12 h-12 rounded-[20px] bg-primary-light dark:bg-primary/20 flex items-center justify-center">
            {isDragging ? (
              <ImageIcon className="w-6 h-6 text-primary" />
            ) : (
              <Upload className="w-6 h-6 text-primary" />
            )}
          </div>
          <div className="text-center">
            <p className="text-sm font-medium text-text dark:text-white">
              Przeciągnij zdjęcie paragonu
            </p>
            <p className="text-xs text-text-muted mt-1">
              lub kliknij, żeby wybrać plik (JPG, PNG, PDF)
            </p>
          </div>
        </>
      )}
    </label>
  );
}
