import { useContext, useEffect } from "react";
import { Navigate, Route, BrowserRouter as Router, Routes } from "react-router";
import {
  Box,
  CircularProgress,
  CssBaseline,
  ThemeProvider,
} from "@mui/material";
import { AuthContext } from "react-oauth2-code-pkce";
import { useDispatch, useSelector } from "react-redux";
import { logOut as clearCredentials, setCredentials } from "./store/authSlice";
import { theme } from "./theme";
import { Layout } from "./components/Layout";
import { LoginPage } from "./pages/LoginPage";
import { DashboardPage } from "./pages/DashboardPage";
import { ActivityDetailPage } from "./pages/ActivityDetailPage";

function App() {
  const { token, tokenData, logIn, logOut, loginInProgress } =
    useContext(AuthContext);
  const dispatch = useDispatch();
  const storedToken = useSelector((state) => state.auth.token);
  const userId = useSelector((state) => state.auth.userId);

  // true once Redux and localStorage hold the current token and userId
  const authReady = Boolean(token && userId && storedToken === token);

  useEffect(() => {
    if (token && tokenData) {
      dispatch(setCredentials({ token, user: tokenData }));
    }
  }, [token, tokenData, dispatch]);

  const handleLogout = () => {
    dispatch(clearCredentials());
    logOut();
  };

  const spinner = (
    <Box sx={{ minHeight: "100vh", display: "grid", placeItems: "center" }}>
      <CircularProgress />
    </Box>
  );

  let content;
  if (loginInProgress) content = spinner;
  else if (!token)
    content = (
      <LoginPage
        onLogin={() => logIn()}
        onRegister={() => logIn(undefined, { prompt: "Create" })}
      />
    );
  else if (!authReady) content = spinner;
  else {
    content = (
      <Layout user={tokenData} onLogout={handleLogout}>
        <Routes>
          <Route path="/activities" element={<DashboardPage />} />
          <Route path="/activities/:id" element={<ActivityDetailPage />} />
          <Route path="*" element={<Navigate to="/activities" replace />} />
        </Routes>
      </Layout>
    );
  }

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <Router>{content}</Router>
    </ThemeProvider>
  );
}

export default App;
