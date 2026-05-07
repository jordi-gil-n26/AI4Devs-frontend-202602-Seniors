import { Candidate, PositionInterviewFlow, UpdateStagePayload } from '../types/position';

const API_BASE = process.env.REACT_APP_API_URL ?? 'http://localhost:3010';

export const getInterviewFlow = async (positionId: number): Promise<PositionInterviewFlow> => {
  const res = await fetch(`${API_BASE}/position/${positionId}/interviewflow`);
  if (!res.ok) throw new Error(`Error al obtener el flujo de entrevistas: ${res.status}`);
  const data = await res.json();
  // Backend wraps response: { interviewFlow: { positionName, interviewFlow } }
  return data.interviewFlow as PositionInterviewFlow;
};

export const getCandidatesByPosition = async (positionId: number): Promise<Candidate[]> => {
  const res = await fetch(`${API_BASE}/position/${positionId}/candidates`);
  if (!res.ok) throw new Error(`Error al obtener candidatos: ${res.status}`);
  return res.json() as Promise<Candidate[]>;
};

export const updateCandidateStage = async (
  candidateId: number,
  payload: UpdateStagePayload
): Promise<void> => {
  const res = await fetch(`${API_BASE}/candidates/${candidateId}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  });
  if (!res.ok) throw new Error(`Error al actualizar etapa: ${res.status}`);
};
