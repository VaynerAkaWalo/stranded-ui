import { useContext } from "react";
import { Footer } from "@components/wrapper/footer.tsx";
import LoadingPage from "@components/wrapper/loading-page.tsx";
import { GlobalContext } from "@components/wrapper/global-context.tsx";
import CreateProfile from "@components/profile/create-profile.tsx";
import { createTheme, ThemeProvider } from "@mui/material";
import HeaderSection from "@components/wrapper/header-section.tsx";
import ProfileWidget from "@components/widgets/profile/profile-widget.tsx";
import ActionWidget from "@components/widgets/action/action-widget.tsx";
import EventFeedWidget from "@components/widgets/event/event-feed-widget.tsx";
import LocationWidget from "./components/widgets/location/location-widget";

const darkTheme = createTheme({
  palette: {
    mode: "dark",
    primary: {
      main: "#FFFFFF",
    },
  },
});

export default function App() {
  const { isLoading, profile } = useContext(GlobalContext);

  const shouldShowCreateProfile = () => {
    return !isLoading && !profile;
  };

  const shouldShowGame = () => {
    return !isLoading && profile;
  };

  return (
    <ThemeProvider theme={darkTheme}>
      <div className="flex min-h-screen flex-col bg-zinc-900 p-8">
        {isLoading && <LoadingPage />}
        {shouldShowCreateProfile() && <CreateProfile />}
        {shouldShowGame() && <Container />}
      </div>
      <Footer />
    </ThemeProvider>
  );
}

function Container() {
  return (
    <div className="flex flex-grow flex-col">
      <HeaderSection />
      <div className="grid h-full flex-grow grid-cols-4 grid-rows-4 gap-6 py-10">
        <ProfileWidget />
        <ActionWidget />
        <EventFeedWidget eventsToKeep={13} />
        <LocationWidget />
      </div>
    </div>
  );
}
