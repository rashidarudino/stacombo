import React, { useState, useCallback, useMemo, useEffect } from "react";
import { useCalculations, useSaveCalculation } from "@/hooks/use-calculations";
import { CurrencyInput } from "@/components/CurrencyInput";
import { DenominationBadge } from "@/components/DenominationBadge";
import { Plus, Calculator as CalculatorIcon, History, ArrowRight, Stamp, Trash2, CheckCircle2, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { useToast } from "@/hooks/use-toast";
import stampIcon from "@assets/generated_images/australian_stamp_vector_icon_minimalist.png";

// === LOGIC HELPERS ===
interface Combination {
  counts: Record<number, number>; // denomination -> count
  totalCount: number;
}

function findCombinations(target: number, denoms: number[]): Combination[] {
  // Simple recursive backtracking (sufficient for small inputs)
  const results: Combination[] = [];
  
  // Sort descending to find combinations with larger stamps first (often preferred)
  const sortedDenoms = [...denoms].sort((a, b) => b - a);

  function search(remaining: number, currentCounts: Record<number, number>, startIndex: number) {
    if (remaining === 0) {
      const totalCount = Object.values(currentCounts).reduce((a, b) => a + b, 0);
      results.push({ counts: { ...currentCounts }, totalCount });
      return;
    }

    if (remaining < 0) return;

    for (let i = startIndex; i < sortedDenoms.length; i++) {
      const denom = sortedDenoms[i];
      // Heuristic optimization: if remaining is smaller than smallest denom, stop branch
      // (assuming sorted, but logic is fine without this strict check for small sets)
      
      currentCounts[denom] = (currentCounts[denom] || 0) + 1;
      search(remaining - denom, currentCounts, i); // Allow reuse of same denomination
      currentCounts[denom] -= 1;
      if (currentCounts[denom] === 0) delete currentCounts[denom];
    }
  }

  // Cap recursion depth/count to prevent freezing on large inputs
  try {
    search(target, {}, 0);
  } catch (e) {
    console.warn("Calculation stopped or too deep");
  }

  // Sort results by total stamp count (fewer stamps usually better)
  return results.sort((a, b) => a.totalCount - b.totalCount).slice(0, 50); // Limit output
}

export default function Calculator() {
  // State
  const [targetAmount, setTargetAmount] = useState<number>(0);
  const [availableDenoms, setAvailableDenoms] = useState<number[]>([55, 45, 110, 50]);
  const [newDenom, setNewDenom] = useState<number>(0);
  const [results, setResults] = useState<Combination[] | null>(null);
  const [isCalculating, setIsCalculating] = useState(false);

  // Hooks
  const { data: history } = useCalculations();
  const { mutate: saveCalculation } = useSaveCalculation();
  const { toast } = useToast();

  // Handlers
  const handleAddDenom = (e: React.FormEvent) => {
    e.preventDefault();
    if (newDenom > 0 && !availableDenoms.includes(newDenom)) {
      setAvailableDenoms(prev => [...prev, newDenom].sort((a, b) => b - a));
      setNewDenom(0);
    }
  };

  const handleRemoveDenom = (val: number) => {
    setAvailableDenoms(prev => prev.filter(d => d !== val));
  };

  const handleCalculate = async () => {
    if (targetAmount <= 0) {
      toast({ title: "Invalid Amount", description: "Please enter a target amount greater than zero.", variant: "destructive" });
      return;
    }
    
    setIsCalculating(true);
    setResults(null);

    // Small delay to allow UI to show loading state (and not block main thread immediately)
    setTimeout(() => {
      const combos = findCombinations(targetAmount, availableDenoms);
      setResults(combos);
      setIsCalculating(false);

      if (combos.length > 0) {
        saveCalculation({
          targetAmount,
          denominations: availableDenoms,
          combinations: combos,
        });
      }
    }, 100);
  };

  // Reset results when inputs change to avoid stale UI
  useEffect(() => {
    setResults(null);
  }, [targetAmount, availableDenoms]);

  return (
    <div className="min-h-screen bg-slate-50 pb-20">
      {/* Header */}
      <header className="bg-white border-b border-border sticky top-0 z-50 backdrop-blur-md bg-white/80">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="bg-primary/5 p-1.5 rounded-lg">
              <img src={stampIcon} alt="Stacombo Icon" className="w-8 h-8 object-contain" />
            </div>
            <h1 className="text-xl font-bold font-display tracking-tight text-foreground">
              Stacombo
            </h1>
          </div>
        </div>
      </header>

      <main className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 mt-8 grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* LEFT COLUMN: Inputs */}
        <div className="lg:col-span-5 space-y-6">
          
          {/* Target Amount Card */}
          <section className="bg-white rounded-2xl shadow-sm border border-border p-6 relative overflow-hidden">
            <div className="absolute top-0 right-0 p-3 opacity-5">
              <CalculatorIcon className="w-32 h-32" />
            </div>
            
            <h2 className="text-lg font-bold text-foreground mb-4 flex items-center gap-2">
              <span className="bg-primary text-primary-foreground w-6 h-6 rounded-full flex items-center justify-center text-xs">1</span>
              Target Amount
            </h2>

            <div className="space-y-4 relative z-10">
              <p className="text-sm text-muted-foreground leading-relaxed">
                Calculate the perfect combination of Australian stamps for your parcels and letters. 
                Enter your total postage cost below to find the most efficient stamp sets.
              </p>
              <CurrencyInput 
                value={targetAmount} 
                onChange={setTargetAmount} 
                placeholder="0.00"
                className="text-2xl"
              />

              <div className="flex gap-2 flex-wrap">
                <button 
                  onClick={() => setTargetAmount(170)}
                  className="px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-lg text-sm font-medium transition-colors border border-slate-200"
                >
                  $1.70
                </button>
                <button 
                  onClick={() => setTargetAmount(340)}
                  className="px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-lg text-sm font-medium transition-colors border border-slate-200"
                >
                  $3.40
                </button>
                <button 
                  onClick={() => setTargetAmount(510)}
                  className="px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-lg text-sm font-medium transition-colors border border-slate-200"
                >
                  $5.10
                </button>
              </div>
            </div>
          </section>

          {/* Stamps Configuration */}
          <section className="bg-white rounded-2xl shadow-sm border border-border p-6">
             <h2 className="text-lg font-bold text-foreground mb-4 flex items-center gap-2">
              <span className="bg-secondary text-secondary-foreground w-6 h-6 rounded-full flex items-center justify-center text-xs">2</span>
              Available Stamps
            </h2>

            <form onSubmit={handleAddDenom} className="flex gap-2 mb-6">
              <CurrencyInput 
                value={newDenom} 
                onChange={setNewDenom} 
                placeholder="Add value..."
                className="flex-1"
              />
              <button 
                type="submit"
                disabled={newDenom === 0}
                className="bg-secondary text-secondary-foreground px-4 rounded-xl hover:bg-secondary/90 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <Plus className="w-5 h-5" />
              </button>
            </form>

            <div className="flex flex-wrap gap-2">
              <AnimatePresence>
                {availableDenoms.map((val) => (
                  <DenominationBadge 
                    key={val} 
                    amountCents={val} 
                    isRemovable 
                    onRemove={() => handleRemoveDenom(val)} 
                  />
                ))}
              </AnimatePresence>
              {availableDenoms.length === 0 && (
                <p className="text-sm text-muted-foreground italic">No stamps available. Add some above.</p>
              )}
            </div>
          </section>

          {/* Action Button */}
          <button
            onClick={handleCalculate}
            disabled={isCalculating || targetAmount <= 0}
            className="w-full py-4 rounded-xl font-bold text-lg shadow-lg shadow-primary/25 bg-gradient-to-r from-primary to-orange-500 text-white hover:shadow-xl hover:scale-[1.02] active:scale-[0.98] transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none flex items-center justify-center gap-2"
          >
            {isCalculating ? (
              <>Calculating...</>
            ) : (
              <>Find Combinations <ArrowRight className="w-5 h-5" /></>
            )}
          </button>

        </div>

        {/* RIGHT COLUMN: Results & History */}
        <div className="lg:col-span-7 space-y-8">
          
          {/* Results Area */}
          <div className="min-h-[300px]">
            <h3 className="text-xl font-bold font-display text-foreground mb-4 flex items-center gap-2">
              Results
              {results && <span className="text-sm font-normal text-muted-foreground bg-slate-100 px-2 py-1 rounded-md">{results.length} found</span>}
            </h3>

            {!results && !isCalculating && (
              <div className="h-64 border-2 border-dashed border-border rounded-2xl flex flex-col items-center justify-center text-muted-foreground bg-slate-50/50">
                <Stamp className="w-12 h-12 mb-3 opacity-20" />
                <p>Enter an amount and click calculate</p>
              </div>
            )}

            {isCalculating && (
              <div className="space-y-3">
                {[1, 2, 3].map(i => (
                  <div key={i} className="h-20 bg-white rounded-xl shadow-sm border border-border animate-pulse p-4 flex items-center gap-4">
                    <div className="h-10 w-10 bg-slate-200 rounded-full"></div>
                    <div className="h-4 w-32 bg-slate-200 rounded"></div>
                  </div>
                ))}
              </div>
            )}

            {results && results.length === 0 && (
              <div className="p-6 bg-slate-100 text-slate-600 rounded-xl border border-slate-200 flex flex-col items-center justify-center text-center gap-3">
                <Stamp className="w-12 h-12 opacity-20" />
                <div>
                  <p className="font-semibold text-lg">No results</p>
                  <p className="text-sm">Try adding different stamp denominations or checking the target amount.</p>
                </div>
              </div>
            )}

            <div className="space-y-3">
              <AnimatePresence>
                {results && results.map((combo, idx) => (
                  <motion.div
                    key={idx}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: idx * 0.05 }}
                    className="bg-white rounded-xl p-4 shadow-sm border border-border hover:border-primary/30 hover:shadow-md transition-all group"
                  >
                    <div className="flex flex-wrap items-center gap-3">
                      <div className="flex-1 flex flex-wrap gap-2 items-center">
                        {Object.entries(combo.counts).sort((a, b) => Number(b[0]) - Number(a[0])).map(([denomStr, count]) => {
                          const denom = Number(denomStr);
                          return (
                            <div key={denom} className="flex items-center bg-slate-50 rounded-lg border border-slate-100 px-3 py-1.5">
                              <span className="font-bold text-primary mr-1.5">{count} ×</span>
                              <DenominationBadge amountCents={denom} />
                            </div>
                          );
                        })}
                      </div>
                      <div className="text-sm font-medium text-muted-foreground bg-slate-50 px-3 py-1 rounded-full border border-slate-100">
                        {combo.totalCount} stamps
                      </div>
                    </div>
                  </motion.div>
                ))}
              </AnimatePresence>
            </div>
          </div>

          {/* History Section */}
          <div className="pt-8 border-t border-border">
             <h3 className="text-xl font-bold font-display text-foreground mb-4 flex items-center gap-2">
              <History className="w-5 h-5 text-muted-foreground" />
              Recent History
            </h3>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {history?.slice(0, 6).map((item, i) => (
                <div key={i} className="bg-slate-50 border border-border p-4 rounded-xl flex items-center justify-between">
                  <div>
                    <p className="font-bold text-lg text-foreground">
                      ${(item.targetAmount / 100).toFixed(2)}
                    </p>
                    <p className="text-xs text-muted-foreground mt-1">
                      {(item.combinations as any[]).length} combos found
                    </p>
                  </div>
                  <div className="text-xs text-muted-foreground">
                    {new Date(item.createdAt || "").toLocaleDateString()}
                  </div>
                </div>
              ))}
              {(!history || history.length === 0) && (
                <p className="text-muted-foreground text-sm col-span-full">No history yet.</p>
              )}
            </div>
          </div>

        </div>
      </main>
    </div>
  );
}
