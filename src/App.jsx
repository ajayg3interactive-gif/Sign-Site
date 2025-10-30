import { Box, Button } from "@mui/material";
import "./App.css";
import { useState } from "react";
import Form from "./Components/Form";

function App() {
  return (
    <Box
      sx={{
        height: "100vh",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        alignItems: "center",
        // position: "relative",
      }}
    >
      <Form />
    </Box>
  );
}

export default App;
