import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
// import './index.css'
import App from "./App.jsx";
import Signup from "./components/views/signup.jsx";
import Signupsupabase from "./components/supabase/supabaseSignup.jsx";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    {/* <App /> */}
    <Signup />
  </StrictMode>
);
