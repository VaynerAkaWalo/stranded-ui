import { CircularProgress } from "@mui/material";

export default function LoadingPage() {
  return (
    <div className="flex h-screen items-center justify-center">
      <CircularProgress size="4rem" />
    </div>
  );
}
