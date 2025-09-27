import { useFavoritesMutations } from "@features/Favorites/hooks/useFavoritesMutations";
import { useToast } from "@hooks/useToast";
import { GoHeart } from "react-icons/go";
import styles from "./styles.module.scss";
import { GoHeartFill } from "react-icons/go";
import { useState } from "react";
import { useQueryClient } from "@tanstack/react-query";

type Props = {
  advertisement: TAdvertisement;
  location?: string;
};

function FavoriteButton({ advertisement, location }: Props) {
  const [isLiked, setIsLiked] = useState(advertisement.is_favorite || false);
  const { addToFavorites, removeFromFavorites } = useFavoritesMutations();
  const { ErrorToast, SuccessToast } = useToast();
  const queryClient = useQueryClient();

  const handleAddToFavorites = () => {
    if (location) {
      queryClient.setQueryData([location, advertisement.id], (prev: any) => ({
        ...prev,
        data: {
          ...prev.data,
          is_favorite: true,
        },
      }));
    }
    addToFavorites.mutate(advertisement.id, {
      onError: (error) => {
        ErrorToast({
          message: error.message || "حدث خطأ أثناء إضافة الإعلان إلى المفضلة",
          duration: 1500,
        });
      },
      onSuccess: () => {
        setIsLiked(true);
        SuccessToast({
          message: "تم إضافة الإعلان إلى المفضلة",
          duration: 1000,
        });
      },
    });
  };

  const handleRemoveFromFavorites = () => {
    if (location) {
      queryClient.setQueryData([location, advertisement.id], (prev: any) => ({
        ...prev,
        data: {
          ...prev.data,
          is_favorite: false,
        },
      }));
    }
    removeFromFavorites.mutate(advertisement.id, {
      onError: (error) => {
        ErrorToast({
          message: error.message || "حدث خطأ أثناء إزالة الإعلان من المفضلة",
          duration: 1500,
        });
      },
      onSuccess: () => {
        setIsLiked(false);
        SuccessToast({
          message: "تم إزالة الإعلان من المفضلة",
          duration: 1000,
        });
      },
    });
  };
  return (
    <button
      onClick={(e) => {
        e.preventDefault();
      }}
      className={styles.likeButton}
      disabled={addToFavorites.isPending || removeFromFavorites.isPending}
    >
      {isLiked ? (
        <GoHeartFill
          className={`${styles.heartIcon} ${styles.animateLike}`}
          color="#F41F52"
          onClick={handleRemoveFromFavorites}
        />
      ) : (
        <GoHeart className={styles.heartIcon} onClick={handleAddToFavorites} />
      )}
    </button>
  );
}

export default FavoriteButton;
