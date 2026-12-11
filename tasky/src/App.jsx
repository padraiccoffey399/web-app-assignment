import { BrowserRouter, Route, Routes, Navigate } from "react-router";
import ProtectedRoutes from "./protectedRoutes";
import LoginPage from "./pages/loginPage";
import SignupPage from "./pages/signupPage";
import PlacesPage from "./pages/tasksPage";
import StartPage from "./pages/startPage";
import Header from "./components/SiteHeader";
import ProfilePage from "./pages/profilePage";
import SavedPlacesPage from './pages/savedPlacesPage';
import './App.css';

const App = () => {
  return (
    <BrowserRouter>
      <Header />
      <Routes>
          <Route path="/" element={< StartPage />} />
          <Route path="/login" element={< LoginPage />} />
          <Route path="/signup" element={< SignupPage />} />
          <Route path="/profile" element={< ProfilePage />} />
          <Route element={<ProtectedRoutes />}>
            <Route path="/places" element={< PlacesPage />} />
            <Route path="/saved" element={<SavedPlacesPage />} />
          </Route>
          <Route path="*" element={<Navigate to="/" />} />
        </Routes>

    </BrowserRouter>
  );
};

export default App;
