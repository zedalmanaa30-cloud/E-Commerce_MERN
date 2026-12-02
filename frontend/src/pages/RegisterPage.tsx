import { Box, Button, Container, TextField, Typography } from "@mui/material";
import { useRef, useState } from "react";
import { BASE_URL } from "../constants/baseUrl";
import { useAuth } from "../context/Auth/AuthContext";
import { useNavigate } from "react-router-dom";


const RegisterPage = () => {
  const [error, setError] = useState("");
  const firstNameRef = useRef<HTMLInputElement>(null);
  const lastNameRef = useRef<HTMLInputElement>(null);
  const emailRef = useRef<HTMLInputElement>(null);
  const passwordRef = useRef<HTMLInputElement>(null);

  const navigate = useNavigate();
  const {login} = useAuth();

  const onSubmit = async () => {
    setError("");
    const firstName = firstNameRef.current?.value;
    const lastName = lastNameRef.current?.value;
    const email = emailRef.current?.value;
    const password = passwordRef.current?.value;
    if(!firstName || !lastName || !email || !password ){
      setError("Please fill in all fields");
      return
    }

    const response = await fetch(`${BASE_URL}/user/register`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        firstName,
        lastName,
        email,
        password,
      }),
    });
    if (!response.ok) {
      const errorData = await response.json();
    setError(errorData.message || "Failed to register. Please try again.");
    return;
    }
    const token = await response.json();
    if(!token){
      setError("Failed to register. Please try again.");
      return;
    }

    login(email,token)
    navigate("/");
  };
  return (
    <Container>
      <Box
        sx={{
          display: "flex",
          justifyContent: "center",
          flexDirection: "column",
          alignItems: "center",
          mt: 4,
        }}
      >
        <Typography variant="h4">Register New Account</Typography>
        <Box sx={{ display: "flex", flexDirection: "column", gap: 2, mt: 4 }}>
          <TextField
            label="first Name "
            name="firstName"
            inputRef={firstNameRef}
          />
          <TextField
            label="last Name "
            name="lastName"
            inputRef={lastNameRef}
          />
          <TextField label="email" name="email" inputRef={emailRef} />
          <TextField
            label="password "
            type="password"
            name="password"
            inputRef={passwordRef}
          />
          <Button onClick={onSubmit} variant="contained">
            انشاء حساب
          </Button>
          {error && <Typography color="error">{error}</Typography>}
        </Box>
      </Box>
    </Container>
  );
};

export default RegisterPage;
