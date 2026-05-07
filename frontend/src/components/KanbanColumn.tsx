import React, { useState } from 'react';
import { Card, Badge } from 'react-bootstrap';
import { Candidate, InterviewStep } from '../types/position';
import CandidateCard from './CandidateCard';

type Props = {
  step: InterviewStep;
  candidates: Candidate[];
  onDragStart: (candidate: Candidate) => void;
  onDrop: (targetStep: InterviewStep) => void;
};

const KanbanColumn: React.FC<Props> = ({ step, candidates, onDragStart, onDrop }) => {
  const [isDragOver, setIsDragOver] = useState(false);

  const handleDragOver = (e: React.DragEvent<HTMLElement>) => {
    e.preventDefault();
    e.dataTransfer.dropEffect = 'move';
    setIsDragOver(true);
  };

  const handleDragLeave = () => {
    setIsDragOver(false);
  };

  const handleDrop = (e: React.DragEvent<HTMLElement>) => {
    e.preventDefault();
    setIsDragOver(false);
    onDrop(step);
  };

  return (
    <section
      aria-label={step.name}
      onDragOver={handleDragOver}
      onDragLeave={handleDragLeave}
      onDrop={handleDrop}
      style={{
        minHeight: '200px',
        transition: 'background-color 0.15s ease',
      }}
      className={`kanban-column p-2 rounded ${isDragOver ? 'bg-light border border-primary' : ''}`}
    >
      <Card className="h-100 shadow-sm">
        <Card.Header className="d-flex justify-content-between align-items-center">
          <h2 className="fs-6 mb-0 fw-semibold">{step.name}</h2>
          <Badge bg="secondary" pill>
            {candidates.length}
          </Badge>
        </Card.Header>
        <Card.Body
          className="p-2"
          role="list"
          aria-label={`Candidatos en ${step.name}`}
        >
          {candidates.length === 0 ? (
            <p className="text-muted text-center small mt-3" aria-live="polite">
              Sin candidatos
            </p>
          ) : (
            candidates.map((candidate) => (
              <CandidateCard
                key={candidate.applicationId}
                candidate={candidate}
                onDragStart={onDragStart}
              />
            ))
          )}
        </Card.Body>
      </Card>
    </section>
  );
};

export default KanbanColumn;
