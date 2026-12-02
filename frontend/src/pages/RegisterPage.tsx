import { Box, Button, Container, TextField, Typography } from "@mui/material";
import { useRef, useState } from "react";
import { BASE_URL } from "../constants/baseUrl";
import { useAuth } from "../context/Auth/AuthContext";
import { useNavigate } from "react-router-dom";
import Footer from "../components/Footer";

const RegisterPage = () => {
  const [error, setError] = useState("");
  const firstNameRef = useRef<HTMLInputElement>(null);
  const lastNameRef = useRef<HTMLInputElement>(null);
  const emailRef = useRef<HTMLInputElement>(null);
  const passwordRef = useRef<HTMLInputElement>(null);

  const navigate = useNavigate();
  const { login } = useAuth();

  const onSubmit = async () => {
    setError("");
    const firstName = firstNameRef.current?.value;
    const lastName = lastNameRef.current?.value;
    const email = emailRef.current?.value;
    const password = passwordRef.current?.value;
    if (!firstName || !lastName || !email || !password) {
      setError("Please fill in all fields");
      return;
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
    if (!token) {
      setError("Failed to register. Please try again.");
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
            انشاء حساب جديد
          </Typography>
          <TextField label="الاسم الاول" name="firstName" inputRef={firstNameRef} />
          <TextField label="الاسم الاخير" name="lastName" inputRef={lastNameRef} />
          <TextField label="البريد الالكتروني" name="email" inputRef={emailRef} />
          <TextField label="كلمة المرور" type="password" name="password" inputRef={passwordRef} />
          <Button
            onClick={onSubmit}
            variant="contained"
            size="large"
            sx={{ bgcolor: "#000", borderRadius: 10, py: 1.3, "&:hover": { bgcolor: "#333" } }}
          >
            انشاء حساب
          </Button>
          {error && <Typography color="error">{error}</Typography>}
          <Button onClick={() => navigate("/login")} sx={{ color: "#000" }}>
            لديك حساب؟ تسجيل الدخول
          </Button>
        </Box>
      </Container>
      <Footer />
    </Box>
  );
};

export default RegisterPage;
