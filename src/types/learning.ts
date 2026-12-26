export type StepStatus = 'done' | 'active' | 'next';

export type StatusFilter = 'all' | StepStatus;

export type LearningStep = {
  id: string;
  number: number;
  title: string;
  description: string;
  status: StepStatus;
};

export const STATUS_META: Record<
  StepStatus,
  {
    label: string;
    dotColor: string;
    pillBg: string;
    textColor: string;
  }
> = {
  done: {
    label: 'Done',
    dotColor: '#16A34A',
    pillBg: '#DCFCE7',
    textColor: '#15803D',
  },
  active: {
    label: 'Active',
    dotColor: '#2563EB',
    pillBg: '#DBEAFE',
    textColor: '#1D4ED8',
  },
  next: {
    label: 'Next',
    dotColor: '#94A3B8',
    pillBg: '#F1F5F9',
    textColor: '#475569',
  },
};

export function getNextStatus(status: StepStatus): StepStatus {
  switch (status) {
    case 'next':
      return 'active';
    case 'active':
      return 'done';
    case 'done':
      return 'next';
  }
}
