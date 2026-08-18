export interface MaterialesRangeFilterProps {
  min: number;
  max: number;
  valueMin: number | null;
  valueMax: number | null;
  onChange: (min: number | null, max: number | null) => void;
}

export function MaterialesRangeFilter({ min, max, valueMin, valueMax, onChange }: MaterialesRangeFilterProps) {
  const currentMin = valueMin ?? min;
  const currentMax = valueMax ?? max;

  const handleMinChange = (raw: string) => {
    const parsed = raw === '' ? min : Math.max(min, Math.min(Number(raw), currentMax));
    onChange(parsed, valueMax);
  };

  const handleMaxChange = (raw: string) => {
    const parsed = raw === '' ? max : Math.min(max, Math.max(Number(raw), currentMin));
    onChange(valueMin, parsed);
  };

  const handleSliderMin = (raw: string) => {
    const parsed = Math.min(Number(raw), currentMax);
    onChange(parsed, valueMax);
  };

  const handleSliderMax = (raw: string) => {
    const parsed = Math.max(Number(raw), currentMin);
    onChange(valueMin, parsed);
  };

  if (min === max) {
    return (
      <div>
        <label className="block text-[12px] font-semibold text-text-muted uppercase tracking-[0.025em] mb-1.5">
          # Materiales marcados
        </label>
        <p className="text-[13px] text-text-secondary">Todos los tickets tienen {min} material(es) marcado(s)</p>
      </div>
    );
  }

  return (
    <div>
      <label className="block text-[12px] font-semibold text-text-muted uppercase tracking-[0.025em] mb-1.5">
        # Materiales marcados
      </label>
      <div className="flex items-center gap-3">
        <input
          type="number"
          min={min}
          max={currentMax}
          value={currentMin}
          onChange={e => handleMinChange(e.target.value)}
          className="w-16 shrink-0 px-2 py-1.5 border border-border rounded-md text-[13px] text-text-primary focus:outline-none focus:border-brand"
        />
        <div className="relative h-6 flex items-center flex-1">
          <div className="absolute w-full h-1 bg-border rounded-full" />
          <div
            className="absolute h-1 bg-brand rounded-full"
            style={{
              left: `${((currentMin - min) / (max - min)) * 100}%`,
              right: `${100 - ((currentMax - min) / (max - min)) * 100}%`
            }}
          />
          <input
            type="range"
            min={min}
            max={max}
            value={currentMin}
            onChange={e => handleSliderMin(e.target.value)}
            className="absolute w-full appearance-none bg-transparent pointer-events-none [&::-webkit-slider-thumb]:pointer-events-auto [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:w-4 [&::-webkit-slider-thumb]:h-4 [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:bg-brand [&::-webkit-slider-thumb]:cursor-pointer"
          />
          <input
            type="range"
            min={min}
            max={max}
            value={currentMax}
            onChange={e => handleSliderMax(e.target.value)}
            className="absolute w-full appearance-none bg-transparent pointer-events-none [&::-webkit-slider-thumb]:pointer-events-auto [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:w-4 [&::-webkit-slider-thumb]:h-4 [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:bg-brand [&::-webkit-slider-thumb]:cursor-pointer"
          />
        </div>
        <input
          type="number"
          min={currentMin}
          max={max}
          value={currentMax}
          onChange={e => handleMaxChange(e.target.value)}
          className="w-16 shrink-0 px-2 py-1.5 border border-border rounded-md text-[13px] text-text-primary focus:outline-none focus:border-brand"
        />
      </div>
    </div>
  );
}
