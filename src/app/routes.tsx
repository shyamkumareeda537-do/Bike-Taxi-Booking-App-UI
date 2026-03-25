import { createBrowserRouter } from "react-router";
import SplashScreen from "./screens/SplashScreen";
import LoginScreen from "./screens/LoginScreen";
import HomeScreen from "./screens/HomeScreen";
import LocationSelectionScreen from "./screens/LocationSelectionScreen";
import RideSelectionScreen from "./screens/RideSelectionScreen";
import SearchingRideScreen from "./screens/SearchingRideScreen";
import DriverAssignedScreen from "./screens/DriverAssignedScreen";
import RideInProgressScreen from "./screens/RideInProgressScreen";
import PaymentScreen from "./screens/PaymentScreen";
import RatingScreen from "./screens/RatingScreen";
import RideHistoryScreen from "./screens/RideHistoryScreen";
import ProfileScreen from "./screens/ProfileScreen";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: SplashScreen,
  },
  {
    path: "/login",
    Component: LoginScreen,
  },
  {
    path: "/home",
    Component: HomeScreen,
  },
  {
    path: "/location",
    Component: LocationSelectionScreen,
  },
  {
    path: "/ride-selection",
    Component: RideSelectionScreen,
  },
  {
    path: "/searching",
    Component: SearchingRideScreen,
  },
  {
    path: "/driver-assigned",
    Component: DriverAssignedScreen,
  },
  {
    path: "/ride-progress",
    Component: RideInProgressScreen,
  },
  {
    path: "/payment",
    Component: PaymentScreen,
  },
  {
    path: "/rating",
    Component: RatingScreen,
  },
  {
    path: "/rides",
    Component: RideHistoryScreen,
  },
  {
    path: "/profile",
    Component: ProfileScreen,
  },
]);
