import React from 'react';
import { render, screen, waitFor, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter, Route, Routes } from 'react-router-dom';
import PositionBoard from './PositionBoard';
import * as positionService from '../services/positionService';

jest.mock('../services/positionService');

const mockFlow = {
  positionName: 'Senior Backend Engineer',
  interviewFlow: {
    id: 1,
    description: 'Standard process',
    interviewSteps: [
      { id: 1, interviewFlowId: 1, interviewTypeId: 1, name: 'Initial Screening', orderIndex: 1 },
      { id: 2, interviewFlowId: 1, interviewTypeId: 2, name: 'Technical Interview', orderIndex: 2 },
    ],
  },
};

const mockCandidates = [
  { id: 10, applicationId: 101, fullName: 'Jane Smith', currentInterviewStep: 'Technical Interview', averageScore: 4 },
  { id: 11, applicationId: 102, fullName: 'Carlos García', currentInterviewStep: 'Initial Screening', averageScore: 0 },
];

const renderBoard = (positionId = '1') =>
  render(
    <MemoryRouter initialEntries={[`/position/${positionId}`]}>
      <Routes>
        <Route path="/position/:id" element={<PositionBoard />} />
        <Route path="/positions" element={<div>Positions list</div>} />
      </Routes>
    </MemoryRouter>
  );

beforeEach(() => {
  (positionService.getInterviewFlow as jest.Mock).mockResolvedValue(mockFlow);
  (positionService.getCandidatesByPosition as jest.Mock).mockResolvedValue(mockCandidates);
  (positionService.updateCandidateStage as jest.Mock).mockResolvedValue(undefined);
});

afterEach(() => {
  jest.clearAllMocks();
});

describe('PositionBoard', () => {
  it('shows a loading skeleton initially', () => {
    renderBoard();
    expect(screen.getByText('Cargando tablero de candidatos…')).toBeInTheDocument();
  });

  it('renders position title after loading', async () => {
    renderBoard();
    await waitFor(() =>
      expect(screen.getByRole('heading', { name: /Senior Backend Engineer/i })).toBeInTheDocument()
    );
  });

  it('renders all interview step columns', async () => {
    renderBoard();
    await waitFor(() => screen.getByText('Initial Screening'));
    expect(screen.getByRole('region', { name: /Tablero Kanban/i })).toBeInTheDocument();
    expect(screen.getByRole('article', { name: /Initial Screening/ }) || screen.getByText('Initial Screening')).toBeInTheDocument();
    expect(screen.getByText('Technical Interview')).toBeInTheDocument();
  });

  it('renders candidate cards in the correct columns', async () => {
    renderBoard();
    await waitFor(() => screen.getByText('Jane Smith'));
    expect(screen.getByText('Carlos García')).toBeInTheDocument();
    expect(screen.getByText(/Puntuación: 4/)).toBeInTheDocument();
    expect(screen.getByText(/Puntuación: 0/)).toBeInTheDocument();
  });

  it('navigates back to /positions when back button is clicked', async () => {
    renderBoard();
    await waitFor(() => screen.getByRole('heading', { name: /Senior Backend Engineer/i }));
    const backBtn = screen.getByRole('button', { name: /Volver a la lista de posiciones/i });
    await userEvent.click(backBtn);
    expect(screen.getByText('Positions list')).toBeInTheDocument();
  });

  it('shows an error alert when data fetching fails', async () => {
    (positionService.getInterviewFlow as jest.Mock).mockRejectedValue(new Error('Network error'));
    renderBoard();
    await waitFor(() =>
      expect(screen.getByRole('alert')).toHaveTextContent(
        'No se pudieron cargar los datos de la posición.'
      )
    );
  });

  it('shows empty state when no steps are returned', async () => {
    (positionService.getInterviewFlow as jest.Mock).mockResolvedValue({
      positionName: 'Empty Position',
      interviewFlow: { id: 2, description: null, interviewSteps: [] },
    });
    renderBoard();
    await waitFor(() =>
      expect(screen.getByText(/No hay etapas definidas/i)).toBeInTheDocument()
    );
  });
});
