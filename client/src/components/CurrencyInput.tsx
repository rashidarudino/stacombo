import React, { useState, useEffect } from "react";
import { DollarSign } from "lucide-react";

interface CurrencyInputProps {
  value: number; // in cents
  onChange: (value: number) => void;
  className?: string;
  placeholder?: string;
}

export function CurrencyInput({ value, onChange, className = "", placeholder }: CurrencyInputProps) {
  const [displayValue, setDisplayValue] = useState("");

  // Update display when prop changes (from external resets or presets)
  useEffect(() => {
    if (value === 0 && displayValue === "") return;
    setDisplayValue((value / 100).toFixed(2));
  }, [value]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const inputValue = e.target.value;
    
    // Allow empty input
    if (inputValue === "") {
      setDisplayValue("");
      onChange(0);
      return;
    }

    // Regex for valid currency format (allows one decimal point)
    if (/^\d*\.?\d{0,2}$/.test(inputValue)) {
      setDisplayValue(inputValue);
      
      const floatVal = parseFloat(inputValue);
      if (!isNaN(floatVal)) {
        onChange(Math.round(floatVal * 100));
      }
    }
  };

  return (
    <div className={`relative ${className}`}>
      <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
        <DollarSign className="h-5 w-5 text-muted-foreground" />
      </div>
      <input
        type="text"
        inputMode="decimal"
        className="block w-full pl-10 pr-4 py-3 bg-white border border-input rounded-xl text-lg font-medium shadow-sm transition-all focus:ring-2 focus:ring-primary/20 focus:border-primary focus:outline-none placeholder:text-muted-foreground/50 text-foreground"
        placeholder={placeholder || "0.00"}
        value={displayValue}
        onChange={handleChange}
      />
    </div>
  );
}
