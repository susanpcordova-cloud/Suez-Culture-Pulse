
export interface SurveyEntry {
  id: string;
  mood: number;
  feedback: string;
  timestamp: Date;
}

export interface ActionPlan {
  title: string;
  steps: string[];
}

export enum ViewMode {
  SURVEY = 'SURVEY',
  DASHBOARD = 'DASHBOARD'
}
