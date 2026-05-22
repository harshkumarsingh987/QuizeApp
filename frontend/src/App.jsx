 import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Quiz from "./pages/Quiz";
import ProtectedRoute from "./components/ProtectedRoute";
import Result from "./pages/Result";
import { AuthProvider } from "./context/AuthContext";
import Profile from "./pages/Profile";
import AIChatBot from "./components/AIChatBot";
import AIHelp from "./pages/AIHelp";
function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Routes>

          {/* Public routes */}
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/" element={<Home />} />
          <Route path="/ai-help" element={<AIHelp />} />

          {/* 🔒 Protected routes */}
          <Route element={<ProtectedRoute />}>
            <Route path="/quiz" element={<Quiz />} />
            <Route path="/result" element={<Result />} />
            <Route path="/profile" element={<Profile />} />
            <Route path="/ai-chat" element={<AIChatBot />} />
          </Route>

        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
}

export default App;