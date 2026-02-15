import { Link } from "react-router-dom";
import { useCompare } from "@/context/CompareContext";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  ArrowLeft,
  X,
  CheckCircle,
  AlertTriangle,
  Zap,
  Gauge,
  Battery,
  Cog,
  Calendar,
  Users,
  DollarSign,
  Heart,
  Shield,
  Brain,
} from "lucide-react";
import { motion } from "framer-motion";

const StatRow = ({
  label,
  icon: Icon,
  values,
  highlight = false,
  format,
}: {
  label: string;
  icon: React.ElementType;
  values: (string | number)[];
  highlight?: boolean;
  format?: (v: string | number) => string;
}) => {
  const formatted = values.map((v) => (format ? format(v) : String(v)));

  // Highlight best value for numeric rows
  let bestIdx = -1;
  const nums = values.map((v) => (typeof v === "number" ? v : parseFloat(String(v).replace(/[^0-9.]/g, ""))));
  if (nums.every((n) => !isNaN(n))) {
    const max = Math.max(...nums);
    bestIdx = nums.indexOf(max);
  }

  return (
    <div className={`grid gap-px ${values.length === 2 ? "grid-cols-[200px_1fr_1fr]" : "grid-cols-[200px_1fr_1fr_1fr]"} ${highlight ? "bg-primary/5" : ""}`}>
      {/* Label */}
      <div className="flex items-center gap-2 px-4 py-3 bg-muted/20">
        <Icon className="w-4 h-4 text-muted-foreground shrink-0" />
        <span className="text-sm text-muted-foreground font-medium">{label}</span>
      </div>
      {/* Values */}
      {formatted.map((val, i) => (
        <div
          key={i}
          className={`flex items-center justify-center px-4 py-3 text-sm font-semibold transition-colors
            ${i === bestIdx && highlight ? "text-primary" : "text-foreground"}
            ${i === bestIdx && highlight ? "bg-primary/5" : "bg-background/50"}`}
        >
          {i === bestIdx && highlight && <span className="w-1.5 h-1.5 rounded-full bg-primary mr-2 shrink-0" />}
          {val}
        </div>
      ))}
    </div>
  );
};

