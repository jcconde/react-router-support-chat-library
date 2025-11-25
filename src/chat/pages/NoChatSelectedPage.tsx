export const NoChatSelectedPage = () => {
  return (
    <div className="flex h-full items-center justify-center">
      <div className="flex flex-col items-center gap-2">
        <h1 className="text-2xl font-bold">No chat selected</h1>
        <p className="text-muted-foreground">
          Select a chat from the sidebar to start messaging.
        </p>
      </div>
    </div>
  )
}

export default NoChatSelectedPage;