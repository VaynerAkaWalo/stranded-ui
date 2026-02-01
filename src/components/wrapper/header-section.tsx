import LogoutButton from "@components/wrapper/logout-button.tsx";
import { useContext } from "react";
import { GlobalContext } from "@components/wrapper/global-context.tsx";
import { formatNumber } from "@shared/number-format.ts";
import { ActionContext } from "@components/action/action-context.tsx";

export default function HeaderSection() {
  const { profile, location } = useContext(GlobalContext);
  const { left, max } = useContext(ActionContext);

  const hasActiveAction = max > 0;

  return (
    <div className="sticky top-0 z-50 flex w-full items-center justify-between border-b-2 border-stone-800 bg-stone-900 px-8 py-4 shadow-md">
      <div className="flex items-center gap-12">
        <p className="text-2xl font-bold text-white">STRANDED</p>

        {profile && (
          <div className="flex gap-8 text-sm">
            <div className="flex w-24 flex-col">
              <span className="text-xs uppercase text-stone-500">Name</span>
              <span className="truncate font-bold text-stone-200" title={profile.name}>{profile.name}</span>
            </div>
            <div className="flex w-16 flex-col">
              <span className="text-xs uppercase text-stone-500">Level</span>
              <span className="font-bold text-stone-200">{formatNumber(profile.level)}</span>
            </div>
            <div className="flex w-16 flex-col">
              <span className="text-xs uppercase text-stone-500">Gold</span>
              <span className="font-bold text-stone-200">{formatNumber(profile.gold)}</span>
            </div>
            <div className="flex w-32 flex-col">
              <span className="text-xs uppercase text-stone-500">Location</span>
              <span className="truncate font-bold text-stone-200" title={location?.name}>{location?.name ?? "Unknown"}</span>
            </div>
            {hasActiveAction && (
              <div className="flex w-24 flex-col">
                <span className="text-xs uppercase text-stone-500">Actions</span>
                <span className="font-bold text-stone-200">{left} / {max}</span>
              </div>
            )}
          </div>
        )}
      </div>
      <LogoutButton />
    </div>
  );
}
