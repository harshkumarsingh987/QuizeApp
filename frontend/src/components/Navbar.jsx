import {
  AppBar,
  Toolbar,
  Typography,
  Button,
  Stack,
  Container,
  Avatar,
  IconButton,
  Menu,
  MenuItem,
  Box,
} from "@mui/material";

import {
  useEffect,
  useState,
} from "react";

import { motion } from "framer-motion";

import {
  Link,
  useLocation,
  useNavigate,
} from "react-router-dom";

import axios from "axios";

import HomeIcon from "@mui/icons-material/Home";
import SportsEsportsIcon from "@mui/icons-material/SportsEsports";
import EmojiEventsIcon from "@mui/icons-material/EmojiEvents";
import SmartToyIcon from "@mui/icons-material/SmartToy";
import CameraAltIcon from "@mui/icons-material/CameraAlt";

const Navbar = () => {

  const location =
    useLocation();

  const navigate =
    useNavigate();

  // USER
  const [user, setUser] =
    useState(null);

  // PROFILE MENU
  const [anchorEl, setAnchorEl] =
    useState(null);

  const open =
    Boolean(anchorEl);

  // LOAD USER
  useEffect(() => {

    const storedUser =
      localStorage.getItem("user");

    try {

      setUser(
        storedUser
          ? JSON.parse(storedUser)
          : null
      );

    } catch (err) {

      console.log(
        "Invalid user data"
      );

      setUser(null);
    }

  }, [location.pathname]);

  // NAV ITEMS
  const navItems = [
    {
      name: "Home",
      path: "/",
      icon: (
        <HomeIcon fontSize="small" />
      ),
    },

    {
      name: "Battle",
      path: "/quiz",
      icon: (
        <SportsEsportsIcon fontSize="small" />
      ),
    },

    {
      name: "Leaderboard",
      path: "/result",
      icon: (
        <EmojiEventsIcon fontSize="small" />
      ),
    },

    {
      name: "AI Chat",
      path: "/ai-chat",
      icon: (
        <SmartToyIcon fontSize="small" />
      ),
    },
  ];

  // LOGOUT
  const handleLogout = () => {

    localStorage.removeItem(
      "user"
    );

    setUser(null);

    navigate("/login");
  };

  // MENU OPEN
  const handleMenuOpen = (e) => {

    setAnchorEl(
      e.currentTarget
    );
  };

  // MENU CLOSE
  const handleMenuClose = () => {

    setAnchorEl(null);
  };

  // IMAGE UPLOAD
  const handleImageUpload =
    async (e) => {

      try {

        const file =
          e.target.files[0];

        if (!file) return;

        const formData =
          new FormData();

        formData.append(
          "profilePic",
          file
        );

        formData.append(
  "userId",
  user.id
);

        const res =
          await axios.post(
            "http://localhost:5000/api/users/upload-profile",

            formData, 
             {
      headers: {
        "Content-Type":
          "multipart/form-data",
      },
    }
          );  

        // UPDATE USER
        localStorage.setItem(
          "user",

          JSON.stringify(
            res.data.user
          )
        );

        setUser(
          res.data.user
        );

      } catch (error) {

        console.log(error);
      }
    };

  return (
    <AppBar
      position="fixed"

      elevation={0}

      sx={{
        background:
          "rgba(15,23,42,0.7)",

        backdropFilter:
          "blur(12px)",

        borderBottom:
          "1px solid rgba(255,255,255,0.08)",
      }}
    >
      <Container maxWidth="xl">

        <Toolbar
          sx={{
            display: "flex",

            justifyContent:
              "space-between",

            py: 1,
          }}
        >

          {/* LOGO */}

          <motion.div
            initial={{
              opacity: 0,
              x: -40,
            }}

            animate={{
              opacity: 1,
              x: 0,
            }}
          >
            <Typography
              variant="h5"

              sx={{
                fontWeight:
                  "bold",

                letterSpacing: 1,

                background:
                  "linear-gradient(45deg,#7C4DFF,#00E5FF)",

                WebkitBackgroundClip:
                  "text",

                WebkitTextFillColor:
                  "transparent",

                cursor: "pointer",
              }}

              onClick={() =>
                navigate("/")
              }
            >
              BrainBattle AI
            </Typography>
          </motion.div>

          {/* NAV LINKS */}

          <Stack
            direction="row"

            spacing={2}

            alignItems="center"

            sx={{
              display: {
                xs: "none",
                md: "flex",
              },
            }}
          >

            {navItems.map(
              (
                item,
                index
              ) => {

                const isActive =
                  location.pathname ===
                  item.path;

                return (
                  <motion.div
                    key={index}

                    whileHover={{
                      scale: 1.05,
                      y: -2,
                    }}
                  >
                    <Button
                      component={Link}

                      to={item.path}

                      startIcon={
                        item.icon
                      }

                      sx={{
                        color:
                          isActive
                            ? "#00E5FF"
                            : "#fff",

                        borderRadius:
                          "12px",

                        px: 2,

                        background:
                          isActive
                            ? "rgba(255,255,255,0.08)"
                            : "transparent",

                        transition:
                          "0.3s",

                        "&:hover":
                          {
                            background:
                              "rgba(255,255,255,0.08)",

                            color:
                              "#00E5FF",
                          },
                      }}
                    >
                      {item.name}
                    </Button>
                  </motion.div>
                );
              }
            )}
          </Stack>

          {/* AUTH SECTION */}

          <Stack
            direction="row"

            spacing={2}

            alignItems="center"
          >

            {user ? (
              <>

                {/* USERNAME */}

                <Typography
                  sx={{
                    color:
                      "#00E5FF",

                    fontWeight:
                      "bold",

                    display: {
                      xs: "none",
                      md: "block",
                    },
                  }}
                >
                  {user.username}
                </Typography>

                {/* HIDDEN INPUT */}

                <input
                  type="file"

                  hidden

                  id="profileUpload"

                  accept="image/*"

                  onChange={
                    handleImageUpload
                  }
                />

                {/* AVATAR */}

                <motion.div
                  whileHover={{
                    scale: 1.08,
                  }}
                >
                  <IconButton
                    onClick={
                      handleMenuOpen
                    }
                  >

                    <Avatar
                      src={
                        user?.profilePic
                      }

                      sx={{
                        width: 45,

                        height: 45,

                        border:
                          "2px solid rgba(255,255,255,0.2)",

                        boxShadow:
                          "0 0 15px rgba(124,77,255,0.4)",

                        cursor:
                          "pointer",
                      }}
                    />
                  </IconButton>
                </motion.div>

                {/* MENU */}

                <Menu
                  anchorEl={
                    anchorEl
                  }

                  open={open}

                  onClose={
                    handleMenuClose
                  }

                  PaperProps={{
                    sx: {
                      background:
                        "#111827",

                      color:
                        "white",

                      borderRadius:
                        "15px",

                      minWidth:
                        "180px",
                    },
                  }}
                >

                  <MenuItem
                    onClick={() => {

                      navigate(
                        "/profile"
                      );

                      handleMenuClose();
                    }}
                  >
                    👤 Profile
                  </MenuItem>

                  <MenuItem>

                    <label
                      htmlFor="profileUpload"

                      style={{
                        cursor:
                          "pointer",

                        width:
                          "100%",
                      }}
                    >
                      <Box
                        sx={{
                          display:
                            "flex",

                          alignItems:
                            "center",

                          gap: 1,
                        }}
                      >
                        <CameraAltIcon
                          fontSize="small"
                        />

                        Upload Photo
                      </Box>
                    </label>

                  </MenuItem>

                  <MenuItem
                    onClick={
                      handleLogout
                    }
                  >
                    🚪 Logout
                  </MenuItem>

                </Menu>

              </>
            ) : (
              <>
                <Button
                  component={Link}

                  to="/login"

                  sx={{
                    color:
                      "white",
                  }}
                >
                  Login
                </Button>

                <Button
                  component={Link}

                  to="/register"

                  variant="contained"

                  sx={{
                    borderRadius:
                      "12px",

                    background:
                      "linear-gradient(45deg,#7C4DFF,#00E5FF)",
                  }}
                >
                  Register
                </Button>
              </>
            )}
          </Stack>

        </Toolbar>
      </Container>
    </AppBar>
  );
};

export default Navbar;