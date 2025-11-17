import { BrowserRouter, Navigate, Route, Routes } from "react-router";
import { AuthLayout } from "@/auth/layout/AuthLayout.tsx";

export const AppRouter = () => {
  return (
    <BrowserRouter>
      <Routes>
        <Route path='auth' element={<AuthLayout/>}>
          {/*<Route path="login" element={<Login/>}/>*/}
          {/*<Route path="register" element={<Register/>}/>*/}
        </Route>

        <Route path="/" element={<Navigate to="/auth" />}></Route>
        <Route path="*" element={<Navigate to="/auth" />}></Route>
      </Routes>
    </BrowserRouter>
  )
}