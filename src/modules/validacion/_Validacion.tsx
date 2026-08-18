import { useState } from 'react';
import { CampaignSelector } from './SeleccionCampana/SeleccionCampana';
import { Step2ReportSearch } from './BusquedaReporte/BusquedaReporte';
import { Step3TicketForm } from './FormularioValidacion/FormularioValidacion';
import { CampanaItem, Sucursal, Reporte } from '../../mocks/mockService';

export function ValidacionModule() {
  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [selectedCampaign, setSelectedCampaign] = useState<CampanaItem | null>(null);
  const [selectedBranch, setSelectedBranch] = useState<Sucursal | null>(null);
  const [selectedReporte, setSelectedReporte] = useState<Reporte | null>(null);
  const [lockStartedAt, setLockStartedAt] = useState<number | null>(null);

  const handleCampaignSelect = (campaign: CampanaItem) => {
    setSelectedCampaign(campaign);
    setStep(2);
  };

  const handleReporteSelect = (args: { reporte: Reporte; branch: Sucursal; lockStartedAt: number }) => {
    setSelectedReporte(args.reporte);
    setSelectedBranch(args.branch);
    setLockStartedAt(args.lockStartedAt);
    setStep(3);
  };

  const handleTicketComplete = () => {
    setSelectedReporte(null);
    setSelectedBranch(null);
    setLockStartedAt(null);
    setStep(2);
  };

  const handleBack = () => {
    if (step === 2) setStep(1);
    if (step === 3) setStep(2);
  };

  return (
    <div className="flex-1 p-6 overflow-hidden flex flex-col gap-5 h-full">
      {step === 1 && (
        <div className="flex items-start justify-center h-full pt-12">
          <CampaignSelector onContinue={handleCampaignSelect} />
        </div>
      )}
      {step === 2 && selectedCampaign && (
        <Step2ReportSearch
          campaign={selectedCampaign}
          onReporteSelect={handleReporteSelect}
          onBack={handleBack}
        />
      )}
      {step === 3 && selectedCampaign && selectedBranch && selectedReporte && lockStartedAt && (
        <Step3TicketForm
          campaign={selectedCampaign}
          branch={selectedBranch}
          reporte={selectedReporte}
          modo="crear"
          lockStartedAt={lockStartedAt}
          onComplete={handleTicketComplete}
          onBack={handleBack}
        />
      )}
    </div>
  );
}
