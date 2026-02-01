import { Button } from "@mui/material";
import { Logout } from "@mui/icons-material";
import { AuthenticationClient } from "@shared/clients/BarricadeClient.ts";
import { authPath } from "@shared/path-utils.ts";

export default function LogoutButton() {
  const logout = () => {
    AuthenticationClient.logout().then(() => {
      window.location.replace(
        authPath() + "/login?target=" + window.location.toString(),
      );
    });
  };

  return (
    <Button
      className="ml-auto gap-2 rounded-lg px-4 py-2 font-bold normal-case text-stone-400 hover:bg-stone-800 hover:text-stone-200"
      variant="text"
      onClick={logout}
    >
      <span className="text-sm uppercase">Logout</span>
      <Logout fontSize="small" />
    </Button>
  );
}
