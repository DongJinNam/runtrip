import { useCallback, useEffect, useState } from "react";
import type { LocationStatus } from "../types/home";
import { reverseGeocodeToDistrict } from "../lib/location";

type CurrentDistrictState = {
  districtName: string | null;
  latitude: number | null;
  longitude: number | null;
  status: LocationStatus;
  permissionGranted: boolean;
  errorMessage: string | null;
};

const initialState: CurrentDistrictState = {
  districtName: null,
  latitude: null,
  longitude: null,
  status: "idle",
  permissionGranted: false,
  errorMessage: null,
};

export function useCurrentDistrict() {
  const [state, setState] = useState<CurrentDistrictState>(initialState);

  const refresh = useCallback(() => {
    if (!navigator.geolocation) {
      setState((prev) => ({
        ...prev,
        status: "error",
        errorMessage: "브라우저에서 위치 정보를 지원하지 않습니다.",
      }));
      return;
    }

    setState((prev) => ({
      ...prev,
      status: "loading",
      errorMessage: null,
    }));

    navigator.geolocation.getCurrentPosition(
      async (position) => {
        try {
          const { latitude, longitude } = position.coords;
          const districtName = await reverseGeocodeToDistrict(latitude, longitude);

          setState({
            districtName,
            latitude,
            longitude,
            status: "success",
            permissionGranted: true,
            errorMessage: null,
          });
        } catch (error) {
          setState((prev) => ({
            ...prev,
            latitude: position.coords.latitude,
            longitude: position.coords.longitude,
            status: "error",
            permissionGranted: true,
            errorMessage:
              error instanceof Error
                ? error.message
                : "현재 위치 주소를 확인하지 못했습니다.",
          }));
        }
      },
      (error) => {
        const denied = error.code === error.PERMISSION_DENIED;

        setState((prev) => ({
          ...prev,
          status: "error",
          permissionGranted: !denied,
          errorMessage: denied
            ? "위치 권한이 허용되지 않았습니다."
            : "현재 위치를 가져오지 못했습니다.",
        }));
      },
      {
        enableHighAccuracy: true,
        timeout: 10000,
        maximumAge: 300000,
      },
    );
  }, []);

  useEffect(() => {
    refresh();
  }, [refresh]);

  return {
    ...state,
    refresh,
  };
}
