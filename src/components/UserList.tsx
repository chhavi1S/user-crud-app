import type { User } from "../types/user";
import {
  Box,
  Paper,
  Typography,
  Button,
  Stack,
} from "@mui/material";

interface Props {
  users: User[];
  onEdit: (user: User) => void;
  onDelete: (id: number) => void;
}

const UserList = ({ users, onEdit, onDelete }: Props) => {
  return (
    <Box
      sx={{
        maxWidth: 600,
        margin: "40px auto",
      }}
    >
      <Typography variant="h5" align="center" gutterBottom>
        User List
      </Typography>

      <Stack spacing={2}>
        {users.map((user) => (
          <Paper
            key={user.id}
            elevation={3}
            sx={{
              padding: 2,
              borderRadius: 2,
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
            }}
          >
            <Box>
              <Typography variant="subtitle1" fontWeight="bold">
                {user.firstName} {user.lastName}
              </Typography>

              <Typography variant="body2" color="text.secondary">
                {user.email}
              </Typography>

              <Typography variant="body2" color="text.secondary">
                {user.phone}
              </Typography>
            </Box>

            <Stack direction="row" spacing={1}>
              <Button
                variant="outlined"
                size="small"
                onClick={() => onEdit(user)}
              >
                Edit
              </Button>

              <Button
                variant="contained"
                color="error"
                size="small"
                onClick={() => onDelete(user.id!)}
              >
                Delete
              </Button>
            </Stack>
          </Paper>
        ))}
      </Stack>
    </Box>
  );
};

export default UserList;
