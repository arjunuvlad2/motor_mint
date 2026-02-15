import { Link } from "react-router-dom";
import { useCompare } from "@/context/CompareContext";
import { Button } from "@/components/ui/button";
import { X, GitCompare, Plus } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const CompareBar = () => {
  const { compareList, removeFromCompare, clearCompare } = useCompare();

  if (compareList.length === 0) return null;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ y: 120, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        exit={{ y: 120, opacity: 0 }}
        transition={{ type: "spring", stiffness: 400, damping: 30 }}
        className="fixed bottom-0 left-0 right-0 z-50 p-4"
      >
        <div className="container mx-auto max-w-4xl">
          <div className="glass rounded-2xl border border-primary/30 shadow-[0_0_40px_rgba(0,212,255,0.15)] p-4 flex items-center gap-4">
            {/* Icon */}
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary to-secondary flex items-center justify-center shrink-0">
              <GitCompare className="w-5 h-5 text-primary-foreground" />
            </div>

            {/* Car Thumbnails */}
            <div className="flex-1 flex items-center gap-3 overflow-x-auto">
              {compareList.map((car) => (
                <motion.div
                  key={car.id}
                  initial={{ scale: 0, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  exit={{ scale: 0, opacity: 0 }}
                  className="relative flex items-center gap-2 glass rounded-xl px-3 py-2 shrink-0"
                >
                  <img
                    src={car.image}
                    alt={car.name}
                    className="w-12 h-8 object-cover rounded-lg"
                  />
                  <div className="hidden sm:block">
                    <p className="text-xs font-medium leading-tight">{car.name}</p>
                    <p className="text-xs text-muted-foreground">{car.brand}</p>
                  </div>
                  <button
                    onClick={() => removeFromCompare(car.id)}
                    className="ml-1 w-5 h-5 rounded-full bg-muted hover:bg-destructive/20 text-muted-foreground hover:text-destructive transition-colors flex items-center justify-center"
                  >
                    <X className="w-3 h-3" />
                  </button>
                </motion.div>
              ))}

              {/* Empty Slots */}
              {Array.from({ length: 3 - compareList.length }).map((_, i) => (
                <div
                  key={i}
                  className="flex items-center justify-center gap-2 w-28 h-14 rounded-xl border border-dashed border-border/50 text-muted-foreground shrink-0"
                >
                  <Plus className="w-4 h-4" />
                  <span className="text-xs">Add car</span>
                </div>
              ))}
            </div>

            {/* Actions */}
            <div className="flex items-center gap-2 shrink-0">
              <button
                onClick={clearCompare}
                className="text-xs text-muted-foreground hover:text-foreground transition-colors underline underline-offset-2"
              >
                Clear
              </button>
              <Link to="/compare">
                <Button
                  variant="hero"
                  size="sm"
                  className="gap-2"
                  disabled={compareList.length < 2}
                >
                  <GitCompare className="w-4 h-4" />
                  Compare {compareList.length > 1 ? `(${compareList.length})` : ""}
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </motion.div>
    </AnimatePresence>
  );
};

export default CompareBar;
