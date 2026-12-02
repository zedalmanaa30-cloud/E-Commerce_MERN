import { Box, Button, Container, TextField, Typography } from "@mui/material";
import { useRef } from "react";
import { BASE_URL } from "../constants/baseUrl";
import { useAuth } from "../context/Auth/AuthContext";
import { useNavigate } from "react-router-dom";
import Footer from "../components/Footer";

const LoginPage = () => {
  const emailRef = useRef<HTMLInputElement>(null);
  const passwordRef = useRef<HTMLInputElement>(null);

  const navigate = useNavigate();
  const { login } = useAuth();
  const onSubmit = async () => {
    const email = emailRef.current?.value;
    const password = passwordRef.current?.value;
    if (!email || !password) {
      return;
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
    if (!response.ok) {
      return;
    }
    const token = await response.json();
    if (!token) {
      return;
    }

    login(email, token);
    navigate("/");
  };
  return (
    <Box sx={{ bgcolor: "#f6f5f3" }}>
      <Container maxWidth="xs" sx={{ py: 8, minHeight: "65vh" }}>
        <Box
          sx={{
            bgcolor: "#fff",
            border: "1px solid #ececec",
            borderRadius: 4,
            p: { xs: 3, md: 4 },
            display: "flex",
            flexDirection: "column",
            gap: 2,
          }}
        >
          <Typography variant="h4" sx={{ fontWeight: 800, mb: 1 }}>
            تسجيل الدخول
          </Typography>
          <TextField label="البريد الالكتروني" name="email" inputRef={emailRef} />
          <TextField label="كلمة المرور" type="password" name="password" inputRef={passwordRef} />
          <Button
            onClick={onSubmit}
            variant="contained"
            size="large"
            sx={{ bgcolor: "#000", borderRadius: 10, py: 1.3, "&:hover": { bgcolor: "#333" } }}
          >
            تسجيل الدخول
          </Button>
          <Button onClick={() => navigate("/register")} sx={{ color: "#000" }}>
            ليس لديك حساب؟ انشاء حساب
          </Button>
        </Box>
      </Container>
      <Footer />
    </Box>
  );
};

export default LoginPage;
