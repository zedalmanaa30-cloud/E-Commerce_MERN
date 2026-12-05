import { Box, Button, Container, TextField, Typography } from "@mui/material";
import { brand } from "../theme/brand";
import { useRef, useState } from "react";
import { BASE_URL } from "../constants/baseUrl";
import { useAuth } from "../context/Auth/AuthContext";
import { useNavigate } from "react-router-dom";
import Footer from "../components/Footer";

const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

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
    const firstName = firstNameRef.current?.value.trim();
    const lastName = lastNameRef.current?.value.trim();
    const email = emailRef.current?.value.trim();
    const password = passwordRef.current?.value;
    if (!firstName || !lastName || !email || !password) {
      setError("يرجى تعبئة جميع الحقول");
      return;
    }
    if (firstName.length < 2) {
      setError("الاسم الاول يجب ألا يقل عن حرفين");
      return;
    }
    if (lastName.length < 2) {
      setError("الاسم الاخير يجب ألا يقل عن حرفين");
      return;
    }
    if (!emailRegex.test(email)) {
      setError("البريد الالكتروني غير صالح");
      return;
    }
    if (password.length < 6) {
      setError("كلمة المرور يجب ألا تقل عن 6 محارف");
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
      setError(errorData.message || "فشل انشاء الحساب، حاول مرة اخرى");
      return;
    }
    const token = await response.json();
    if (!token) {
      setError("فشل انشاء الحساب، حاول مرة اخرى");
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
            sx={{ bgcolor: brand.ink, borderRadius: 10, py: 1.3, "&:hover": { bgcolor: brand.inkHover } }}
          >
            انشاء حساب
          </Button>
          {error && <Typography color="error">{error}</Typography>}
          <Button onClick={() => navigate("/login")} sx={{ color: brand.ink }}>
            لديك حساب؟ تسجيل الدخول
          </Button>
        </Box>
      </Container>
      <Footer />
    </Box>
  );
};

export default RegisterPage;
