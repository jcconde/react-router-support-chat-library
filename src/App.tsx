import { AuthLayout } from "@/auth/layout/AuthLayout.tsx";
import ChatLayout from "@/chat/layout/ChatLayout.tsx";
import ChatPage from "@/chat/pages/ChatPage.tsx";

function App() {
  return (
    <>
      {/*<AuthLayout />*/}
      <ChatLayout>
        <ChatPage/>
      </ChatLayout>
    </>
  )
}

export default App
