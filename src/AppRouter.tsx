import { BrowserRouter, Navigate, Route, Routes } from "react-router";
import { AuthLayout } from "@/auth/layout/AuthLayout.tsx";
import { LoginPage } from "@/auth/pages/LoginPage.tsx";
import { RegisterPage } from "@/auth/pages/RegisterPage.tsx";

export const AppRouter = () => {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/auth" element={<AuthLayout/>}>
          <Route index element={<LoginPage />}/>
          <Route path="/auth/register" element={<RegisterPage />}/>
        </Route>

        <Route path="/" element={<Navigate to="/auth" />}></Route>
        <Route path="*" element={<Navigate to="/auth" />}></Route>
      </Routes>
    </BrowserRouter>
  )
}