const Compare = () => {
  const { compareList, removeFromCompare, clearCompare } = useCompare();

  if (compareList.length < 2) {
    return (
      <main className="min-h-screen bg-background pt-24 flex items-center justify-center">
        <div className="text-center glass rounded-2xl p-12 max-w-md mx-auto">
          <div className="w-16 h-16 mx-auto mb-4 rounded-2xl bg-primary/10 flex items-center justify-center">
            <Gauge className="w-8 h-8 text-primary" />
          </div>
          <h2 className="font-display text-2xl font-bold mb-2">Nothing to Compare</h2>
          <p className="text-muted-foreground mb-6">
            Select at least 2 vehicles from the marketplace to compare them side by side.
          </p>
          <Link to="/marketplace">
            <Button variant="hero">Browse Marketplace</Button>
          </Link>
        </div>
      </main>
    );
  }

  const cars = compareList;
  const colCount = cars.length;

  const specRows = [
    { label: "Price (USD)", icon: DollarSign, values: cars.map((c) => c.priceUSD), format: (v: string | number) => `$${Number(v).toLocaleString()}`, highlight: false },
    { label: "MOTO Price", icon: Zap, values: cars.map((c) => c.priceMOTO), format: (v: string | number) => `${Number(v).toLocaleString()} MOTO`, highlight: false },
    { label: "Horsepower", icon: Gauge, values: cars.map((c) => c.horsepower), format: (v: string | number) => `${v} HP`, highlight: true },
    { label: "Mileage", icon: Cog, values: cars.map((c) => c.mileage), format: (v: string | number) => `${Number(v).toLocaleString()} mi`, highlight: false },
    { label: "Range (EV)", icon: Battery, values: cars.map((c) => c.range ?? "N/A"), format: (v: string | number) => v === "N/A" ? "N/A" : `${v} mi`, highlight: true },
    { label: "Year", icon: Calendar, values: cars.map((c) => c.year), highlight: true },
    { label: "Drivetrain", icon: Cog, values: cars.map((c) => c.drivetrain), highlight: false },
    { label: "Color", icon: Heart, values: cars.map((c) => c.color), highlight: false },
    { label: "Owners", icon: Users, values: cars.map((c) => c.ownersCount), highlight: false },
    { label: "Health Score", icon: Shield, values: cars.map((c) => c.healthScore), format: (v: string | number) => `${v}%`, highlight: true },
  ];

  return (
    <main className="min-h-screen bg-background pt-24 pb-32">
      <div className="container mx-auto px-6">
        {/* Back */}
        <Link
          to="/marketplace"
          className="inline-flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors mb-8"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Marketplace
        </Link>

        {/* Header */}
        <div className="flex items-end justify-between mb-10">
          <div>
            <h1 className="font-display text-4xl md:text-5xl font-bold mb-2 opacity-0 animate-slide-up" style={{ animationDelay: "0.1s", animationFillMode: "forwards" }}>
              Compare Vehicles
            </h1>
            <p className="text-muted-foreground opacity-0 animate-slide-up" style={{ animationDelay: "0.2s", animationFillMode: "forwards" }}>
              Side-by-side analysis of your selected vehicles
            </p>
          </div>
          <button
            onClick={clearCompare}
            className="text-sm text-muted-foreground hover:text-foreground transition-colors underline underline-offset-2"
          >
            Clear all
          </button>
        </div>

        {/* Car Headers */}
        <div
          className={`grid gap-4 mb-4 opacity-0 animate-slide-up ${colCount === 2 ? "grid-cols-2" : "grid-cols-3"}`}
          style={{ marginLeft: "200px", animationDelay: "0.2s", animationFillMode: "forwards" }}
        >
          {cars.map((car, i) => (
            <motion.div
              key={car.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 * i + 0.2 }}
              className="glass rounded-2xl overflow-hidden relative"
            >
              {/* Remove button */}
              <button
                onClick={() => removeFromCompare(car.id)}
                className="absolute top-3 right-3 z-10 w-7 h-7 rounded-full bg-background/60 backdrop-blur hover:bg-destructive/20 text-muted-foreground hover:text-destructive transition-colors flex items-center justify-center"
              >
                <X className="w-3.5 h-3.5" />
              </button>

              {/* Image */}
              <div className="relative aspect-[16/9] overflow-hidden">
                <img
                  src={car.image}
                  alt={car.name}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background/80 to-transparent" />
                <div className="absolute bottom-3 left-3 flex gap-2">
                  <Badge className="bg-secondary/80 text-secondary-foreground border-0 text-xs">
                    {car.type}
                  </Badge>
                  {!car.isFraudulent && (
                    <Badge className="bg-neon-green/20 text-neon-green border-neon-green/30 gap-1 text-xs">
                      <CheckCircle className="w-2.5 h-2.5" />
                      Verified
                    </Badge>
                  )}
                </div>
              </div>

              {/* Info */}
              <div className="p-4">
                <p className="text-xs text-muted-foreground uppercase tracking-wider mb-1">
                  {car.brand} · {car.year}
                </p>
                <h3 className="font-display text-lg font-bold mb-3">{car.name}</h3>

                {/* Health Score Visual */}
                <div className="mb-3">
                  <div className="flex justify-between text-xs mb-1">
                    <span className="text-muted-foreground">Health Score</span>
                    <span
                      className="font-semibold"
                      style={{
                        color:
                          car.healthScore >= 90
                            ? "hsl(var(--neon-green))"
                            : car.healthScore >= 70
                            ? "hsl(var(--neon-blue))"
                            : "hsl(var(--neon-red))",
                      }}
                    >
                      {car.healthScore}%
                    </span>
                  </div>
                  <div className="h-1.5 bg-muted rounded-full overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: `${car.healthScore}%` }}
                      transition={{ duration: 1, delay: 0.3 + 0.1 * i }}
                      className="h-full rounded-full"
                      style={{
                        background:
                          car.healthScore >= 90
                            ? "hsl(var(--neon-green))"
                            : car.healthScore >= 70
                            ? "hsl(var(--neon-blue))"
                            : "hsl(var(--neon-red))",
                      }}
                    />
                  </div>
                </div>

                <div className="flex items-end justify-between">
                  <div>
                    <p className="font-display text-xl font-bold">
                      ${car.priceUSD.toLocaleString()}
                    </p>
                    <p className="text-xs text-primary">{car.priceMOTO.toLocaleString()} MOTO</p>
                  </div>
                  <Link to={`/car/${car.id}`}>
                    <Button variant="glass" size="sm">View</Button>
                  </Link>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Comparison Table */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="glass rounded-2xl overflow-hidden mb-8"
        >
          {/* Section Header */}
          <div className="flex items-center gap-2 px-4 py-3 bg-muted/30 border-b border-border/50">
            <Gauge className="w-4 h-4 text-primary" />
            <h3 className="font-display font-semibold text-sm uppercase tracking-wider text-primary">
              Specifications
            </h3>
          </div>

          {/* Table Rows */}
          <div className="divide-y divide-border/30">
            {specRows.map((row) => (
              <StatRow
                key={row.label}
                label={row.label}
                icon={row.icon}
                values={row.values as (string | number)[]}
                highlight={row.highlight}
                format={row.format as ((v: string | number) => string) | undefined}
              />
            ))}
          </div>
        </motion.div>

        {/* AI Predictions Comparison */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="glass rounded-2xl overflow-hidden mb-8"
        >
          <div className="flex items-center gap-2 px-4 py-3 bg-muted/30 border-b border-border/50">
            <Brain className="w-4 h-4 text-secondary" />
            <h3 className="font-display font-semibold text-sm uppercase tracking-wider text-secondary">
              AI Predictions
            </h3>
          </div>
          <div className={`grid ${colCount === 2 ? "grid-cols-2" : "grid-cols-3"} divide-x divide-border/30`}>
            {cars.map((car) => (
              <div key={car.id} className="p-4 space-y-3">
                <p className="text-xs text-muted-foreground font-medium uppercase tracking-wider">
                  {car.name}
                </p>
                {car.aiPredictions.map((pred, i) => (
                  <div key={i} className="glass rounded-xl p-3">
                    <div className="flex justify-between items-center mb-1">
                      <span className="text-xs font-medium">{pred.type}</span>
                      <span className="text-xs text-primary font-bold">{pred.probability}%</span>
                    </div>
                    <div className="h-1 bg-muted rounded-full overflow-hidden">
                      <motion.div
                        initial={{ width: 0 }}
                        animate={{ width: `${pred.probability}%` }}
                        transition={{ duration: 0.8, delay: 0.6 }}
                        className="h-full bg-gradient-to-r from-primary to-secondary rounded-full"
                      />
                    </div>
                    <p className="text-xs text-muted-foreground mt-1">{pred.timeframe}</p>
                  </div>
                ))}
              </div>
            ))}
          </div>
        </motion.div>

        {/* Fraud Status */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          className="glass rounded-2xl overflow-hidden"
        >
          <div className="flex items-center gap-2 px-4 py-3 bg-muted/30 border-b border-border/50">
            <Shield className="w-4 h-4 text-neon-green" />
            <h3 className="font-display font-semibold text-sm uppercase tracking-wider" style={{ color: "hsl(var(--neon-green))" }}>
              DriveChain Verification
            </h3>
          </div>
          <div className={`grid ${colCount === 2 ? "grid-cols-2" : "grid-cols-3"} divide-x divide-border/30`}>
            {cars.map((car) => (
              <div key={car.id} className="p-4 flex items-center gap-3">
                {car.isFraudulent ? (
                  <>
                    <AlertTriangle className="w-5 h-5 text-destructive shrink-0" />
                    <div>
                      <p className="text-sm font-semibold text-destructive">Fraud Alert</p>
                      <p className="text-xs text-muted-foreground">Suspicious data detected</p>
                    </div>
                  </>
                ) : (
                  <>
                    <CheckCircle className="w-5 h-5 shrink-0" style={{ color: "hsl(var(--neon-green))" }} />
                    <div>
                      <p className="text-sm font-semibold" style={{ color: "hsl(var(--neon-green))" }}>
                        Verified Authentic
                      </p>
                      <p className="text-xs text-muted-foreground">
                        {car.ownersCount} previous owner{car.ownersCount !== 1 ? "s" : ""} · Last maintained {car.lastMaintenance}
                      </p>
                    </div>
                  </>
                )}
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </main>
  );
};

export default Compare;
