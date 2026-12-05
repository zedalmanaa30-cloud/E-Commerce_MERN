import { Box, Button, Container, TextField, Typography } from "@mui/material";
import { brand } from "../theme/brand";
import { useRef, useState } from "react";
import { BASE_URL } from "../constants/baseUrl";
import { useAuth } from "../context/Auth/AuthContext";
import { useNavigate } from "react-router-dom";
import Footer from "../components/Footer";

const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const LoginPage = () => {
  const [error, setError] = useState("");
  const emailRef = useRef<HTMLInputElement>(null);
  const passwordRef = useRef<HTMLInputElement>(null);

  const navigate = useNavigate();
  const { login } = useAuth();
  const onSubmit = async () => {
    setError("");
    const email = emailRef.current?.value.trim();
    const password = passwordRef.current?.value;
    if (!email || !password) {
      setError("يرجى تعبئة جميع الحقول");
      return;
    }
    if (!emailRegex.test(email)) {
      setError("البريد الالكتروني غير صالح");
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
      setError("البريد الالكتروني او كلمة المرور غير صحيحة");
      return;
    }
    const token = await response.json();
    if (!token) {
      setError("تعذر تسجيل الدخول، حاول مرة اخرى");
      return;
    }

    login(email.toLowerCase(), token);
    navigate("/");
  };
  return (
    <Box sx={{ bgcolor: brand.pageBg }}>
      <Container maxWidth="xs" sx={{ py: { xs: 4, md: 8 }, minHeight: "65vh" }}>
        <Box
          sx={{
            bgcolor: "#fff",
            border: `1px solid ${brand.border}`,
            borderRadius: 4,
            p: { xs: 3, md: 4 },
            display: "flex",
            flexDirection: "column",
            gap: 2,
          }}
        >
          <Typography variant="h4" sx={{ fontWeight: 800, mb: 1, fontSize: { xs: 26, md: 34 } }}>
            تسجيل الدخول
          </Typography>
          <TextField label="البريد الالكتروني" name="email" inputRef={emailRef} />
          <TextField label="كلمة المرور" type="password" name="password" inputRef={passwordRef} />
          <Button
            onClick={onSubmit}
            variant="contained"
            size="large"
            sx={{ bgcolor: brand.ink, borderRadius: 10, py: 1.3, "&:hover": { bgcolor: brand.inkHover } }}
          >
            تسجيل الدخول
          </Button>
          {error && <Typography color="error">{error}</Typography>}
          <Button onClick={() => navigate("/register")} sx={{ color: brand.ink }}>
            ليس لديك حساب؟ انشاء حساب
          </Button>
        </Box>
      </Container>
      <Footer />
    </Box>
  );
};

export default LoginPage;