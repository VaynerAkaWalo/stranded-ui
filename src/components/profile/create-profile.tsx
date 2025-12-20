import { Button, TextField } from "@mui/material";
import { type ChangeEvent, useState } from "react";
import {
  type CreateProfile,
  StrandedClient,
} from "@shared/clients/WilsonClient.ts";

export default function CreateProfile() {
  const [name, setName] = useState<string>("");

  const updateName = (e: ChangeEvent<HTMLInputElement>) => {
    setName(e.target.value);
  };

  const createProfile = () => {
    if (name.length < 4) {
      return;
    }

    const request: CreateProfile = {
      name,
    };

    StrandedClient.CreateProfile(request).then(() => {
      window.location.reload();
    });
  };

  return (
    <div className="flex h-screen items-center justify-center">
      <div className="flex h-1/3 w-1/3 flex-col items-center justify-evenly border-2">
        <TextField label="Type your name" value={name} onChange={updateName} />
        <Button variant="contained" onClick={createProfile}>
          Start your adventure
        </Button>
      </div>
    </div>
  );
}
