import { useState, useEffect, useCallback } from 'react';
import { Candidate, InterviewStep, PositionInterviewFlow } from '../types/position';
import {
  getInterviewFlow,
  getCandidatesByPosition,
  updateCandidateStage,
} from '../services/positionService';

type BoardState = {
  positionName: string;
  steps: InterviewStep[];
  candidates: Candidate[];
  loading: boolean;
  error: string | null;
  movingCandidateId: number | null;
  moveCandidate: (candidate: Candidate, targetStep: InterviewStep) => Promise<void>;
};

const usePositionBoard = (positionId: number): BoardState => {
  const [positionName, setPositionName] = useState('');
  const [steps, setSteps] = useState<InterviewStep[]>([]);
  const [candidates, setCandidates] = useState<Candidate[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [movingCandidateId, setMovingCandidateId] = useState<number | null>(null);

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      setError(null);
      try {
        const [flowData, candidatesData]: [PositionInterviewFlow, Candidate[]] =
          await Promise.all([
            getInterviewFlow(positionId),
            getCandidatesByPosition(positionId),
          ]);

        setPositionName(flowData.positionName);
        const sorted = [...flowData.interviewFlow.interviewSteps].sort(
          (a, b) => a.orderIndex - b.orderIndex
        );
        setSteps(sorted);
        setCandidates(candidatesData);
      } catch {
        setError('No se pudieron cargar los datos de la posición.');
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [positionId]);

  const moveCandidate = useCallback(
    async (candidate: Candidate, targetStep: InterviewStep) => {
      if (candidate.currentInterviewStep === targetStep.name) return;

      // Optimistic update
      setCandidates((prev) =>
        prev.map((c) =>
          c.applicationId === candidate.applicationId
            ? { ...c, currentInterviewStep: targetStep.name }
            : c
        )
      );

      setMovingCandidateId(candidate.applicationId);
      try {
        await updateCandidateStage(candidate.id, {
          applicationId: String(candidate.applicationId),
          currentInterviewStep: String(targetStep.id),
        });
      } catch {
        // Rollback on failure
        setCandidates((prev) =>
          prev.map((c) =>
            c.applicationId === candidate.applicationId
              ? { ...c, currentInterviewStep: candidate.currentInterviewStep }
              : c
          )
        );
        setError('No se pudo actualizar la etapa del candidato.');
      } finally {
        setMovingCandidateId(null);
      }
    },
    []
  );

  return { positionName, steps, candidates, loading, error, movingCandidateId, moveCandidate };
};

export default usePositionBoard;
