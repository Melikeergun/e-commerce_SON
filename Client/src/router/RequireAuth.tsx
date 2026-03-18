import { Navigate, Outlet, useLocation } from "react-router-dom";
import { useAppSelector } from "../store/store";

export default function RequireAuth() {
    const { user } = useAppSelector(state => state.account);
    const location = useLocation();

    if (!user) {
        // Kullanıcı giriş yapmamışsa login sayfasına at ve geldiği yeri unutma
        return <Navigate to="/login" state={{ from: location }} />;
    }

    return <Outlet />;
}
