import { Box, Button, Container, TextField, Typography } from "@mui/material";
import { use, useRef, useState } from "react";
import { BASE_URL } from "../constants/baseUrl";
import { useAuth } from "../context/Auth/AuthContext";
import { useNavigate } from "react-router-dom";

const LoginPage = () => {
  
  const emailRef = useRef<HTMLInputElement>(null);
  const passwordRef = useRef<HTMLInputElement>(null);

  const navigate = useNavigate();
  const {login} = useAuth();
  const onSubmit = async () => {

    const email = emailRef.current?.value;
    const password = passwordRef.current?.value;
    if (!email || !password ){
      
      return
    }

    const response = await fetch(`${BASE_URL}/user/login`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({  
        email,
        password,
      }),
    });
    if(!response.ok){
      return;
    }
    const token = await response.json();
    if(!token){
      return;
    }

    login(email,token)
    navigate("/")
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
        <Typography variant="h4">Login</Typography>
        <Box sx={{ display: "flex", flexDirection: "column", gap: 2, mt: 4 }}>

          <TextField label="email" name="email" inputRef={emailRef} />
          <TextField
            label="password "
            type="password"
            name="password"
            inputRef={passwordRef}
          />
          <Button onClick={onSubmit} variant="contained">
            تسجيل الدخول
          </Button>
        </Box>
      </Box>
    </Container>
  );
};

export default LoginPage;
