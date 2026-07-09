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
      },
      {
        path: "/buildings",
        children: [
          {
            index: true,
            element: <Building />,
          },
          {
            path: ":buildingId/floor",
            children: [
              {
                index: true,
                element: <FloorRoomManagementScreen />,
              },
              {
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
