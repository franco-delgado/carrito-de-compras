import React from "react";
import CheckCircleIcon from "@mui/icons-material/CheckCircle";

export default function TestIcon() {
  return (
    <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
      <p>¿MUI Icons funciona?</p>
      <CheckCircleIcon color="success" />
    </div>
  );
}
