import { useEffect } from "react";
import { useForm, Controller } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import { userSchema } from "../validation/userSchema";
import { userFormFields } from "../config/userFormConfig";
import type { User } from "../types/user";

import {
  TextField,
  Button,
  Paper,
  Typography,
  Box,
} from "@mui/material";

interface Props {
  onSubmit: (data: User) => void;
  selectedUser?: User | null;
}

const UserForm = ({ onSubmit, selectedUser }: Props) => {
  const {
    control,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<User>({
    resolver: yupResolver(userSchema),
    defaultValues: {
      firstName: "",
      lastName: "",
      phone: "",
      email: "",
    },
  });

  useEffect(() => {
    if (selectedUser) {
      reset({
        firstName: selectedUser.firstName || "",
        lastName: selectedUser.lastName || "",
        phone: selectedUser.phone || "",
        email: selectedUser.email || "",
      });
    } else {
      reset({
        firstName: "",
        lastName: "",
        phone: "",
        email: "",
      });
    }
  }, [selectedUser, reset]);

  return (
    <Box
      sx={{
        minHeight: "100vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        bgcolor: "#f5f5f5",
      }}
    >
      <Paper
        elevation={4}
        sx={{
          width: 400,
          padding: 3,
          borderRadius: 3,
        }}
      >
        <Typography variant="h6" align="center" gutterBottom>
          {selectedUser ? "Edit User" : "Add User"}
        </Typography>

        <Box
          component="form"
          onSubmit={handleSubmit(onSubmit)}
          sx={{
            display: "flex",
            flexDirection: "column",
            gap: 1.5,
          }}
        >
          {userFormFields.map((field) => (
            <Controller
              key={field.name}
              name={field.name as keyof User}
              control={control}
              render={({ field: controllerField }) => (
                <TextField
                  {...controllerField}
                  label={field.label}
                  type={field.type}
                  size="small"
                  fullWidth
                  error={!!errors[field.name as keyof User]}
                  helperText={
                    errors[field.name as keyof User]?.message as string
                  }
                />
              )}
            />
          ))}

          <Button
            variant="contained"
            type="submit"
            sx={{
              mt: 1,
              backgroundColor: "#bb4e4e",
              "&:hover": {
                backgroundColor: "#8e3838",
              },
            }}
          >

            {selectedUser ? "Update User" : "Add User"}
          </Button>
        </Box>
      </Paper>
    </Box>
  );
};

export default UserForm;
