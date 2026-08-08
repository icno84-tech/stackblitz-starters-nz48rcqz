export type HealthStatus = 'Normal' | 'Waspada' | 'Kritis';

export interface VitalSigns {
  tensiSistolik: number;
  tensiDiastolik: number;
  gulaDarah: number;
  asamUrat: number;
  kolesterol: number;
}

export function getOverallStatus(vitals: VitalSigns): HealthStatus {
  if (vitals.tensiSistolik >= 140 || vitals.tensiDiastolik >= 90 || vitals.gulaDarah >= 200) {
    return 'Kritis';
  }
  if (vitals.tensiSistolik >= 130 || vitals.gulaDarah >= 140) {
    return 'Waspada';
  }
  return 'Normal';
}