import { UtensilsCrossed } from "lucide-react";

export function Brand() {
  return (
    <span className="brand">
      <span className="brand-symbol">
        <UtensilsCrossed size={20} strokeWidth={1.6} />
      </span>
      <span className="brand-word">
        SUSHI <span>STOP</span>
        <span className="brand-sub">JAPANESE FOOD · GUADALAJARA</span>
      </span>
    </span>
  );
}
