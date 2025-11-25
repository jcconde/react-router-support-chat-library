import { lazy, Suspense } from "react";
import { BrowserRouter, Navigate, Route, Routes } from "react-router";

import { AuthLayout } from "@/auth/layout/AuthLayout";
import { LoginPage } from "@/auth/pages/LoginPage";
import { RegisterPage } from "@/auth/pages/RegisterPage";

import { sleep } from "@/lib/sleep";

const ChatLayout = lazy( async() => {
  await sleep(1500);
  return import("./chat/layout/ChatLayout")
});

const ChatPage = lazy( async() => {
  return import("./chat/pages/ChatPage")
});

const NoChatSelectedPage = lazy( async() => {
  return import("./chat/pages/NoChatSelectedPage")
});

export const AppRouter = () => {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/auth" element={<AuthLayout/>}>
          <Route index element={<LoginPage />}/>
          <Route path="/auth/register" element={<RegisterPage />}/>
        </Route>

        <Route path="/chat" element={
          <Suspense fallback={
            <div className="flex min-h-screen items-center justify-center">
              <div className="h-16 w-16 animate-spin rounded-full border-4 border-muted border-t-primary"></div>
            </div>
          }>
            <ChatLayout/>
          </Suspense>
        }>
          <Route index element={<NoChatSelectedPage />}/>
          <Route path="/chat/:clientId" element={<ChatPage />}/>
        </Route>

        <Route path="/" element={<Navigate to="/auth" />}></Route>
        <Route path="*" element={<Navigate to="/auth" />}></Route>
      </Routes>
    </BrowserRouter>
  )
}