import { useMemo } from "react";
import { useNavigate } from "react-router-dom";
import { HomeScreen } from "../components/home/HomeScreen";
import { useCurrentDistrict } from "../hooks/useCurrentDistrict";
import { homePageViewModel } from "../mocks/home";
import type { AppTab, HomePageViewModel } from "../types/home";

export function HomeRoute() {
  const navigate = useNavigate();
  const {
    districtName,
    latitude,
    longitude,
    status,
    permissionGranted,
    errorMessage,
    refresh,
  } = useCurrentDistrict();

  const viewModel = useMemo<HomePageViewModel>(() => {
    return {
      ...homePageViewModel,
      header: {
        ...homePageViewModel.header,
        currentLocationName:
          districtName ??
          (status === "error" ? "위치 설정" : homePageViewModel.header.currentLocationName),
      },
      nearbyCourseSection: {
        ...homePageViewModel.nearbyCourseSection,
        errorMessage: status === "error" ? errorMessage ?? undefined : undefined,
      },
    };
  }, [districtName, errorMessage, status]);

  const currentLocation =
    districtName && latitude !== null && longitude !== null
      ? {
          id: "current-location",
          name: districtName,
          latitude,
          longitude,
        }
      : null;

  const handleTabChange = (tab: AppTab) => {
    const routeMap: Record<AppTab, string> = {
      home: "/",
      explore: "/explore",
      run: "/run",
      history: "/history",
      my: "/my",
    };

    navigate(routeMap[tab]);
  };

  return (
    <HomeScreen
      viewModel={viewModel}
      currentLocation={currentLocation}
      locationStatus={status}
      isFirstVisit={!permissionGranted}
      isLocationPermissionGranted={permissionGranted}
      onClickSearch={() => navigate("/explore")}
      onClickCurrentLocation={refresh}
      onClickNotification={() => navigate("/my")}
      onClickRunNearby={() => navigate("/run")}
      onClickCreateAICourse={() => navigate("/ai-course")}
      onClickTheme={() => navigate("/explore")}
      onClickCourse={(courseId) => navigate(`/course/${courseId}`)}
      onClickMoreCourses={() => navigate("/explore")}
      onClickDestination={() => navigate("/explore")}
      onClickRewardStatus={() => navigate("/my")}
      onRetryNearbyCourses={refresh}
      onChangeTab={handleTabChange}
    />
  );
}
