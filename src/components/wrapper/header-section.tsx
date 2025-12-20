import LogoutButton from "@components/wrapper/logout-button.tsx";

export default function HeaderSection() {
  return (
    <div className="mx-auto flex w-full items-center rounded-2xl border-2 bg-stone-900 px-4 py-4">
      <p className="text-2xl font-bold">Stranded</p>
      <LogoutButton />
    </div>
  );
}
