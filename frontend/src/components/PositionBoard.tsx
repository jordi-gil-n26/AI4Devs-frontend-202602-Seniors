import React, { useRef } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Container, Row, Col, Alert, Button } from 'react-bootstrap';
import { ArrowLeft } from 'react-bootstrap-icons';
import { Candidate, InterviewStep } from '../types/position';
import usePositionBoard from '../hooks/usePositionBoard';
import KanbanColumn from './KanbanColumn';

const PositionBoard: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const positionId = Number(id);

  const { positionName, steps, candidates, loading, error, moveCandidate } =
    usePositionBoard(positionId);

  // Track which candidate is being dragged across columns
  const draggingCandidate = useRef<Candidate | null>(null);

  const handleDragStart = (candidate: Candidate) => {
    draggingCandidate.current = candidate;
  };

  const handleDrop = (targetStep: InterviewStep) => {
    if (draggingCandidate.current) {
      moveCandidate(draggingCandidate.current, targetStep);
      draggingCandidate.current = null;
    }
  };

  const candidatesForStep = (stepName: string): Candidate[] =>
    candidates.filter((c) => c.currentInterviewStep === stepName);

  return (
    <main>
      <Container fluid className="py-4 px-3 px-md-4">
        {/* Header */}
        <div className="d-flex align-items-center mb-4 gap-2">
          <Button
            variant="link"
            onClick={() => navigate('/positions')}
            aria-label="Volver a la lista de posiciones"
            className="p-0 text-secondary"
          >
            <ArrowLeft size={24} aria-hidden="true" />
          </Button>
          <h1 className="fs-4 mb-0 fw-bold">
            {loading ? (
              <span className="placeholder-glow">
                <span className="placeholder col-6" />
              </span>
            ) : (
              positionName || 'Posición'
            )}
          </h1>
        </div>

        {/* Error banner */}
        {error && (
          <Alert variant="danger" dismissible onClose={() => {}}>
            {error}
          </Alert>
        )}

        {/* Loading state — skeleton columns */}
        {loading && (
          <Row className="g-3">
            {[1, 2, 3].map((i) => (
              <Col key={i} xs={12} md={4}>
                <div className="card h-100 shadow-sm">
                  <div className="card-header placeholder-glow">
                    <span className="placeholder col-6" />
                  </div>
                  <div className="card-body">
                    {[1, 2].map((j) => (
                      <div key={j} className="card mb-2 p-2 placeholder-glow">
                        <span className="placeholder col-8 mb-1 d-block" />
                        <span className="placeholder col-4" />
                      </div>
                    ))}
                  </div>
                </div>
              </Col>
            ))}
            <div className="visually-hidden" aria-live="polite" aria-busy="true">
              Cargando tablero de candidatos…
            </div>
          </Row>
        )}

        {/* Kanban board */}
        {!loading && steps.length > 0 && (
          <Row className="g-3" role="region" aria-label="Tablero Kanban de candidatos">
            {steps.map((step) => (
              <Col key={step.id} xs={12} md={Math.max(3, Math.floor(12 / steps.length)) as 3 | 4 | 6 | 12}>
                <KanbanColumn
                  step={step}
                  candidates={candidatesForStep(step.name)}
                  onDragStart={handleDragStart}
                  onDrop={handleDrop}
                />
              </Col>
            ))}
          </Row>
        )}

        {/* Empty state */}
        {!loading && steps.length === 0 && !error && (
          <Alert variant="info">No hay etapas definidas para esta posición.</Alert>
        )}
      </Container>

      <style>{`
        .candidate-card:focus {
          outline: 2px solid #0d6efd;
          outline-offset: 2px;
        }
        .candidate-card:hover {
          box-shadow: 0 2px 8px rgba(0,0,0,0.15);
        }
        @media (prefers-reduced-motion: reduce) {
          .kanban-column {
            transition: none;
          }
        }
      `}</style>
    </main>
  );
};

export default PositionBoard;
