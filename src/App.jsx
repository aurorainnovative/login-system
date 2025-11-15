import { useState } from "react"
import LoginForm from "./components/LoginForm"
import WelcomeUi from "./components/WelcomeUi"


function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  return (
   <div className="w-full h-screen flex items-center justify-center">
      {
        isLoggedIn ? <WelcomeUi/> : <LoginForm setIsLoggedIn={setIsLoggedIn} />
      }
   </div>
  )
}

export default App
