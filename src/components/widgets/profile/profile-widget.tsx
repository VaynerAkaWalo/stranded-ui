import Widget from "@components/widgets/widget.tsx";
import { useContext } from "react";
import { GlobalContext } from "@components/wrapper/global-context.tsx";

export default function ProfileWidget() {
  const { profile, location } = useContext(GlobalContext);

  return (
    <Widget header="Profile" height={2}>
      <div className="grid grid-cols-2 p-4">
        <p>Name</p>
        <p className="text-end">{profile?.name}</p>
        <p>Level</p>
        <p className="text-end">{profile?.level}</p>
        <p>Gold</p>
        <p className="text-end">{profile?.gold}</p>
        <p>Location</p>
        <p className="text-end">{location?.name}</p>
      </div>
    </Widget>
  );
}
