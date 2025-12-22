import { X } from "lucide-react";
import { motion } from "framer-motion";

interface DenominationBadgeProps {
  amountCents: number;
  onRemove?: () => void;
  isRemovable?: boolean;
}

export function DenominationBadge({ amountCents, onRemove, isRemovable = false }: DenominationBadgeProps) {
  const display = amountCents >= 100 
    ? `$${(amountCents / 100).toFixed(2)}` 
    : `${amountCents}c`;

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.8 }}
      className={`
        inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-sm font-semibold shadow-sm
        ${amountCents >= 100 
          ? 'bg-secondary text-secondary-foreground border border-secondary/20' 
          : 'bg-white text-foreground border border-border'
        }
      `}
    >
      <span>{display}</span>
      {isRemovable && onRemove && (
        <button
          onClick={onRemove}
          className="ml-1 rounded-full p-0.5 hover:bg-black/10 dark:hover:bg-white/20 transition-colors"
        >
          <X className="w-3 h-3" />
        </button>
      )}
    </motion.div>
  );
}
