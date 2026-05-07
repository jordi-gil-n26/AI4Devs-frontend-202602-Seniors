import React from 'react';
import { Card, Badge } from 'react-bootstrap';
import { Candidate } from '../types/position';

type Props = {
  candidate: Candidate;
  onDragStart: (candidate: Candidate) => void;
};

const scoreColor = (score: number): string => {
  if (score >= 4) return 'success';
  if (score >= 2) return 'warning';
  return 'secondary';
};

const CandidateCard: React.FC<Props> = ({ candidate, onDragStart }) => {
  const handleDragStart = (e: React.DragEvent<HTMLDivElement>) => {
    // Store candidate data in the drag event for the drop handler
    e.dataTransfer.effectAllowed = 'move';
    e.dataTransfer.setData('applicationId', String(candidate.applicationId));
    onDragStart(candidate);
  };

  return (
    <Card
      draggable
      onDragStart={handleDragStart}
      className="mb-2 candidate-card"
      role="listitem"
      aria-label={`${candidate.fullName}, puntuación ${candidate.averageScore}`}
      style={{ cursor: 'grab' }}
    >
      <Card.Body className="p-2">
        <Card.Title as="h3" className="fs-6 mb-1">
          {candidate.fullName}
        </Card.Title>
        <Badge bg={scoreColor(candidate.averageScore)}>
          Puntuación: {candidate.averageScore}
        </Badge>
      </Card.Body>
    </Card>
  );
};

export default CandidateCard;
