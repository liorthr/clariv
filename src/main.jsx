import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { AuthProvider } from "./lib/auth.jsx";
import { ProgressProvider } from "./lib/progress.jsx";
import RequireAuth from "./components/RequireAuth.jsx";
import AppLayout from "./components/AppLayout.jsx";
import Funnel from "./pages/form/Funnel.jsx";
import Login from "./pages/Login.jsx";
import Dashboard from "./pages/Dashboard.jsx";
import Tracks from "./pages/Tracks.jsx";
import Track from "./pages/Track.jsx";
import Lesson from "./pages/Lesson.jsx";
import Help from "./pages/Help.jsx";
import Profile from "./pages/Profile.jsx";
import Admin from "./pages/Admin.jsx";
import Merci from "./pages/Merci.jsx";
import Abonnement from "./pages/Abonnement.jsx";
import NotFound from "./pages/NotFound.jsx";
import "./index.css";

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <BrowserRouter>
      <AuthProvider>
        <ProgressProvider>
          <Routes>
            {/* Pages publiques */}
            <Route path="/form" element={<Funnel />} />
            <Route path="/quiz" element={<Navigate to="/form" replace />} />
            <Route path="/connexion" element={<Login />} />
            <Route path="/inscription" element={<Login />} />
            <Route path="/abonnement" element={<RequireAuth paid={false}><Abonnement /></RequireAuth>} />
            <Route path="/merci" element={<RequireAuth paid={false}><Merci /></RequireAuth>} />

            {/* Lecteur de leçon : plein écran, avec sa propre barre */}
            <Route
              path="/lecon/:trackId/:lessonId"
              element={
                <RequireAuth>
                  <Lesson />
                </RequireAuth>
              }
            />

            {/* Plateforme (connexion obligatoire) */}
            <Route
              element={
                <RequireAuth>
                  <AppLayout />
                </RequireAuth>
              }
            >
              <Route path="/" element={<Dashboard />} />
              <Route path="/parcours" element={<Tracks />} />
              <Route path="/parcours/:trackId" element={<Track />} />
              <Route path="/aide" element={<Help />} />
              <Route path="/profil" element={<Profile />} />
              <Route
                path="/admin"
                element={
                  <RequireAuth admin>
                    <Admin />
                  </RequireAuth>
                }
              />
            </Route>

            <Route path="*" element={<NotFound />} />
          </Routes>
        </ProgressProvider>
      </AuthProvider>
    </BrowserRouter>
  </React.StrictMode>
);
