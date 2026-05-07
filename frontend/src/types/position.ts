export type InterviewStep = {
  id: number;
  interviewFlowId: number;
  interviewTypeId: number;
  name: string;
  orderIndex: number;
};

export type InterviewFlow = {
  id: number;
  description: string | null;
  interviewSteps: InterviewStep[];
};

export type PositionInterviewFlow = {
  positionName: string;
  interviewFlow: InterviewFlow;
};

export type Candidate = {
  id: number;
  applicationId: number;
  fullName: string;
  currentInterviewStep: string;
  averageScore: number;
};

export type UpdateStagePayload = {
  applicationId: string;
  currentInterviewStep: string;
};
