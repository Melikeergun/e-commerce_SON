import { Box, Button, Container, Grid, Paper, TextField, Typography } from "@mui/material";
import { useForm, FieldValues } from "react-hook-form";
import { Link, useNavigate } from "react-router-dom";
import requests from "../../api/requests";
import { toast } from "react-toastify";

export default function RegisterPage() {
    const navigate = useNavigate();

    const { register, handleSubmit, setError, formState: { errors, isValid, isSubmitting } } = useForm({
        mode: "onTouched"
    });

    async function submitForm(data: FieldValues) {
        try {
            await requests.Account.register(data);
            toast.success("Kayıt başarılı! Lütfen giriş yapın.");
            navigate("/login");
        } catch (error: any) {
            console.log(error);
            // Validation hatalarını map'le 
            if (error) {
                // Identity error dönebilir, DTO kural hataları dönebilir.
                error.forEach((err: string) => {
                    if (err.includes("Password")) {
                        setError("password", { message: err });
                    } else if (err.includes("Email")) {
                        setError("email", { message: err });
                    } else if (err.includes("Username")) {
                        setError("username", { message: err });
                    }
                });
            }
        }
    }

    return (
        <Container component="main" maxWidth="xs">
            <Paper elevation={3} sx={{ p: 4, display: "flex", flexDirection: "column", alignItems: "center" }}>
                <Typography component="h1" variant="h5">
                    Register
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
                        label="Email"
                        {...register("email", { 
                            required: "Email is required",
                            pattern: {
                                value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                                message: "Invalid email address"
                            }
                        })}
                        error={!!errors.email}
                        helperText={errors.email?.message as string}
                    />
                    <TextField
                        margin="normal"
                        fullWidth
                        label="Password"
                        type="password"
                        {...register("password", { 
                            required: "Password is required",
                            pattern: {
                                value: /(?=^.{6,10}$)(?=.*\d)(?=.*[a-z])(?=.*[A-Z])(?=.*[!@#$%^&amp;*()_+}{&quot;:;'?/&gt;.&lt;,])(?!.*\s).*$/,
                                message: "Password is not complex enough"
                            }
                        })}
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
                        Sign Up
                    </Button>
                    <Grid container>
                        <Grid>
                            <Link to="/login" style={{ textDecoration: 'none' }}>
                                {"Already have an account? Sign In"}
                            </Link>
                        </Grid>
                    </Grid>
                </Box>
            </Paper>
        </Container>
    );
}
