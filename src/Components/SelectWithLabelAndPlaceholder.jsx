import Box from "@mui/material/Box";
import FormControl from "@mui/material/FormControl";
import InputLabel from "@mui/material/InputLabel";
import MenuItem from "@mui/material/MenuItem";
import Select from "@mui/material/Select";
import * as React from "react";

function SelectWithLabelAndPlaceholder(props) {
  const [value, setValue] = React.useState("");

  const handleChange = (event) => {
    setValue(event.target.value);
  };

  return (
    <Box sx={{ minWidth: 372 }}>
      <InputLabel id="demo-select-label">{props.label}</InputLabel>
      <FormControl fullWidth>
        <Select
          //   labelId="demo-select-label"
          //   id="demo-select"
          value={value}
          label=""
          onChange={handleChange}
          displayEmpty // Important for showing placeholder when value is empty
          renderValue={(selected) => {
            if (selected.length === 0) {
              return <em>Select {props.label}</em>; // Placeholder content
            }
            return selected;
          }}
        >
          <MenuItem value="">
            <em>None</em>
            {/* This is for the "None" option, not the placeholder */}
          </MenuItem>
          <MenuItem>Active</MenuItem>
          <MenuItem>Inactive</MenuItem>
        </Select>
      </FormControl>
    </Box>
  );
}

export default SelectWithLabelAndPlaceholder;
