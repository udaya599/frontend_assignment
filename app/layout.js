"use client";

import { useMemo, useState } from "react";
import { ThemeProvider, createTheme, CssBaseline } from "@mui/material";
import Navbar from "./components/Navbar";

export default function RootLayout({ children }) {
  const [darkMode, setDarkMode] = useState(false);

  const theme = useMemo(
    () =>
      createTheme({
        palette: {
          mode: darkMode ? "dark" : "light",
          primary: { main: "#6a0dad" },
        },
        shape: { borderRadius: 10 },
      }),
    [darkMode]
  );

  return (
    <html>
      <body>
        <ThemeProvider theme={theme}>
          <CssBaseline />
          <Navbar darkMode={darkMode} setDarkMode={setDarkMode} />

          <div
            style={{
              maxWidth: "1200px",
              margin: "0 auto",
              padding: "24px",
            }}
          >
            {children}
          </div>
        </ThemeProvider>
      </body>
    </html>
  );
}