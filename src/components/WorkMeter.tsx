interface Props {
  score: number | null
  large?: boolean
}

export default function WorkMeter({ score, large = false }: Props) {
  const filled = score === null ? 0 : Math.max(1, Math.round(score / 20))
  const segment = large ? 'h-6 w-3.5' : 'h-3.5 w-2'
  const label = score === null ? 'Work score not rated yet' : `Work score ${score} out of 100`

  return (
    <div className="flex items-center gap-2" role="img" aria-label={label}>
      <div className="flex items-center">
        <div className="flex gap-[3px] rounded-md border-2 border-ink p-[3px] dark:border-paper">
          {Array.from({ length: 5 }, (_, i) => (
            <span
              key={i}
              className={`${segment} rounded-[2px] ${i < filled ? 'bg-volt' : 'bg-ink/10 dark:bg-paper/15'}`}
            />
          ))}
        </div>
        <span className={`rounded-r bg-ink dark:bg-paper ${large ? 'h-3 w-1' : 'h-2 w-[3px]'}`} />
      </div>
      {score === null ? (
        <span className={`text-ink-soft dark:text-paper/70 ${large ? 'text-base' : 'text-sm'}`}>Not rated yet</span>
      ) : (
        <span className={`font-display font-bold tabular-nums ${large ? 'text-2xl' : 'text-sm'}`}>{score}</span>
      )}
    </div>
  )
}
