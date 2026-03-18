import { useEffect } from "react";
import Header from "./Header";
import { CssBaseline, Container } from "@mui/material";
import { Outlet } from "react-router-dom";
import { ToastContainer } from "react-toastify";
import 'react-toastify/dist/ReactToastify.css';
import { useAppDispatch } from "../store/store";
import { fetchCart } from "../store/cartSlice";
import { fetchCurrentUser } from "../store/accountSlice";

function App() {
  const dispatch = useAppDispatch();

  useEffect(() => {
    // Uygulama başladığında token varsa LocalStorage'dan kullanıcıyı çek
    dispatch(fetchCurrentUser());
    
    // Sepeti Redux'a yükle (misafir veya giriş yapmış kullanıcı)
    dispatch(fetchCart());
  }, [dispatch]);

  return (
    <>
      <ToastContainer position="bottom-right" hideProgressBar theme="colored" />
      <CssBaseline />
      <Header />
      <Container>
        <Outlet />
      </Container>
    </>
  );
}

export default App;