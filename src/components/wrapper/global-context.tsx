import * as React from "react";
import type { Location, Profile } from "@shared/clients/WilsonClient.ts";

export interface GlobalContextInterface {
  userId: string;
  username: string;
  profile?: Profile;
  location?: Location;
  isLoading: boolean;
  eventSource?: EventSource;
}

export const GlobalContext = React.createContext<GlobalContextInterface>(
  null as never,
);
