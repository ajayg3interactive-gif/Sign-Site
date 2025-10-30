import { Box, TextField } from "@mui/material";
import Button from "@mui/material/Button";
import Dialog from "@mui/material/Dialog";
import * as React from "react";
// import Table from '@mui/material/Table';
// import TableContainer from '@mui/material/TableContainer';
import Typography from "@mui/material/Typography";
import {
  Table,
  TableContainer,
  TableHead,
  TableCell,
  TableBody,
} from "@mui/material";
import TableRow from "@mui/material/TableRow";
import SelectWithLabelAndPlaceholder from "./SelectWithLabelAndPlaceholder";

export default function AlertDialog() {
  const [open, setOpen] = React.useState(false);

  const handleClickOpen = () => {
    setOpen(true);
  };

  const handleClose = () => {
    setOpen(false);
  };

  return (
    <>
      <Button variant="outlined" onClick={handleClickOpen}>
        Open Form
      </Button>
      <Dialog
        open={open}
        onClose={handleClose}
        fullWidth={true}
        // aria-labelledby="alert-dialog-title"
        // aria-describedby="alert-dialog-description"
        PaperProps={{
          sx: {
            width: "100%",
            maxWidth: "1196px",
            m: "60px 300px",
          },
        }}
      >
        <Box
          sx={{
            height: "10000px",
            p: "0 24px",
            display: "flex",
            flexDirection: "column",
            gap: "16px",
          }}
        >
          <Box
            sx={{ display: "flex", justifyContent: "space-between", mt: "3px" }}
          >
            <Typography>Create Job</Typography>
            <Typography>X</Typography>
          </Box>

          {/* <Form1></Form1> */}
          <TableContainer
            sx={{ borderRadius: "8px", border: "1px solid #D1D5DB" }}
          >
            <Table sx={{ minWidth: 650 }} aria-label="simple table">
              <TableHead sx={{ bgcolor: "#F5F6FA" }}>
                <TableRow>
                  {/* sx={{fontWeight:'600', fontSize:'16px'}} */}
                  <TableCell
                    align="left"
                    sx={{
                      fontWeight: "600",
                      fontSize: "16px",
                      fontFamily: "Nunito",
                      color: "#4B5563",
                    }}
                  >
                    Name
                  </TableCell>
                  <TableCell
                    align="right"
                    sx={{
                      fontWeight: "600",
                      fontSize: "16px",
                      fontFamily: "Nunito",
                      color: "#4B5563",
                    }}
                  >
                    Quantity
                  </TableCell>
                  <TableCell
                    align="right"
                    sx={{
                      fontWeight: "600",
                      fontSize: "16px",
                      fontFamily: "Nunito",
                      color: "#4B5563",
                    }}
                  >
                    Unit Price
                  </TableCell>
                  <TableCell
                    align="right"
                    sx={{
                      fontWeight: "600",
                      fontSize: "16px",
                      fontFamily: "Nunito",
                      color: "#4B5563",
                    }}
                  >
                    Total Price
                  </TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                <TableRow>
                  {/* sx={{fontWeight:'600', fontSize:'16px'}} */}
                  <TableCell
                    align="left"
                    sx={{
                      fontWeight: "600",
                      fontSize: "16px",
                      fontFamily: "Nunito",
                      color: "#111827",
                    }}
                  >
                    Lorem ip - Apparel
                  </TableCell>
                  <TableCell
                    align="right"
                    sx={{
                      fontWeight: "600",
                      fontSize: "16px",
                      fontFamily: "Nunito",
                      color: "#111827",
                    }}
                  >
                    1
                  </TableCell>
                  <TableCell
                    align="right"
                    sx={{
                      fontWeight: "600",
                      fontSize: "16px",
                      fontFamily: "Nunito",
                      color: "#111827",
                    }}
                  >
                    $12.5
                  </TableCell>
                  <TableCell
                    align="right"
                    sx={{
                      fontWeight: "600",
                      fontSize: "16px",
                      fontFamily: "Nunito",
                      color: "#111827",
                    }}
                  >
                    $12.5
                  </TableCell>
                </TableRow>
              </TableBody>
            </Table>
          </TableContainer>
          {/* <Form2 />*/}
          <Box
            sx={{
              display: "flex",
              justifyContent: "space-between",
            }}
          >
            <Box>
              <label htmlFor="">Job Title</label>
              <TextField
                id="outlined-basic"
                variant="outlined"
                placeholder="Job title"
                sx={{ width: "566px" }}
              />
            </Box>
            <Box>
              <label htmlFor="">Quantity</label>
              <TextField
                id="outlined-basic"
                placeholder="Quantity"
                sx={{ width: "566px" }}
              />
            </Box>
          </Box>
          {/* <Form4 /> */}
          <Box
            sx={{
              display: "flex",
              gap: "16px",
              flexWrap: "wrap",
            }}
          >
            <SelectWithLabelAndPlaceholder label={"Status"} />
            <SelectWithLabelAndPlaceholder label={"Proof Reviewers"} />
            <SelectWithLabelAndPlaceholder label={"Priority"} />
            <SelectWithLabelAndPlaceholder label={"Job color"} />
          </Box>
          {/* <Form5 /> */}
          <Box
            sx={{
              display: "flex",
              gap: "16px",
              borderTop: "1px solid #D9D9D9",
              position: "relative",
              p: "14px 0px",
            }}
          >
            <Typography
              sx={{
                position: "absolute",
                bgcolor: "#fff",
                top: "-13px",
                fontWeight: "700",
                fontSize: "18px",
              }}
            >
              Customer
            </Typography>
            <SelectWithLabelAndPlaceholder label={"Customer"} />
            <SelectWithLabelAndPlaceholder label={"Primary Contact"} />
            <SelectWithLabelAndPlaceholder label={"Customer P O"} />
          </Box>
          <Box
            sx={{
              display: "flex",
              gap: "16px",
              borderTop: "1px solid #D9D9D9",
              position: "relative",
              p: "14px 0px",
            }}
          >
            <Typography
              sx={{
                position: "absolute",
                bgcolor: "#fff",
                top: "-13px",
                fontWeight: "700",
                fontSize: "18px",
              }}
            >
              Dates & Scheduling
            </Typography>
            <SelectWithLabelAndPlaceholder label={"Customer"} />
            <SelectWithLabelAndPlaceholder label={"Primary Contact"} />
            <SelectWithLabelAndPlaceholder label={"Customer P O"} />
          </Box>
        </Box>
        

        {/* <DialogTitle id="alert-dialog-title" sx={{fontWeight:"700", fontSize:'20p'}}>
        {'Create Job'}
        </DialogTitle>
        <DialogContent>hai</DialogContent>
        <DialogActions>
          <Button onClick={handleClose}>Disagree</Button>
          <Button onClick={handleClose} autoFocus>
            Agree
          </Button>
        </DialogActions> */}
      </Dialog>
    </>
  );
}
