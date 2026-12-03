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
  const handleOrders = () => {
    navigate("/my-orders");
    handleCloseUserMenu();
  };
  const handleAdminOrders = () => {
    navigate("/admin/orders");
    handleCloseUserMenu();
  };

  return (
    <AppBar
      position="static"
      elevation={0}
      sx={{
        bgcolor: "#ff69b4",
        color: "#fff",
        // حواف سفلية دائرية للمساحة الممتدة تحت الناف بار
        borderBottomLeftRadius: { xs: 28, md: pathname === "/" ? 56 : 28 },
        borderBottomRightRadius: { xs: 28, md: pathname === "/" ? 56 : 28 },
        boxShadow: "0 10px 30px rgba(255, 105, 180, 0.3)",
      }}
    >
      <Container maxWidth="xl">
        <Toolbar disableGutters sx={{ minHeight: 76 }}>
          <Box
            sx={{
              display: "flex",
              flexDirection: "row",
              justifyContent: "space-between",
              width: "100%",
              alignItems: "center",
            }}
          >
            <Button variant="text" sx={{ color: "#fff", p: 0 }} onClick={() => navigate("/")}>
              <Typography
                variant="h6"
                noWrap
                sx={{ fontWeight: 800, letterSpacing: 0.5, textTransform: "none" }}
              >
                fashion hub
              </Typography>
            </Button>

            <Box sx={{ display: "flex", flexDirection: "row", alignItems: "center", gap: 2.5 }}>
              <IconButton aria-label="العربة" onClick={handleCart}>
                <Badge
                  badgeContent={cartItems.length}
                  sx={{
                    "& .MuiBadge-badge": { bgcolor: "#fff", color: "#ff69b4", fontWeight: 700 },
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
                      sx={{ bgcolor: "#fff", color: "#ff69b4", fontWeight: 700 }}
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
                    <MenuItem onClick={handleOrders}>
                      <Typography sx={{ textAlign: "center" }}>طلباتي</Typography>
                    </MenuItem>
                    {isAdmin && (
                      <MenuItem onClick={handleAdminOrders}>
                        <Typography sx={{ textAlign: "center" }}>إدارة الطلبات</Typography>
                      </MenuItem>
                    )}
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
                    px: 3,
                    "&:hover": { bgcolor: "#fff", color: "#ff69b4", borderColor: "#fff" },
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
              ملابس تلبسها كل يوم، وتبقى معك.
            </Typography>
            <Typography
              sx={{
                color: "rgba(255,255,255,0.85)",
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