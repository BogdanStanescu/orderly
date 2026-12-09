import { CARD_CLASS_NAME } from "@/constants/styles";
import type { EmptyStateProps } from "./empty-state.types";

export const EmptyState = ({ title, children }: EmptyStateProps) => (
  <div
    className={`${CARD_CLASS_NAME} flex flex-col items-center gap-4 px-6 py-14 text-center`}
  >
    <p className="text-lg font-semibold">{title}</p>
    {children}
  </div>
);
