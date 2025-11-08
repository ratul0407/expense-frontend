import App from "@/App";
import { Button } from "@/components/ui/button";
import Dashboard from "@/pages/Dashboard";
import Login from "@/pages/Login";
import { createBrowserRouter, Link } from "react-router";

const router = createBrowserRouter([
  {
    path: "/",
    Component: App,
    children: [
      {
        index: true,
        element: (
          <div className="flex items-center justify-center min-h-[90vh]">
            <Link to="/login">
              <Button>Login to your account</Button>
            </Link>
          </div>
        ),
      },
      {
        path: "/login",
        Component: Login,
      },
      {
        path: "/dashboard",
        Component: Dashboard,
      },
    ],
  },
]);

export default router;
