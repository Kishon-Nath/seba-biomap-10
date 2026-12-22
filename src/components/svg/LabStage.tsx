import type { InteractiveLabProps, LabId } from '../../types/biology';
import { BrainLab } from './BrainLab';
import { DigestionLab } from './DigestionLab';
import { HeartLab } from './HeartLab';
import { HormoneLab } from './HormoneLab';
import { KidneyLab } from './KidneyLab';
import { ReproLab } from './ReproLab';
import { RespirationLab } from './RespirationLab';
import { SexDetLab } from './SexDetLab';

interface LabStageProps extends InteractiveLabProps {
  labId: LabId;
}

export function LabStage({ labId, ...props }: LabStageProps) {
  switch (labId) {
    case 'brain':
      return <BrainLab {...props} />;
    case 'hormone':
      return <HormoneLab {...props} />;
    case 'digestion':
      return <DigestionLab {...props} />;
    case 'respiration':
      return <RespirationLab {...props} />;
    case 'heart':
      return <HeartLab {...props} />;
    case 'kidney':
      return <KidneyLab {...props} />;
    case 'repro':
      return <ReproLab {...props} />;
    case 'sexdet':
      return <SexDetLab {...props} />;
  }
}
