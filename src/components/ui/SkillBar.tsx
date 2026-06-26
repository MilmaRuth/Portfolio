/**
 * Barra de competência para a página Skills.
 * Trilho "cream", preenchimento "caramel". Acessível via aria-valuenow.
 */
export default function SkillBar({ name, level }: { name: string; level: number }) {
  return (
    <div>
      <div className="mb-2 flex items-baseline justify-between">
        <span className="font-body text-sm font-medium text-ink">{name}</span>
        <span className="font-body text-xs font-semibold text-mocha">{level}%</span>
      </div>
      <div
        className="h-1.5 w-full overflow-hidden rounded-full bg-cream"
        role="progressbar"
        aria-valuenow={level}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-label={name}
      >
        <div
          className="h-full rounded-full bg-gradient-to-r from-bronze to-caramel"
          style={{ width: `${level}%` }}
        />
      </div>
    </div>
  );
}
