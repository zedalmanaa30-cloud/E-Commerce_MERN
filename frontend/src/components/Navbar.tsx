import * as React from "react";
import AppBar from "@mui/material/AppBar";
import Box from "@mui/material/Box";
import Toolbar from "@mui/material/Toolbar";
import IconButton from "@mui/material/IconButton";
import Typography from "@mui/material/Typography";
import Menu from "@mui/material/Menu";
import Container from "@mui/material/Container";
import Avatar from "@mui/material/Avatar";
import { ShoppingCart } from "@mui/icons-material";
import MenuItem from "@mui/material/MenuItem";
import { useAuth } from "../context/Auth/AuthContext";
import { Badge, Button } from "@mui/material";
import { useNavigate, useLocation } from "react-router-dom";
import { useCart } from "../context/Cart/CartContext";
import { brand } from "../theme/brand";
import logo from "../assets/logo.png";

const ADMIN_ORDERS_PATH = "/admin/orders"; // غيّره إذا كان مسار صفحة الإدارة مختلفا في الراوتر

function Navbar() {
  const navigate = useNavigate();
  const { pathname } = useLocation();
  const { cartItems } = useCart();
  const { username, isAuthenticated, isAdmin, logout } = useAuth();
  const [anchorElUser, setAnchorElUser] = React.useState<null | HTMLElement>(null);

  const handleOpenUserMenu = (event: React.MouseEvent<HTMLElement>) => {
    setAnchorElUser(event.currentTarget);
  };
  const handleCloseUserMenu = () => {
    setAnchorElUser(null);
  };
  const handlelogin = () => {
    navigate("/login");
  };
  const handleLogout = () => {
    logout();
    navigate("/");
    handleCloseUserMenu();
  };
  const handleCart = () => {
    navigate("/cart");
  };

  const navLinks = [
    ...(isAuthenticated ? [{ label: "طلباتي", path: "/my-orders" }] : []),
    ...(isAdmin ? [{ label: "إدارة الطلبات", path: ADMIN_ORDERS_PATH }] : []),
  ];

  return (
    <AppBar
      position="static"
      elevation={0}
      sx={{ background: brand.headerGradient, color: "#fff" }}
    >
      <Container maxWidth="xl">
        <Toolbar disableGutters sx={{ minHeight: { xs: 68, md: 84 } }}>
          <Box
            sx={{
              display: "flex",
              flexDirection: "row",
              justifyContent: "space-between",
              width: "100%",
              alignItems: "center",
            }}
          >
            <Button
              variant="text"
              sx={{ p: 0, minWidth: 0 }}
              onClick={() => navigate("/")}
              aria-label="Verona Fashion"
            >
              <Box
                component="img"
                src={logo}
                alt="Verona Fashion"
                sx={{ height: { xs: 52, md: 64 }, display: "block" }}
              />
            </Button>

            <Box sx={{ display: "flex", flexDirection: "row", alignItems: "center", gap: { xs: 0.5, sm: 1.5 }, flexGrow: 1, mx: { xs: 1, sm: 3 } }}>
              {navLinks.map((link) => {
                const active = pathname === link.path;
                return (
                  <Button
                    key={link.path}
                    onClick={() => navigate(link.path)}
                    sx={{
                      color: "#fff",
                      fontWeight: active ? 800 : 600,
                      fontSize: { xs: 13, sm: 15 },
                      px: { xs: 1, sm: 1.5 },
                      minWidth: 0,
                      whiteSpace: "nowrap",
                      borderRadius: 0,
                      borderBottom: active ? "2px solid #fff" : "2px solid transparent",
                      "&:hover": { bgcolor: "rgba(255,255,255,0.12)" },
                    }}
                  >
                    {link.label}
                  </Button>
                );
              })}
            </Box>

            <Box sx={{ display: "flex", flexDirection: "row", alignItems: "center", gap: { xs: 1.5, sm: 2.5 } }}>
              <IconButton aria-label="العربة" onClick={handleCart}>
                <Badge
                  badgeContent={cartItems.length}
                  sx={{
                    "& .MuiBadge-badge": {
                      bgcolor: "#fff",
                      color: brand.ink,
                      fontWeight: 700,
                    },
                  }}
                >
                  <ShoppingCart sx={{ color: "#fff" }} />
                </Badge>
              </IconButton>
              {isAuthenticated ? (
                <>
                  <Typography sx={{ display: { xs: "none", sm: "block" } }}>
                    {username || ""}
                  </Typography>
                  <IconButton onClick={handleOpenUserMenu} sx={{ p: 0 }}>
                    <Avatar
                      alt={username || ""}
                      sx={{ bgcolor: "#fff", color: brand.ink, fontWeight: 700 }}
                    >
                      {(username || "?").charAt(0).toUpperCase()}
                    </Avatar>
                  </IconButton>
                  <Menu
                    sx={{ mt: "45px" }}
                    id="menu-appbar"
                    anchorEl={anchorElUser}
                    anchorOrigin={{ vertical: "top", horizontal: "right" }}
                    keepMounted
                    transformOrigin={{ vertical: "top", horizontal: "right" }}
                    open={Boolean(anchorElUser)}
                    onClose={handleCloseUserMenu}
                  >
                    <MenuItem onClick={handleLogout}>
                      <Typography sx={{ textAlign: "center" }}>تسجيل خروج</Typography>
                    </MenuItem>
                  </Menu>
                </>
              ) : (
                <Button
                  variant="outlined"
                  onClick={handlelogin}
                  sx={{
                    color: "#fff",
                    borderColor: "#fff",
                    borderRadius: 10,
                    px: { xs: 2, sm: 3 },
                    fontSize: { xs: 13, sm: 14 },
                    "&:hover": { bgcolor: "#fff", color: brand.ink, borderColor: "#fff" },
                  }}
                >
                  تسجيل دخول
                </Button>
              )}
            </Box>
          </Box>
        </Toolbar>

        {pathname === "/" && (
          <Box sx={{ pt: { xs: 4, md: 8 }, pb: { xs: 6, md: 11 } }}>
            <Typography
              component="h1"
              sx={{
                fontSize: { xs: 34, md: 60 },
                fontWeight: 800,
                lineHeight: 1.2,
                maxWidth: 760,
              }}
            >
           نؤمن أن الأناقة تبدأ من الراحة 💕
اكتشفي تشكيلتنا اللي تجمع بين البساطة، النعومة، والأسلوب العصري.
            </Typography>
            <Typography
              sx={{
                color: brand.onDarkMuted,
                mt: 2.5,
                maxWidth: 540,
                fontSize: { xs: 15, md: 18 },
                lineHeight: 1.9,
              }}
            >
              تشكيلة مختارة بخامات مريحة وألوان هادئة. اختر اللون والقياس، ونوصّل الطلب
              إلى بابك أو نشحنه إلى مدينتك.
            </Typography>
          </Box>
        )}
      </Container>
    </AppBar>
  );
}
export default Navbar;
