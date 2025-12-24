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
            alt="dropbox-space-manager-logo"
          />
          <Typography component="h2" variant="h3" color="text.primary">
            Dropbox Space Manager
          </Typography>

          <Typography variant="h5" color="text.secondary">
            {`Clean Up Your Dropbox Storage with ChatGPT 🗂️`}
          </Typography>
          <Grid container my={1} spacing={5} alignItems={"flex-start"}>
            <Grid item xs={12} md={7}>
              <Typography
                variant="h5"
                color="text.primary"
                textAlign={"left"}
                py={2}
              >
                {`A Dropbox-powered backend tool for ChatGPT to identify and clean up storage bloat`}
              </Typography>
              <Typography
                variant="subtitle2"
                color="text.secondary"
                textAlign={"left"}
                mb={2}
              >
                {`Dropbox Space Manager enables ChatGPT to detect problematic files in your Dropbox account and perform user-approved cleanup actions. This app operates within the ChatGPT Apps ecosystem, where ChatGPT delegates real-world actions to developer-built tools.`}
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
                  <strong>Large File Detection:</strong> Identifies files exceeding a size threshold that significantly contribute to storage usage
                </Typography>
                <Typography component="li" variant="subtitle2" color="text.secondary" textAlign={"left"} mb={1}>
                  <strong>Duplicate File Detection:</strong> Identifies duplicate files based on content identity to help you reclaim storage space
                </Typography>
                <Typography component="li" variant="subtitle2" color="text.secondary" textAlign={"left"} mb={1}>
                  <strong>Unified Cleanup:</strong> Performs safe cleanup actions on files selected by the user or ChatGPT, with support for deletion or archiving
                </Typography>
                <Typography component="li" variant="subtitle2" color="text.secondary" textAlign={"left"} mb={1}>
                  <strong>ChatGPT Integration:</strong> Works seamlessly through conversational instructions or UI interactions, with consistent behavior in both modes
                </Typography>
              </Box>
              
              <Typography
                variant="subtitle2"
                color="text.secondary"
                textAlign={"left"}
                mb={2}
              >
                <strong>Perfect For:</strong> Users with large Dropbox accounts looking to free up storage space, identify storage bloat, remove duplicate files, and manage their cloud storage more efficiently through natural conversation with ChatGPT.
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
      GET DROPBOX SPACE MANAGER FOR CHROME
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
      GET DROPBOX SPACE MANAGER FOR FIREFOX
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
    GET DROPBOX SPACE MANAGER FOR EDGE
  </Button>
</Box>

              <Box textAlign={"left"}>
                <Link
                  variant="subtitle2"
                  href="https://docs.google.com/document/d/1tB36SJmk_h15GnUKWh7Zx1ybtUPI49utMc6sUr7TROs/edit?usp=sharing"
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
                    src="https://www.youtube.com/embed/n8nToQsfzlc"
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
