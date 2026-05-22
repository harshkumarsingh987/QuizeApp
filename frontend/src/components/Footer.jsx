 import {
  Box,
  Container,
  Typography,
  Stack,
} from "@mui/material";

import { FaGithub, FaLinkedin } from "react-icons/fa";

const Footer = () => {
  return (
    <Box
      sx={{
        py: 4,
        borderTop:
          "1px solid rgba(255,255,255,0.1)",
        background: "#0F172A",
      }}
    >
      <Container maxWidth="lg">
        <Stack
          spacing={2}
          alignItems="center"
        >
          <Typography variant="h6">
            BrainBattle AI
          </Typography>

          <Stack direction="row" spacing={3}>
            <FaGithub size={24} />
            <FaLinkedin size={24} />
          </Stack>

          <Typography
            sx={{
              color: "text.secondary",
            }}
          >
            © 2026 BrainBattle AI. All rights reserved.
          </Typography>
        </Stack>
      </Container>
    </Box>
  );
};

export default Footer;