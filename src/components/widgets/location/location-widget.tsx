import Widget from "@components/widgets/widget.tsx";
import { type ReactNode, useEffect, useState } from "react";
import LocationCell from "@components/widgets/location/location-cell.tsx";
import { StrandedClient } from "@shared/clients/WilsonClient.ts";

const cols = 32;
const rows = 32;

const emptyArray = () => {
  return [...Array(cols)].map(() => Array(rows));
};

export default function LocationWidget() {
  const [map, setMap] = useState(emptyArray());

  useEffect(() => {
    const loadLocations = async () => {
      const { data: response } = await StrandedClient.GetAllLocations();
      let mapWithLocations = emptyArray();

      response.items.forEach((location) => {
        mapWithLocations[location.latitude][location.longitude] = location;
      });

      setMap(mapWithLocations);
    };
    loadLocations();
  }, []);

  const cells: ReactNode[] = [];
  for (let col = 0; col < cols; col++) {
    for (let row = 0; row < rows; row++) {
      cells.push(<LocationCell location={map[col][row]} />);
    }
  }

  return (
    <Widget header="Map" width={2} height={3}>
      <div className="flex h-full p-3">
        <div className={`mx-auto grid aspect-square grid-cols-32 grid-rows-32`}>
          {cells}
        </div>
      </div>
    </Widget>
  );
}
