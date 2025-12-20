import { useState } from "react";

export default function LocationContainer() {
  const [location] = useState<string>("Start island");

  return (
    <div className="h-10 w-full border-b-2 text-center">
      <p>Current location: {location}</p>
    </div>
  );
}
