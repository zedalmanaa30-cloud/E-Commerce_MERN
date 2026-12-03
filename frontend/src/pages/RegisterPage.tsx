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
  validatePassword,
  validateShortName,
} from "../utils/validators";

const RegisterPage = () => {
  const [errors, setErrors] = useState({
    firstName: "",
    lastName: "",
    email: "",
    password: "",
  });
  const [toast, setToast] = useState({ open: false, message: "" });
  const showToast = (message: string) => setToast({ open: true, message });
  const firstNameRef = useRef<HTMLInputElement>(null);
  const lastNameRef = useRef<HTMLInputElement>(null);
  const emailRef = useRef<HTMLInputElement>(null);
  const passwordRef = useRef<HTMLInputElement>(null);

  const navigate = useNavigate();
  const { login } = useAuth();

  const validateFirstName = validateShortName("الاسم الاول");
  const validateLastName = validateShortName("الاسم الاخير");

  const setFieldError = (field: keyof typeof errors, message: string) =>
    setErrors((p) => ({ ...p, [field]: message }));

  const onSubmit = async () => {
    const firstName = (firstNameRef.current?.value ?? "").trim();
    const lastName = (lastNameRef.current?.value ?? "").trim();
    const email = (emailRef.current?.value ?? "").trim();
    const password = passwordRef.current?.value ?? "";

    const newErrors = {
      firstName: validateFirstName(firstName),
      lastName: validateLastName(lastName),
      email: validateEmail(email),
      password: validatePassword(password),
    };
    setErrors(newErrors);
    if (hasErrors(newErrors)) {
      showToast(FRIENDLY_VALIDATION_MESSAGE);
      return;
    }

    try {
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
        const errorData = await response.json().catch(() => null);
        showToast(errorData?.message || "عذرًا 🙏 تعذر إنشاء الحساب، حاول مرة أخرى");
        return;
      }
      const token = await response.json();
      if (!token) {
        showToast("عذرًا 🙏 تعذر إنشاء الحساب، حاول مرة أخرى");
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
            انشاء حساب جديد
          </Typography>
          <TextField
            label="الاسم الاول"
            name="firstName"
            inputRef={firstNameRef}
            error={!!errors.firstName}
            helperText={errors.firstName}
            onChange={(e) => setFieldError("firstName", validateFirstName(e.target.value))}
          />
          <TextField
            label="الاسم الاخير"
            name="lastName"
            inputRef={lastNameRef}
            error={!!errors.lastName}
            helperText={errors.lastName}
            onChange={(e) => setFieldError("lastName", validateLastName(e.target.value))}
          />
          <TextField
            label="البريد الالكتروني"
            name="email"
            inputRef={emailRef}
            error={!!errors.email}
            helperText={errors.email}
            onChange={(e) => setFieldError("email", validateEmail(e.target.value))}
          />
          <TextField
            label="كلمة المرور"
            type="password"
            name="password"
            inputRef={passwordRef}
            error={!!errors.password}
            helperText={errors.password}
            onChange={(e) => setFieldError("password", validatePassword(e.target.value))}
          />
          <Button
            onClick={onSubmit}
            variant="contained"
            size="large"
            sx={{ bgcolor: "#ff69b4", borderRadius: 10, py: 1.3, "&:hover": { bgcolor: "#e0509c" } }}
          >
            انشاء حساب
          </Button>
          <Button onClick={() => navigate("/login")} sx={{ color: "#ff69b4" }}>
            لديك حساب؟ تسجيل الدخول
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

export default RegisterPage;