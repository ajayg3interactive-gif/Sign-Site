import { Box, InputLabel, TextField } from "@mui/material";
import { AdapterDayjs } from "@mui/x-date-pickers/AdapterDayjs";
import { DatePicker } from "@mui/x-date-pickers/DatePicker";
import { DemoContainer } from "@mui/x-date-pickers/internals/demo";
import { LocalizationProvider } from "@mui/x-date-pickers/LocalizationProvider";

import React, { useState } from "react";

import { Editor } from "primereact/editor";
import dayjs from "dayjs";

export const SimpleField = (params) => {
  return (
    <Box sx={{ display: "flex", flexDirection: "column" }}>
      <InputLabel sx={{ mb: 1 }}>{params.label}</InputLabel>
      <TextField
        error={params.error}
        helperText={params.helperText}
        variant="outlined"
        placeholder={params.label}
        name={params.name}
        value={params.value}
        onChange={params.onChange}
        sx={{ width: `${params.width || "100%"}` }}
      />
    </Box>
  );
};

export const SimpleTestArea = (params) => {
  return (
    <Box sx={{ display: "flex", flexDirection: "column" }}>
      <InputLabel sx={{ mb: 1 }}>{params.label}</InputLabel>
      <TextField
        // required
        variant="outlined"
        minRows={4}
        multiline
        placeholder={params.label}
        name={params.name}
        value={params.value}
        onChange={params.onChange}
        error={params.error}
        helperText={params.helperText}
      />
    </Box>
  );
};

export const SimpleDatePicker = ({ name, label, value, onChange }) => {
  return (
    <Box>
      <LocalizationProvider dateAdapter={AdapterDayjs}>
        <InputLabel sx={{ mb: 1 }}>{label}</InputLabel>
        <DemoContainer components={["DatePicker"]}>
          <DatePicker
            label={label}
            value={value ? dayjs(value) : null}
            onChange={(newValue) =>
              onChange({
                target: {
                  name,
                  value: newValue ? newValue.format("YYYY-MM-DD") : "",
                },
              })
            }
            sx={{ width: "372px" }}
          />
        </DemoContainer>
      </LocalizationProvider>
    </Box>
  );
};

export const RichTextField = ({ name, value, onChange }) => {
  // const [text, setText] = useState("");
  return (
    <>
      <Editor
        value={value || ""}
        onTextChange={(e) => onChange({ target: { name, value: e.htmlValue } })}
        style={{ height: "110px" }}
      />
    </>
  );
};
