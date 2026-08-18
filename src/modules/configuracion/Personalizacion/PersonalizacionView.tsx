import { PersonalizacionPresetPanel } from './PersonalizacionPresetPanel';

export function PersonalizacionView() {
  return (
    <div className="p-6 space-y-6">
      <h1 className="text-lg font-semibold text-text-primary">Personalización</h1>
      <PersonalizacionPresetPanel />
    </div>
  );
}
