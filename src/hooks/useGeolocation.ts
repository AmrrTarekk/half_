import { useEffect, useCallback, useRef } from "react";
import { useAppDispatch, useAppSelector } from "@redux/store";
import {
  setLoadingLocation,
  setLocationSuccess,
  setLocationError,
  setPermissionGranted,
  setPermissionDenied,
  updateLocation,
  clearLocationData,
} from "@redux/reducers/geolocation";

interface UseGeolocationOptions {
  enableHighAccuracy?: boolean;
  timeout?: number;
  maximumAge?: number;
  watchPosition?: boolean;
  autoFetch?: boolean;
}

interface GeolocationReturn {
  latitude: number | null;
  longitude: number | null;
  accuracy: number | null;
  isLoading: boolean;
  error: string | null;
  timestamp: number | null;
  hasPermission: boolean | null;
  getCurrentLocation: () => void;
  clearLocation: () => void;
}

export const useGeolocation = (
  options: UseGeolocationOptions = {}
): GeolocationReturn => {
  const dispatch = useAppDispatch();
  const geolocationState = useAppSelector((state) => state.Geolocation);

  const {
    enableHighAccuracy = true,
    timeout = 10000,
    maximumAge = 300000, // 5 minutes
    watchPosition = false,
    autoFetch = true,
  } = options;

  const watchIdRef = useRef<number | null>(null);

  const handleSuccess = useCallback(
    (position: GeolocationPosition) => {
      const { latitude, longitude, accuracy } = position.coords;
      const timestamp = position.timestamp;

      dispatch(
        setLocationSuccess({
          latitude,
          longitude,
          accuracy,
          timestamp,
        })
      );
    },
    [dispatch]
  );

  const handleError = useCallback(
    (error: GeolocationPositionError) => {
      let errorMessage = "Unknown geolocation error";

      switch (error.code) {
        case error.PERMISSION_DENIED:
          errorMessage = "User denied the request for Geolocation";
          dispatch(setPermissionDenied());
          break;
        case error.POSITION_UNAVAILABLE:
          errorMessage = "Location information is unavailable";
          break;
        case error.TIMEOUT:
          errorMessage = "The request to get user location timed out";
          break;
        default:
          errorMessage = error.message || "An unknown error occurred";
          break;
      }

      dispatch(setLocationError(errorMessage));
    },
    [dispatch]
  );

  const getCurrentLocation = useCallback(() => {
    if (!navigator.geolocation) {
      dispatch(
        setLocationError("Geolocation is not supported by this browser")
      );
      return;
    }

    dispatch(setLoadingLocation());

    const positionOptions: PositionOptions = {
      enableHighAccuracy,
      timeout,
      maximumAge,
    };

    navigator.geolocation.getCurrentPosition(
      handleSuccess,
      handleError,
      positionOptions
    );
  }, [
    enableHighAccuracy,
    timeout,
    maximumAge,
    handleSuccess,
    handleError,
    dispatch,
  ]);

  const startWatching = useCallback(() => {
    if (!navigator.geolocation) {
      dispatch(
        setLocationError("Geolocation is not supported by this browser")
      );
      return;
    }

    const positionOptions: PositionOptions = {
      enableHighAccuracy,
      timeout,
      maximumAge,
    };

    watchIdRef.current = navigator.geolocation.watchPosition(
      (position) => {
        const { latitude, longitude, accuracy } = position.coords;
        const timestamp = position.timestamp;

        // Use updateLocation for watch updates to avoid changing loading state
        dispatch(
          updateLocation({
            latitude,
            longitude,
            accuracy,
            timestamp,
          })
        );
      },
      handleError,
      positionOptions
    );
  }, [enableHighAccuracy, timeout, maximumAge, handleError, dispatch]);

  const stopWatching = useCallback(() => {
    if (watchIdRef.current !== null) {
      navigator.geolocation.clearWatch(watchIdRef.current);
      watchIdRef.current = null;
    }
  }, []);

  const clearLocation = useCallback(() => {
    stopWatching();
    dispatch(clearLocationData());
  }, [dispatch, stopWatching]);

  // Check permissions on mount
  useEffect(() => {
    const checkPermissions = async () => {
      if ("permissions" in navigator) {
        try {
          const permission = await navigator.permissions.query({
            name: "geolocation",
          });

          if (permission.state === "granted") {
            dispatch(setPermissionGranted());
          } else if (permission.state === "denied") {
            dispatch(setPermissionDenied());
          }

          // Listen for permission changes
          permission.addEventListener("change", () => {
            if (permission.state === "granted") {
              dispatch(setPermissionGranted());
            } else if (permission.state === "denied") {
              dispatch(setPermissionDenied());
              stopWatching();
            }
          });
        } catch (error) {
          // Permissions API not supported, will handle through geolocation API
          console.warn(error, "Permissions API not supported");
        }
      }
    };

    checkPermissions();
  }, [dispatch, stopWatching]);

  // Auto-fetch location on mount if enabled
  useEffect(() => {
    if (autoFetch && geolocationState.hasPermission !== false) {
      getCurrentLocation();
    }
  }, [autoFetch, getCurrentLocation, geolocationState.hasPermission]);

  // Start/stop watching based on watchPosition option
  useEffect(() => {
    if (watchPosition && geolocationState.hasPermission === true) {
      startWatching();
    } else {
      stopWatching();
    }

    return () => {
      stopWatching();
    };
  }, [
    watchPosition,
    startWatching,
    stopWatching,
    geolocationState.hasPermission,
  ]);

  return {
    latitude: geolocationState.latitude,
    longitude: geolocationState.longitude,
    accuracy: geolocationState.accuracy,
    isLoading: geolocationState.isLoading,
    error: geolocationState.error,
    timestamp: geolocationState.timestamp,
    hasPermission: geolocationState.hasPermission,
    getCurrentLocation,
    clearLocation,
  };
};
