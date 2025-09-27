import { useState, useRef } from "react";
import { FaCamera, FaTrash, FaPlus } from "react-icons/fa";
import { cn } from "@lib/utils";
import { FaFileVideo } from "react-icons/fa";

interface ImageUploadProps {
  label: string;
  images: File[];
  onChange: (images: File[]) => void;
  error?: string;
  maxImages?: number;
  accept?: string;
  type?: string;
}

function ImageUpload({
  label,
  images,
  onChange,
  error,
  maxImages = 10,
  accept = "image/*",
  type = "image",
}: ImageUploadProps) {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [previews, setPreviews] = useState<string[]>([]);

  const handleFileSelect = (event: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(event.target.files || []);

    if (images.length + files.length > maxImages) {
      alert(`يمكنك رفع ${maxImages} صور كحد أقصى`);
      return;
    }

    const newImages = [...images, ...files];
    onChange(newImages);

    // Generate previews for new files
    files.forEach((file) => {
      const reader = new FileReader();
      reader.onload = (e) => {
        setPreviews((prev) => [...prev, e.target?.result as string]);
      };
      reader.readAsDataURL(file);
    });
  };

  const removeImage = (index: number) => {
    const newImages = images.filter((_, i) => i !== index);
    const newPreviews = previews.filter((_, i) => i !== index);
    onChange(newImages);
    setPreviews(newPreviews);
  };

  const triggerFileInput = () => {
    fileInputRef.current?.click();
  };

  return (
    <div className="space-y-3">
      <label className="block text-lg font-medium text-gray-700">{label}</label>

      {/* Upload Area */}
      {images.length < maxImages && (
        <div
          className={cn(
            "border-2 border-dashed border-primaryGreen rounded-[22px] p-6 text-center cursor-pointer transition-all duration-200 hover:border-green-600 hover:bg-green-50/50",
            error ? "border-red-500" : "",
            images.length >= maxImages ? "opacity-50 cursor-not-allowed" : ""
          )}
          onClick={images.length < maxImages ? triggerFileInput : undefined}
        >
          <input
            ref={fileInputRef}
            type="file"
            multiple
            accept={accept}
            onChange={handleFileSelect}
            className="hidden"
            disabled={images.length >= maxImages}
          />

          <div className="flex flex-col items-center gap-3">
            <div className="w-16 h-16 bg-primaryGreen/10 rounded-full flex items-center justify-center">
              <FaCamera className="text-2xl text-primaryGreen" />
            </div>
            <div>
              <p className="text-lg font-medium text-gray-700 mb-1">
                {type === "video" ? "اختر الفيديو" : "اختر الصور"}
              </p>
              <p className="text-sm text-gray-500">
                {images.length}/{maxImages} {type === "video" ? "فيديو" : "صور"}{" "}
                • PNG, JPG, JPEG حتى 5MB لكل{" "}
                {type === "video" ? "فيديو" : "صورة"}
              </p>
            </div>
            {images.length < maxImages && (
              <div className="flex items-center gap-2 text-primaryGreen">
                <FaPlus className="text-sm" />
                <span className="text-sm font-medium">إضافة صور</span>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Image Previews */}
      {images.length > 0 && (
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4">
          {previews.map((preview, index) => (
            <div key={index} className="relative group">
              <div className="aspect-square rounded-lg overflow-hidden border-2 border-gray-200">
                {type === "video" ? (
                  <div className="flex items-center justify-center w-full h-full">
                    <FaFileVideo className="text-2xl text-primaryGreen w-[100px] h-[100px]" />
                  </div>
                ) : (
                  <img
                    src={preview}
                    alt={`معاينة ${index + 1}`}
                    className="w-full h-full object-cover"
                  />
                )}
              </div>
              <button
                type="button"
                onClick={() => removeImage(index)}
                className="absolute top-2 right-2 w-6 h-6 bg-red-500 text-white rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-200 hover:bg-red-600"
              >
                <FaTrash className="text-xs" />
              </button>
              <div className="absolute bottom-2 left-2 bg-black/70 text-white text-xs px-2 py-1 rounded">
                {index + 1}
              </div>
            </div>
          ))}
        </div>
      )}

      {error && <p className="text-sm text-red-500 px-3">{error}</p>}

      {images.length > 0 && type !== "video" && (
        <div className="flex items-center justify-between text-sm text-gray-600 bg-gray-50 p-3 rounded-lg">
          <span>تم اختيار {images.length} صورة</span>
          <button
            type="button"
            onClick={() => {
              onChange([]);
              setPreviews([]);
            }}
            className="text-red-500 hover:text-red-700 font-medium"
          >
            حذف الكل
          </button>
        </div>
      )}
    </div>
  );
}

export default ImageUpload;
