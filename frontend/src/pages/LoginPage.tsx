import { Box, Button, Container, TextField, Typography } from "@mui/material";
import { useRef, useState } from "react";
import { BASE_URL } from "../constants/baseUrl";
import { useAuth } from "../context/Auth/AuthContext";
import { useNavigate } from "react-router-dom";
import Footer from "../components/Footer";
import FriendlyToast from "../components/FriendlyToast";
import {
  FRIENDLY_SERVER_MESSAGE,
  FRIENDLY_VALIDATION_MESSAGE,
  hasErrors,
  validateEmail,
  validateRequiredPassword,
} from "../utils/validators";

const LoginPage = () => {
  const [errors, setErrors] = useState({ email: "", password: "" });
  const [toast, setToast] = useState({ open: false, message: "" });
  const showToast = (message: string) => setToast({ open: true, message });
  const emailRef = useRef<HTMLInputElement>(null);
  const passwordRef = useRef<HTMLInputElement>(null);

  const navigate = useNavigate();
  const { login } = useAuth();
  const onSubmit = async () => {
    const email = (emailRef.current?.value ?? "").trim();
    const password = passwordRef.current?.value ?? "";

    const newErrors = {
      email: validateEmail(email),
      password: validateRequiredPassword(password),
    };
    setErrors(newErrors);
    if (hasErrors(newErrors)) {
      showToast(FRIENDLY_VALIDATION_MESSAGE);
      return;
    }

    try {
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
        showToast("عذرًا 😊 البريد الالكتروني او كلمة المرور غير صحيحة");
        return;
      }
      const token = await response.json();
      if (!token) {
        showToast("عذرًا 🙏 تعذر تسجيل الدخول، حاول مرة اخرى");
        return;
      }

      login(email.toLowerCase(), token);
      navigate("/");
    } catch {
      showToast(FRIENDLY_SERVER_MESSAGE);
    }
  };
  return (
    <Box sx={{ bgcolor: "#ffffff" }}>
      <Container maxWidth="xs" sx={{ py: 8, minHeight: "65vh" }}>
        <Box
          sx={{
            bgcolor: "#fff",
            border: "1px solid #ffd9ec",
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
          <TextField
            label="البريد الالكتروني"
            name="email"
            inputRef={emailRef}
            error={!!errors.email}
            helperText={errors.email}
            onChange={(e) => setErrors((p) => ({ ...p, email: validateEmail(e.target.value) }))}
          />
          <TextField
            label="كلمة المرور"
            type="password"
            name="password"
            inputRef={passwordRef}
            error={!!errors.password}
            helperText={errors.password}
            onChange={(e) =>
              setErrors((p) => ({ ...p, password: validateRequiredPassword(e.target.value) }))
            }
          />
          <Button
            onClick={onSubmit}
            variant="contained"
            size="large"
            sx={{ bgcolor: "#ff69b4", borderRadius: 10, py: 1.3, "&:hover": { bgcolor: "#e0509c" } }}
          >
            تسجيل الدخول
          </Button>
          <Button onClick={() => navigate("/register")} sx={{ color: "#ff69b4" }}>
            ليس لديك حساب؟ انشاء حساب
          </Button>
        </Box>
      </Container>
      <Footer />
      <FriendlyToast
        open={toast.open}
        message={toast.message}
        onClose={() => setToast((t) => ({ ...t, open: false }))}
      />
    </Box>
  );
};

export default LoginPage;