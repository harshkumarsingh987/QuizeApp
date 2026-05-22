 import {
  Avatar,
  Box,
  Button,
  Card,
  CardContent,
  Container,
  Grid,
  Stack,
  TextField,
  Typography,
} from "@mui/material";

import { motion } from "framer-motion";

import EmojiEventsIcon from "@mui/icons-material/EmojiEvents";
import MilitaryTechIcon from "@mui/icons-material/MilitaryTech";
import QuizIcon from "@mui/icons-material/Quiz";

import {
  useContext,
  useState,
  useEffect,
} from "react";

import axios from "axios";

import { AuthContext }
from "../context/AuthContext";

import Navbar
from "../components/Navbar";

const Profile = () => {

  const {
    user,
    login,
  } = useContext(AuthContext);

  // =========================
  // STATES
  // =========================

  const [name, setName] =
    useState("");

  const [profilePic, setProfilePic] =
    useState("");

  const [userData, setUserData] =
    useState(null);

  // =========================
  // LOAD USER
  // =========================

  useEffect(() => {

    loadUser();

  }, []);

  // =========================
  // LOAD USER FUNCTION
  // =========================

  const loadUser = () => {

    const storedUser =
      JSON.parse(
        localStorage.getItem("user")
      );

    if (storedUser) {

      setUserData(storedUser);

      setName(
        storedUser.username || ""
      );

      setProfilePic(
        storedUser.profilePic || ""
      );
    }
  };

  // =========================
  // UPDATE PROFILE
  // =========================

  const updateProfile =
    async () => {

      try {

        const storedUser =
          JSON.parse(
            localStorage.getItem("user")
          );

        const userId =
          storedUser?.id ||
          storedUser?._id;

        if (!userId) {

          return alert(
            "User ID Missing"
          );
        }

        // OPTIONAL API CALL
        // You can create backend API later

        const updatedUser = {
          ...storedUser,

          username: name,
        };

        // SAVE LOCAL STORAGE
        localStorage.setItem(
          "user",
          JSON.stringify(updatedUser)
        );

        // UPDATE CONTEXT
        login(updatedUser);

        // UPDATE STATE
        setUserData(updatedUser);

        alert(
          "Profile Updated"
        );

      } catch (error) {

        console.log(error);

        alert(
          "Profile Update Failed"
        );
      }
    };

  // =========================
  // PROFILE IMAGE UPLOAD
  // =========================

  const handleImageUpload =
    async (e) => {

      const file =
        e.target.files[0];

      if (!file) return;

      try {

        const storedUser =
          JSON.parse(
            localStorage.getItem("user")
          );

        const userId =
          storedUser?.id ||
          storedUser?._id;

        if (!userId) {

          return alert(
            "User ID not found. Please login again."
          );
        }

        const formData =
          new FormData();

        formData.append(
          "profilePic",
          file
        );

        formData.append(
          "userId",
          userId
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

        const updatedUser =
          res.data.user;

        // SAVE USER
        localStorage.setItem(
          "user",
          JSON.stringify(updatedUser)
        );

        // UPDATE CONTEXT
        login(updatedUser);

        // UPDATE UI
        setUserData(updatedUser);

        setProfilePic(
          updatedUser.profilePic
        );

        alert(
          "Profile Picture Updated Successfully"
        );

      } catch (error) {

        console.log(
          error.response?.data ||
          error.message
        );

        alert(
          error.response?.data?.message ||
          "Image Upload Failed"
        );
      }
    };

  return (
    <>
      <Navbar />

      <Box
        sx={{
          minHeight: "100vh",

          pt: 15,

          pb: 10,

          background:
            "linear-gradient(to right,#0F172A,#111827)",
        }}
      >

        <Container maxWidth="lg">

          {/* PROFILE CARD */}

          <motion.div
            initial={{
              opacity: 0,
              y: 40,
            }}

            animate={{
              opacity: 1,
              y: 0,
            }}
          >

            <Card
              sx={{
                background:
                  "rgba(255,255,255,0.08)",

                backdropFilter:
                  "blur(12px)",

                border:
                  "1px solid rgba(255,255,255,0.1)",

                borderRadius: "30px",

                p: 4,

                mb: 5,
              }}
            >

              <Stack
                spacing={3}
                alignItems="center"
              >

                {/* PROFILE IMAGE */}

                <Avatar
                  src={profilePic}
                  sx={{
                    width: 140,

                    height: 140,

                    border:
                      "4px solid #7C4DFF",

                    boxShadow:
                      "0 0 30px rgba(124,77,255,0.5)",
                  }}
                />

                {/* IMAGE UPLOAD */}

                <Button
                  variant="outlined"

                  component="label"

                  sx={{
                    borderColor:
                      "#7C4DFF",

                    color: "#fff",
                  }}
                >

                  Upload Profile Pic

                  <input
                    hidden
                    type="file"
                    accept="image/*"
                    onChange={
                      handleImageUpload
                    }
                  />

                </Button>

                {/* USERNAME */}

                <TextField
                  value={name}

                  onChange={(e) =>
                    setName(
                      e.target.value
                    )
                  }

                  placeholder="Enter Username"

                  sx={{
                    width: {
                      xs: "100%",
                      md: "400px",
                    },

                    input: {
                      color: "#fff",
                    },

                    "& .MuiOutlinedInput-root":
                    {
                      borderRadius:
                        "15px",

                      "& fieldset":
                      {
                        borderColor:
                          "rgba(255,255,255,0.2)",
                      },
                    },
                  }}
                />

                {/* SAVE BUTTON */}

                <motion.div
                  whileHover={{
                    scale: 1.03,
                  }}
                >

                  <Button
                    variant="contained"

                    onClick={
                      updateProfile
                    }

                    sx={{
                      px: 5,
                      py: 1.5,

                      borderRadius:
                        "15px",

                      fontWeight:
                        "bold",

                      background:
                        "linear-gradient(45deg,#7C4DFF,#00E5FF)",
                    }}
                  >
                    Save Changes
                  </Button>

                </motion.div>

                {/* USER INFO */}

                <Typography
                  variant="h4"
                  color="#fff"
                >
                  {
                    userData?.username
                  }
                </Typography>

                <Typography
                  sx={{
                    color:
                      "rgba(255,255,255,0.7)",
                  }}
                >
                  {
                    userData?.email
                  }
                </Typography>

                <Typography
                  sx={{
                    color: "#00E5FF",

                    fontWeight:
                      "bold",
                  }}
                >
                  Rank:
                  {" "}
                  {
                    userData?.rank ||
                    "Beginner"
                  }
                </Typography>

              </Stack>

            </Card>

          </motion.div>

          {/* STATS */}

          <Grid
            container
            spacing={4}
          >

            {/* TOTAL SCORE */}

            <Grid
              item
              xs={12}
              md={4}
            >

              <Card
                sx={{
                  borderRadius:
                    "25px",

                  background:
                    "rgba(255,255,255,0.08)",

                  p: 3,
                }}
              >

                <CardContent>

                  <Stack spacing={2}>

                    <EmojiEventsIcon
                      sx={{
                        fontSize: 50,

                        color:
                          "#FFD700",
                      }}
                    />

                    <Typography
                      variant="h5"
                      color="#fff"
                    >
                      Total Score
                    </Typography>

                    <Typography
                      variant="h3"
                      fontWeight="bold"
                      color="#fff"
                    >
                      {
                        userData?.totalScore
                      }
                    </Typography>

                  </Stack>

                </CardContent>

              </Card>

            </Grid>

            {/* QUIZZES PLAYED */}

            <Grid
              item
              xs={12}
              md={4}
            >

              <Card
                sx={{
                  borderRadius:
                    "25px",

                  background:
                    "rgba(255,255,255,0.08)",

                  p: 3,
                }}
              >

                <CardContent>

                  <Stack spacing={2}>

                    <QuizIcon
                      sx={{
                        fontSize: 50,

                        color:
                          "#00E5FF",
                      }}
                    />

                    <Typography
                      variant="h5"
                      color="#fff"
                    >
                      Quizzes Played
                    </Typography>

                    <Typography
                      variant="h3"
                      fontWeight="bold"
                      color="#fff"
                    >
                      {
                        userData?.quizzesPlayed
                      }
                    </Typography>

                  </Stack>

                </CardContent>

              </Card>

            </Grid>

            {/* LEVEL */}

            <Grid
              item
              xs={12}
              md={4}
            >

              <Card
                sx={{
                  borderRadius:
                    "25px",

                  background:
                    "rgba(255,255,255,0.08)",

                  p: 3,
                }}
              >

                <CardContent>

                  <Stack spacing={2}>

                    <MilitaryTechIcon
                      sx={{
                        fontSize: 50,

                        color:
                          "#7C4DFF",
                      }}
                    />

                    <Typography
                      variant="h5"
                      color="#fff"
                    >
                      Level
                    </Typography>

                    <Typography
                      variant="h3"
                      fontWeight="bold"
                      color="#fff"
                    >
                      {
                        userData?.level
                      }
                    </Typography>

                  </Stack>

                </CardContent>

              </Card>

            </Grid>

          </Grid>

        </Container>

      </Box>
    </>
  );
};

export default Profile;