import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import { RouterProvider } from 'react-router-dom'
import { router } from './router/Routes.tsx'
import { ToastContainer } from 'react-toastify'
import 'react-toastify/dist/ReactToastify.css'
import { Provider } from 'react-redux'
import { store } from './store/store.ts'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    {/* Redux store tüm uygulamayı sarar */}
    <Provider store={store}>
      <RouterProvider router={router} />
      <ToastContainer position="bottom-right" hideProgressBar theme="colored" />
    </Provider>
  </StrictMode>,
)
