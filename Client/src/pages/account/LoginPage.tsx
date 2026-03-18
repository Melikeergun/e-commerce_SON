import { Box, Button, Container, Grid, Paper, TextField, Typography } from "@mui/material";
import { useForm, FieldValues } from "react-hook-form";
import { useAppDispatch } from "../../store/store";
import { signInUser } from "../../store/accountSlice";
import { Link, useNavigate } from "react-router-dom";

export default function LoginPage() {
    const navigate = useNavigate();
    const dispatch = useAppDispatch();

    const { register, handleSubmit, formState: { errors, isValid, isSubmitting } } = useForm({
        mode: "onTouched"
    });

    async function submitForm(data: FieldValues) {
        try {
            await dispatch(signInUser(data)).unwrap(); // unwrap() ile hatayı fırlat
            navigate("/catalog"); // Başarılıysa kataloğa git
        } catch (error) {
            console.log(error);
        }
    }

    return (
        <Container component="main" maxWidth="xs">
            <Paper elevation={3} sx={{ p: 4, display: "flex", flexDirection: "column", alignItems: "center" }}>
                <Typography component="h1" variant="h5">
                    Login
                </Typography>
                <Box component="form" onSubmit={handleSubmit(submitForm)} noValidate sx={{ mt: 1 }}>
                    <TextField
                        margin="normal"
                        fullWidth
                        label="Username"
                        autoFocus
                        {...register("username", { required: "Username is required" })}
                        error={!!errors.username}
                        helperText={errors.username?.message as string}
                    />
                    <TextField
                        margin="normal"
                        fullWidth
                        label="Password"
                        type="password"
                        {...register("password", { required: "Password is required" })}
                        error={!!errors.password}
                        helperText={errors.password?.message as string}
                    />
                    <Button
                        type="submit"
                        disabled={!isValid || isSubmitting}
                        fullWidth
                        variant="contained"
                        sx={{ mt: 3, mb: 2 }}
                    >
                        Sign In
                    </Button>
                    <Grid container>
                        <Grid>
                            <Link to="/register" style={{ textDecoration: 'none' }}>
                                {"Don't have an account? Sign Up"}
                            </Link>
                        </Grid>
                    </Grid>
                </Box>
            </Paper>
        </Container>
    );
}
