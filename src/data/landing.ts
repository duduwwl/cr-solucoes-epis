export const defaultLandingSettings = {
  heroKicker: 'CR Soluções em EPIs · Lavras, MG',
  heroTitle: 'Proteção para trabalho sério.',
  heroDescription: 'EPIs para obra, indústria e equipes. Conte sua atividade; a CR indica o equipamento, confirma o CA e prepara o orçamento.',
  primaryColor: '#f6a000',
};

export type LandingSettings = typeof defaultLandingSettings;

export const landingSettingKeys = Object.keys(defaultLandingSettings) as (keyof LandingSettings)[];
