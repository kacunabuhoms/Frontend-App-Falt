import { CampanaItem } from '../../../mocks/mockService';

export interface CampaignCardProps {
  campaign: CampanaItem;
  onClick: () => void;
}

export function CampaignCard({ campaign, onClick }: CampaignCardProps) {
  return (
    <button
      onClick={onClick}
      className="bg-surface-subtle rounded-lg border border-border p-4 text-left hover:border-brand hover:shadow-sm transition-all"
    >
      <p className="text-sm font-semibold text-text-primary">{campaign.campana}</p>
      {(campaign.fecha_inicio || campaign.fecha_fin) && (
        <p className="text-xs text-text-secondary mt-1">
          {campaign.fecha_inicio || '?'} — {campaign.fecha_fin || '?'}
        </p>
      )}
    </button>
  );
}
