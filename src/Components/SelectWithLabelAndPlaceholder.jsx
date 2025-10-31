import Box from "@mui/material/Box";
import FormControl from "@mui/material/FormControl";
import InputLabel from "@mui/material/InputLabel";
import MenuItem from "@mui/material/MenuItem";
import Select from "@mui/material/Select";
import * as React from "react";

function SelectWithLabelAndPlaceholder({
  label,
  name,
  value,
  onChange,
  error,
  helperText,
}) {
  return (
    <Box sx={{ minWidth: 372 }}>
      <InputLabel>{label}</InputLabel>
      <FormControl fullWidth>
        <Select
          id={`${name}-select`}
          value={value || ""}
          onChange={(e) =>
            onChange({
              target: { name, value: e.target.value },
            })
          }
          displayEmpty
          error={error}
          renderValue={(selected) => {
            if (!selected) {
              return <em>Select {label}</em>;
            }
            return selected;
          }}
        >
          <MenuItem value="">
            <em>None</em>
          </MenuItem>
          <MenuItem value="Active">Active</MenuItem>
          <MenuItem value="Inactive">Inactive</MenuItem>
        </Select>
      </FormControl>
    </Box>
  );
}

export default SelectWithLabelAndPlaceholder;
