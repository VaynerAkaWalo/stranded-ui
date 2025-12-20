import { useContext } from "react";
import { GlobalContext } from "@components/wrapper/global-context.tsx";
import type { Location } from "@shared/clients/WilsonClient.ts";

interface cellProps {
  location: Location;
}

export default function LocationCell({ location }: cellProps) {
  const { location: playerLocation } = useContext(GlobalContext);

  const isPlayerLocation =
    location?.longitude === playerLocation?.longitude &&
    playerLocation?.latitude === location?.latitude;

  const terrainStyle = () => {
    if (!location) {
      return "";
    }

    if (isPlayerLocation) {
      return "bg-rose-500 border-rose-600";
    }

    if (location.type === "OCEAN") {
      return "bg-blue-500 border-blue-600";
    }

    if (location.type === "FOREST") {
      return "bg-green-500 border-green-600";
    }

    if (location.type === "BEACH") {
      return "bg-amber-200 border-yellow-300";
    }

    if (location.type === "MOUNTAINS") {
      return "bg-slate-500 border-slate-600";
    }

    return "";
  };

  return (
    <div
      className={`aspect-square border-2 text-center hover:border-purple-500 ${terrainStyle()}`}
    ></div>
  );
}
