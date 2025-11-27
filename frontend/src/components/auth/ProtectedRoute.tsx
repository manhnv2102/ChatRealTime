import { useAuthStore } from "@/stores/useAuthStore";
import { useEffect, useState } from "react";
import { Navigate, Outlet } from "react-router";

const ProtectedRoute = () => {
  const { accessToken, user, loading, reFresh, fetchMe } = useAuthStore();
  const [startting, setStarting] = useState(true);

  const init = async () => {
    if (!accessToken) {
      await reFresh();
    }

    if (accessToken && !user) {
      await fetchMe();
    }

    setStarting(false);
  };

  useEffect(() => {
    init();
  }, []);

  if (startting || loading) {
    return (
      <div className="flex h-screen items-center">Đang tải trang ... </div>
    );
  }

  if (!accessToken) {
    return <Navigate to="/signin" replace />;
  }
  return <Outlet></Outlet>;
};

export default ProtectedRoute;
