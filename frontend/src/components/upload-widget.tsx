import { CLOUDINARY_CLOUD_NAME, CLOUDINARY_UPLOAD_PRESET } from "@/constants";
import { UploadWidgetProps, UploadWidgetValue } from "@/types";
import { UploadCloud } from "lucide-react";
import { useEffect, useRef, useState } from "react";

const UploadWidget = ({
  value = [],
  onChange,
  disabled = false,
}: UploadWidgetProps) => {
  const widgetRef = useRef<CloudinaryWidget | null>(null); // wcześniejszy stan/wartość widgetu?
  const onChangeRef = useRef(onChange);

  // browser ui images
  const [preview, setPreview] = useState<UploadWidgetValue[]>(value); // podgląd obrazu / obrazów w ui przeglądarki
  // const [deleteToken, setDeleteToken] = useState<string | null>(null); // token do usunięcia zasoby z couldinary
  // const [isRemoving, setIsRemoving] = useState(false);

  useEffect(() => {
    setPreview(value);
    // if (!value) setDeleteToken(null);
  }, [value]);

  useEffect(() => {
    onChangeRef.current = onChange;
  }, [onChange]);

  useEffect(() => {
    if (typeof window === "undefined") return;

    const initializeWidget = () => {
      if (!window.cloudinary || widgetRef.current) return false;

      widgetRef.current = window.cloudinary.createUploadWidget(
        {
          cloudName: CLOUDINARY_CLOUD_NAME,
          uploadPreset: CLOUDINARY_UPLOAD_PRESET,
          multiple: true,
          folder: "uploads",
          maxFileSize: 5000000,
          clientAllowedFormats: ["png", "jpg", "jpeg", "webp"],
        },
        (error, result) => {
          if (!error && result.event === "success") {
            const payload: UploadWidgetValue = {
              url: result.info.secure_url,
              publicId: result.info.public_id,
            };

            // setPreview(payload);

            // setDeleteToken(result.info.delete_token ?? null); // null jeśli result.info.delete_token nie istnieje

            onChangeRef.current?.(payload);
          }
        },
      );

      return true;
    };

    if (initializeWidget()) return;

    const intervalId = window.setInterval(() => {
      if (initializeWidget()) {
        window.clearInterval(intervalId);
      }
    }, 500);

    return () => window.clearInterval(intervalId);
  }, []);

  const openWidget = () => {
    if (!disabled) widgetRef.current?.open();
  };

  // const removeFromCloudinary = async () => {};

  return (
    <div className="space-y-2 mb-7">
      <div
        className="upload-dropzone"
        role="button"
        tabIndex={0}
        onClick={openWidget}
        onKeyDown={(event) => {
          if (event.key === "Enter") {
            event.preventDefault();
            openWidget();
          }
        }}
      >
        <div className="upload-prompt">
          <UploadCloud className="icon" />
          <div>
            <p>Click to upload photo</p>
            <p>PNG, JPG, WEBP up to 5MB</p>
          </div>
        </div>
      </div>

      {/* images preview */}

      {preview ? (
        <div className="upload-preview">
          {preview.map((image) => (
            <div key={image.publicId} className="upload-single-preview">
              <img src={image.url} alt="Uploaded file" />
            </div>
          ))}
        </div>
      ) : (
        ""
      )}
    </div>
  );
};

export default UploadWidget;
