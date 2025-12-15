"use client";
import { useThemeContext } from "@/components/context/theme-context";
import DownloadIcon from "@mui/icons-material/Download";
import {
  Alert,
  alpha,
  Box,
  Button,
  Card,
  CardContent,
  CardMedia,
  Container,
  Grid,
  Link,
  Typography,
} from "@mui/material";
import Image from "next/image";
import { ToggleColorMode } from "../toggle-color-mode";

const EXT_URL = {
  chrome: "https://chromewebstore.google.com/detail/gpt-reader-a-free-chatgpt/aeggkceabpfajnglgaeadofdmeboimml?authuser=0&hl=en",
  firefox: "https://addons.mozilla.org/en-US/firefox/addon/gpt-reader/",
  edge: "https://microsoftedge.microsoft.com/addons/detail/oalnicbngdjhapmbjnoampbhioncjleo",
}
const DownloadUI = () => {
  const { mode, toggleTheme } = useThemeContext();

  return (
    <Box
    id="download-header"
      sx={(theme) => ({
        width: "100%",
        backgroundImage:
          theme.palette.mode === "light"
            ? "linear-gradient(180deg, #CEE5FD, #FFF)"
            : `linear-gradient(#02294F, ${alpha("#090E10", 0.0)})`,
        backgroundSize: "100% 20%",
        backgroundRepeat: "no-repeat",
      })}
    >
      <Box sx={{ float: "right", pt: 2, pr: 2 }}>
        <ToggleColorMode mode={mode} toggleColorMode={toggleTheme} />
      </Box>
      <Container
        id="Creators"
        sx={{
          pt: { xs: 10 },
          pb: { xs: 8, sm: 12 },
          gap: { xs: 3, sm: 6 },
        }}
      >
        <Box
          sx={{
            width: "100%",
            textAlign: "center",
          }}
        >
          <Image
            src={"/images/logo.png"}
            width={100}
            height={100}
            alt="focus-with-purpose-logo"
          />
          <Typography component="h2" variant="h3" color="text.primary">
            Focus With Purpose
          </Typography>

          <Typography variant="h5" color="text.secondary">
            {`Stay Focused & Productive Online ⏳`}
          </Typography>
          <Grid container my={1} spacing={5} alignItems={"center"}>
            <Grid item xs={12} md={7}>
              <Typography
                variant="h5"
                color="text.primary"
                textAlign={"left"}
                py={2}
              >
                {`A powerful focus and time-management extension for intentional browsing`}
              </Typography>
              <Typography
                variant="subtitle2"
                color="text.secondary"
                textAlign={"left"}
                mb={2}
              >
                {`Instead of blocking websites completely, Focus With Purpose helps you browse with intention. You decide why you're visiting and how long you stay — turning distractions into deliberate actions.`}
              </Typography>
              
              <Typography
                variant="h6"
                color="text.primary"
                textAlign={"left"}
                mt={3}
                mb={1}
              >
                🔥 Key Features
              </Typography>
              
              <Box component="ul" sx={{ pl: 2, mb: 2 }}>
                <Typography component="li" variant="subtitle2" color="text.secondary" textAlign={"left"} mb={1}>
                  <strong>Purpose Tracking:</strong> Define exactly why you are visiting each website to avoid mindless browsing
                </Typography>
                <Typography component="li" variant="subtitle2" color="text.secondary" textAlign={"left"} mb={1}>
                  <strong>Time Management & Countdown Timers:</strong> Set time limits and track your session with a visible countdown
                </Typography>
                <Typography component="li" variant="subtitle2" color="text.secondary" textAlign={"left"} mb={1}>
                  <strong>Visual Sticky Notes:</strong> Draggable sticky notes stay on your screen as a constant reminder
                </Typography>
                <Typography component="li" variant="subtitle2" color="text.secondary" textAlign={"left"} mb={1}>
                  <strong>Editable Anytime:</strong> Update your purpose or extend time with one click
                </Typography>
                <Typography component="li" variant="subtitle2" color="text.secondary" textAlign={"left"} mb={1}>
                  <strong>Timer Alerts & Notifications:</strong> Get notified when your time is up so you stay accountable
                </Typography>
                <Typography component="li" variant="subtitle2" color="text.secondary" textAlign={"left"} mb={1}>
                  <strong>Custom Website Controls:</strong> Whitelist or blacklist specific sites based on your needs
                </Typography>
                <Typography component="li" variant="subtitle2" color="text.secondary" textAlign={"left"} mb={1}>
                  <strong>Cross-Site Tracking:</strong> One sticky note per website for clear, organized focus
                </Typography>
              </Box>
              
              <Typography
                variant="subtitle2"
                color="text.secondary"
                textAlign={"left"}
                mb={2}
              >
                <strong>Perfect For:</strong> Students managing study time, professionals staying focused during work hours, remote workers avoiding distractions, and anyone trying to reduce screen time and build better habits.
              </Typography>

              <Box
  py={3}
  display="flex"
  flexDirection="column"
  alignItems="center"
  width="100%"
  gap={2}
>
  <Box
    display="flex"
    justifyContent="center"
    flexWrap="wrap"
    gap={2}
    width="100%"
  >
    <Button
      href={EXT_URL.chrome}
      target="_blank"
      color="success"
      variant="contained"
      sx={{
        width: { md: "320px", xs: "100%" },
        display: "flex",
        alignItems: "center",
        gap: 2,
        fontWeight: 700,
        color: "#fff",
        height: "fit-content",
      }}
    >
      <Image src="/images/chrome.png" alt="chrome" width={20} height={20} />
      GET FOCUS WITH PURPOSE FOR CHROME
    </Button>

    <Button
      href={EXT_URL.firefox}
      target="_blank"
      color="success"
      variant="contained"
      sx={{
        width: { md: "320px", xs: "100%" },
        display: "flex",
        alignItems: "center",
        gap: 1,
        fontWeight: 700,
        color: "#fff",
        height: "fit-content",
      }}
    >
      <Image src="/images/firefox.png" alt="firefox" width={20} height={20} />
      GET FOCUS WITH PURPOSE FOR FIREFOX
    </Button>
  </Box>

  <Button
    href={EXT_URL.edge}
    target="_blank"
    color="success"
    variant="contained"
    sx={{
      width: { md: "320px", xs: "100%" },
      display: "flex",
      alignItems: "center",
      gap: 1,
      fontWeight: 700,
      color: "#fff",
      height: "fit-content",
    }}
  >
    <Image src="/images/edge.png" alt="edge" width={20} height={20} />
    GET FOCUS WITH PURPOSE FOR EDGE
  </Button>
</Box>

              <Box textAlign={"left"}>
                <Link
                  variant="subtitle2"
                  href="https://docs.google.com/document/d/1pbF6rLQ1kQnPhfqMu7_vDg431Pp32uRBgedl8B48RRg/edit?usp=sharing"
                >
                  {`By clicking the link above, you agree to our Terms of Use.`}
                </Link>
              </Box>
            </Grid>
            <Grid item xs={12} md={5}>
              <Card>
                <CardContent>
                  <Typography component="h2" variant="h5" color="text.primary">
                    How It Works
                  </Typography>
                  <CardMedia
                    component={"iframe"}
                    height={300}
                    src="https://www.youtube.com/embed/fsu0EhLWVQ4"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                    sx={{ mt: 1, borderRadius: 1, border: 0 }}
                  />
                </CardContent>
              </Card>
            </Grid>
          </Grid>
        </Box>
      </Container>
    </Box>
  );
};

export default DownloadUI;
