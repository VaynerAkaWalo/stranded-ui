import type { ReactNode } from "react";

interface WidgetProps {
  children: ReactNode;
  header: string;
  height?: number;
  width?: number;
}

const heightStyles: Record<number, string> = {
  1: "row-span-1",
  2: "row-span-2",
  3: "row-span-3",
};

const widthStyles: Record<number, string> = {
  1: "col-span-1",
  2: "col-span-2",
};

export default function Widget({
  children,
  header,
  height = 1,
  width = 1,
}: WidgetProps) {
  return (
    <div
      className={`flex flex-col rounded-2xl border-2 ${heightStyles[height]} ${widthStyles[width]}`}
    >
      <div className="border-b-2 py-2">
        <p className="text-center font-bold">{header}</p>
      </div>
      {children}
    </div>
  );
}
