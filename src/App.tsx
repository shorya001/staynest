import "./App.css";
import { createBrowserRouter, RouterProvider } from "react-router-dom";

import Building from "./pages/Building";
import Dashboard from "./pages/Dashboard";
import AppLayout from "./components/layout/AppLayout";
import { DarkModeContextProvider } from "./context/DarkModeContext";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import AppToaster from "./components/shared/AppToaster";
import FloorRoomManagementScreen from "./features/buildings/screens/FloorRoomManagementScreen";

const Router = createBrowserRouter([
  {
    element: <AppLayout />,
    children: [
      {
        path: "/",
        element: <Dashboard />,
        handle: { breadcrumb: "Home" },
      },
      {
        path: "/buildings",
        handle: { breadcrumb: "Buildings" },
        children: [
          {
            index: true,
            element: <Building />, // Example URL: /buildings
          },
          {
            path: ":buildingId/floor",
            handle: {
              breadcrumb: "Floors",
            },
            children: [
              {
                // Example URL: /buildings/123/floor
                // params: { buildingId: "123" }, floorId: undefined
                index: true,
                element: <FloorRoomManagementScreen />,
              },
              {
                // Example URL: /buildings/123/floor/456
                // params: { buildingId: "123", floorId: "456" }
                path: ":floorId",
                element: <FloorRoomManagementScreen />,
              },
            ],
          },
        ],
      },
    ],
  },
]);

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 10 * 1000,
    },
  },
});

function App() {
  return (
    <>
      <DarkModeContextProvider>
        <QueryClientProvider client={queryClient}>
          <RouterProvider router={Router} />
          <AppToaster />
        </QueryClientProvider>
      </DarkModeContextProvider>
    </>
  );
}

export default App;
