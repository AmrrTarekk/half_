import { LazyLoadImage } from "react-lazy-load-image-component";
import styles from "./styles.module.scss";
import ImagePlaceHolder from "@assets/image/propertyPlaceholderImage.png";
import { useCallback, useState } from "react";

type ImagePropsType = React.ImgHTMLAttributes<HTMLImageElement> & {
  imageLoadingCover?: string;
};

function Image({
  alt = "this image about something",
  src,
  className,
  imageLoadingCover,
  ...props
}: ImagePropsType) {
  const [loadingImage, setLoadingImage] = useState(true);

  const imageOnErrorHandlerProperty = useCallback(
    (event: React.SyntheticEvent<HTMLImageElement, Event>) => {
      event.currentTarget.src = ImagePlaceHolder;
    },
    []
  );
  return (
    <>
      {imageLoadingCover === "cities" ? (
        <div
          className={`${styles.loading} ${
            loadingImage ? styles.loadingCity : ""
          }`}
        >
          <LazyLoadImage
            src={src}
            alt={alt}
            className={className}
            {...props}
            onLoad={() => setLoadingImage(false)}
            onError={imageOnErrorHandlerProperty}
          />
        </div>
      ) : (
        <img
          alt={alt}
          src={src}
          className={className}
          loading={"lazy"}
          {...props}
        />
      )}
    </>
  );
}

export default Image;
