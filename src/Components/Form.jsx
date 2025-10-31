import { Box } from "@mui/material";
import Button from "@mui/material/Button";
import Dialog from "@mui/material/Dialog";
import * as React from "react";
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
import {
  RichTextField,
  SimpleDatePicker,
  SimpleField,
  SimpleTestArea,
} from "./SimpleComponents";
import { useState } from "react";
import axios from "axios";

export default function AlertDialog() {
  const [open, setOpen] = React.useState(false);

  const handleClickOpen = () => {
    setOpen(true);
  };

  const handleClose = () => {
    setOpen(false);
  };

  const [jobDetails, setJobDetails] = useState({
    jobTitle: "",
    quantity: "",
    billingAttention: "",
    sellingAttention: "",
    installAttention: "",
    designDetails: "",
    productionDetails: "",
    shippingDetails: "",
    dueDate: "",
    productionDue: "",
    artDueDate: "",
    status: "",
    proofReviewers: "",
    priority: "",
    jobColor: "",
    customer: "",
    primaryContact: "",
    customerPO: "",
    billingAddress: "",
    shippingAddress: "",
    installAddress: "",
    shippingMethod: "",
    productionManager: "",
    projectManager: "",
    salesRep: "",
    designer: "",
    richText: "",
  });

  const [errors, setErrors] = useState(false);
  const [helperText, setHelperText] = useState();
  const handleChange = (e) => {
    const { name, value } = e.target;

    setJobDetails((prev) => ({
      ...prev,
      [name]: value,
    }));
    setErrors((prev) => ({
      ...prev,
      [name]: value.trim() === "" ? `${name} is required` : "",
    }));
  };

  const handleShowSave = (e) => {
    e.preventDefault();
    const newErrors = {};
    Object.keys(jobDetails).forEach((key) => {
      if (!jobDetails[key] || jobDetails[key].trim() === "") {
        newErrors[key] = `${key} is required`;
      }
    });

    setErrors(newErrors);

    if (Object.keys(newErrors).length > 0) {
      // console.warn("Validation failed:", newErrors);
      return;
    }

    console.log("Saved:", jobDetails);
  };

  const token =
    "eyJ0eXAiOiJKV1QiLCJhbGciOiJSUzI1NiJ9.eyJhdWQiOiIxIiwianRpIjoiOTExZGE1MmVmMDJiNGIxMmVjYWRkYzI5ZTc0N2YwMTI4MjJlZmIzN2JjMDA0YzEzOGFiZjU3NjJiMDE1MDc1NjUwNDE4NDUzMDBmMTBkOGUiLCJpYXQiOjE3NjE5MDU0MzYuOTE5MTU1LCJuYmYiOjE3NjE5MDU0MzYuOTE5MTYyLCJleHAiOjE3NjIwNzgyMzYuOTA4NDk3LCJzdWIiOiIwMWswYmQxaDdqanhzdjZwMW1kcm43aDBhciIsInNjb3BlcyI6W119.ixKuL7QD7CmWZD4eLQQiHqZ4F12H_27_3WlLND9rD9tMJCRqjSZ2KL8SofpwmAVVHXJ8NAQ9ga-IXbnZr2NzwP30c1eZILuiPPwa8fcl-BbVsnTy_3ZJPaA2DjBnkauFgWoQQU2LPs4sKFayXi6obMB0Bj0JkWtN9SP2-Dd7SOJjpysLOoS2OeBEWWLZnEJibvGS5ElhwXRztOkybK8xUEEE5srqs-27iFR2ZMKEfuO-4EO0ereQRXVP75VxSqdtlvyTiI1MNXlneiKRKCkl2B3tmmILnS8aISkF3eSOFbVsvjrO0Bm9Ch_7-8ujE4YXd6Kk4hNEmw85b_-PAYlYBk3gBri8srt30vrVDPGOi1HmSnwaldFbMvAvcTXu7qPM879VHHECJ6oWlyOBnqzlmZXPkTXc7n98Tj9dWBGfJobHX-9WvaxYPqGsfe-D5vieDIkJ-ONSN_dzdqMFuzWes2JuLCSgJNspoA7OaSggWFJ3ktOZjDS97lwrwlvCLBNqIMO7TZ6Y-H2zgkV2wikw9gBpeXCnp-ShzAb-tB9tEwmlJFRzlU36zy4Yu19ZN1acRpPkye2w-qU3CeG1IAfWk5TAal1ctXbyGtcn3sRRDQxzPCaB3AuXaj3agDmIQ_O5sW1uXwgnxs1twNP_kKaRCoffeiRlg4z2fMQEHlRVe5I";
  const companyId = "01k0bd1gyjptcmwrnyg128vgar";

  const handleSave = async () => {
    try {
      const res = await axios.post(
        "http://13.210.33.250/api/sales-order-jobs",
        { jobDetails },
        {
          headers: {
            authorization: `Bearer ${token}`,
            company_id: companyId,
          },
        }
      );
    } catch (err) {
      console.log(err);
    }
  };

  return (
    <>
      <Button variant="outlined" onClick={handleClickOpen}>
        Open Form
      </Button>
      <Dialog
        open={open}
        onClose={handleClose}
        autoFocus
        fullWidth={true}
        PaperProps={{
          sx: {
            width: "100%",
            maxWidth: "1200px",
          },
        }}
      >
        <form onSubmit={handleShowSave}>
          <Box
            sx={{
              // height: "10000px",
              p: "0 24px",
              display: "flex",
              flexDirection: "column",
              gap: "24px",
            }}
          >
            <Box
              sx={{
                display: "flex",
                justifyContent: "space-between",
                mt: "10px",
              }}
            >
              <Typography>Create Job</Typography>
              <Button
                onClick={handleClose}
                sx={{
                  cursor: "pointer",
                  color: "#000",
                  "&:hover": {
                    color: "red",
                    backgroundColor: "white",
                  },
                }}
              >
                X
              </Button>
            </Box>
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
            <Box
              sx={{
                display: "grid",
                gridTemplateColumns: "1fr 1fr",
                gap: "16px",
              }}
            >
              <SimpleField
                label={"Job Title"}
                width={"566px"}
                name="jobTitle"
                value={jobDetails.jobTitle}
                error={Boolean(errors.jobTitle)}
                helperText={errors.jobTitle}
                onChange={handleChange}
              />
              <SimpleField
                label={"Quantity"}
                width={"566px"}
                name="quantity"
                value={jobDetails.quantity}
                error={Boolean(errors.quantity)}
                helperText={errors.quantity}
                onChange={handleChange}
              />
            </Box>
            <RichTextField
              name="richText"
              value={jobDetails.richText}
              onChange={handleChange}
            />
            <Box
              sx={{
                display: "grid",
                gridTemplateColumns: "1fr 1fr 1fr",
                gap: "16px",
                flexWrap: "wrap",
              }}
            >
              <SelectWithLabelAndPlaceholder
                label={"Status"}
                name={"status"}
                value={jobDetails.status}
                onChange={handleChange}
              />
              <SelectWithLabelAndPlaceholder
                label={"Proof Reviewers"}
                name={"proofReviewers"}
                value={jobDetails.proofReviewers}
                onChange={handleChange}
              />
              <SelectWithLabelAndPlaceholder
                label={"Priority"}
                name={"priority"}
                value={jobDetails.priority}
                onChange={handleChange}
              />
              <SelectWithLabelAndPlaceholder
                label={"Job color"}
                name={"jobColor"}
                value={jobDetails.jobColor}
                onChange={handleChange}
              />
            </Box>
            <Box
              sx={{
                display: "grid",
                gridTemplateColumns: "1fr 1fr 1fr",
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
              <SelectWithLabelAndPlaceholder
                label={"Customer"}
                name={"customer"}
                value={jobDetails.customer}
                onChange={handleChange}
              />
              <SelectWithLabelAndPlaceholder
                label={"Primary Contact"}
                name={"primaryContact"}
                value={jobDetails.primaryContact}
                onChange={handleChange}
              />
              <SelectWithLabelAndPlaceholder
                label={"Customer P O"}
                name={"customerPO"}
                value={jobDetails.customerPO}
                onChange={handleChange}
              />
            </Box>
            <Box
              sx={{
                display: "grid",
                gridTemplateColumns: "1fr 1fr 1fr",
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
                  top: "-17px",
                  fontWeight: "700",
                  fontSize: "18px",
                }}
              >
                Address & Shipping
              </Typography>
              <SelectWithLabelAndPlaceholder
                label={"Billing Address"}
                name={"billingAddress"}
                value={jobDetails.billingAddress}
                onChange={handleChange}
              />
              <SelectWithLabelAndPlaceholder
                label={"Shipping Address"}
                name={"shippingAddress"}
                value={jobDetails.shippingAddress}
                onChange={handleChange}
              />
              <SelectWithLabelAndPlaceholder
                label={"Install Address"}
                name={"installAddress"}
                value={jobDetails.installAddress}
                onChange={handleChange}
              />
              <SimpleField
                label={"Billing Attention To"}
                width={"372px"}
                name="billingAttention"
                value={jobDetails.billingAttention}
                onChange={handleChange}
                error={Boolean(errors.billingAttention)}
                helperText={errors.billingAttention}
              />
              <SimpleField
                label={"Shipping Attention To"}
                width={"372px"}
                name="sellingAttention"
                value={jobDetails.sellingAttention}
                onChange={handleChange}
                error={Boolean(errors.sellingAttention)}
                helperText={errors.sellingAttention}
              />
              <SimpleField
                label={"Install Attention To"}
                width={"372px"}
                name="installAttention"
                value={jobDetails.installAttention}
                onChange={handleChange}
                error={Boolean(errors.installAttention)}
                helperText={errors.installAttention}
              />
              <SelectWithLabelAndPlaceholder
                label={"Shipping Method"}
                name={"shippingMethod"}
                value={jobDetails.shippingMethod}
                onChange={handleChange}
              />
            </Box>
            <Box
              sx={{
                display: "grid",
                gridTemplateColumns: "1fr 1fr 1fr",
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
                Details
              </Typography>
              <SimpleTestArea
                label={"Design Details"}
                name="designDetails"
                value={jobDetails.designDetails}
                onChange={handleChange}
                error={Boolean(errors.designDetails)}
                helperText={errors.designDetails}
              />
              <SimpleTestArea
                label={"Production Details"}
                name="productionDetails"
                value={jobDetails.productionDetails}
                onChange={handleChange}
                error={Boolean(errors.productionDetails)}
                helperText={errors.productionDetails}
              />
              <SimpleTestArea
                label={"Shipping Details"}
                name="shippingDetails"
                value={jobDetails.shippingDetails}
                onChange={handleChange}
                error={Boolean(errors.shippingDetails)}
                helperText={errors.shippingDetails}
              />
            </Box>
            <Box
              sx={{
                display: "grid",
                gridTemplateColumns: "1fr 1fr 1fr",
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
              <SimpleDatePicker
                label={"Due Date"}
                name="dueDate"
                value={jobDetails.dueDate}
                onChange={handleChange}
              />
              <SimpleDatePicker
                label={"Production Due Date"}
                name="productionDue"
                value={jobDetails.productionDue}
                onChange={handleChange}
              />
              <SimpleDatePicker
                label={"Art Due Date"}
                name="artDueDate"
                value={jobDetails.artDueDate}
                onChange={handleChange}
              />
            </Box>

            <Box
              sx={{
                display: "grid",
                gridTemplateColumns: "1fr 1fr 1fr",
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
                Team Assignments
              </Typography>
              <SelectWithLabelAndPlaceholder
                label={"Production Manager"}
                name={"productionManager"}
                value={jobDetails.productionManager}
                onChange={handleChange}
              />
              <SelectWithLabelAndPlaceholder
                label={"Project Manager"}
                name={"projectManager"}
                value={jobDetails.projectManager}
                onChange={handleChange}
              />
              <SelectWithLabelAndPlaceholder
                label={"Sales Rep"}
                name={"salesRep"}
                value={jobDetails.salesRep}
                onChange={handleChange}
              />
              <SelectWithLabelAndPlaceholder
                label={"Designer"}
                name={"designer"}
                value={jobDetails.designer}
                onChange={handleChange}
              />
            </Box>
            <Box
              sx={{
                display: "flex",
                justifyContent: "center",
                gap: "16px",
                mb: "24px",
              }}
            >
              <Button
                sx={{ border: "1px solid #0071CE", textTransform: "none" }}
                type="submit"
              >
                Save & Show
              </Button>
              <Button
                sx={{
                  textTransform: "none",
                  bgcolor: "#0071CE",
                  color: "#FFFFFF",
                }}
                onClick={handleSave}
              >
                Save
              </Button>
            </Box>
          </Box>
        </form>
      </Dialog>
    </>
  );
}
