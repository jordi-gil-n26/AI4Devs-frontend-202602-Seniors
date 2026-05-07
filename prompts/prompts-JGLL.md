** Prompt 1
/frontend-practices

** Prompt 2
Add the results of the previous command in a file called current-state.md
** Prompt 3
/frontend-feature

** Prompt 4
/frontend-feature Task Mission: Create the "Position" Interface

Your mission for this exercise is to create the "Position" interface—a page where users can visualize and manage different candidates for a specific job opening.

Core Functionality
The interface will be a Kanban board. Candidates are displayed as cards within different columns representing the stages of the hiring process. Users must be able to update a candidate's stage simply by dragging and dropping their card into a different column.

Design Requirements
Based on the design team’s specifications:

Context: The job position title must be displayed at the top.

Navigation: Include a "back" arrow to the left of the title to allow users to return to the general positions list.

Dynamic Columns: The interface should render as many columns as there are phases in the recruitment process.

Candidate Cards: Each card must display the candidate's full name and their average score.

Responsiveness: The layout should be mobile-friendly (e.g., stages stacking vertically and occupying full width).

Technical Context
Scope: Assume the global page structure (header, footer, and side menus) already exists. You are responsible for creating the internal content of the page.

Navigation Path: Assume the "Positions" list page is located at /positions.

API Endpoints
The backend team has provided the following endpoints to implement the functionality:

1. GET /positions/:id/interviewFlow
Retrieves the hiring process details for a specific position.

Response Structure:

JSON
{
  "positionName": "Senior backend engineer",
  "interviewFlow": {
    "id": 1,
    "description": "Standard development interview process",
    "interviewSteps": [
      { "id": 1, "interviewFlowId": 1, "interviewTypeId": 1, "name": "Initial Screening", "orderIndex": 1 },
      { "id": 2, "interviewFlowId": 1, "interviewTypeId": 2, "name": "Technical Interview", "orderIndex": 2 },
      { "id": 3, "interviewFlowId": 1, "interviewTypeId": 3, "name": "Manager Interview", "orderIndex": 3 }
    ]
  }
}
2. GET /positions/:id/candidates
Retrieves all candidates currently in the process for a specific position ID.

Response Structure:

JSON
[
  { "fullName": "Jane Smith", "currentInterviewStep": "Technical Interview", "averageScore": 4 },
  { "fullName": "Carlos García", "currentInterviewStep": "Initial Screening", "averageScore": 0 },
  { "fullName": "John Doe", "currentInterviewStep": "Manager Interview", "averageScore": 5 }
]
3. PUT /candidates/:id/stage
Updates the stage of a moved candidate. It modifies the current interview phase using the currentInterviewStep parameter (providing the ID of the new stage/column).

Request Body:

JSON
{
  "applicationId": "1",
  "currentInterviewStep": "3"
}
Success Response:

JSON
{
  "message": "Candidate stage updated successfully",
  "data": { "id": 1, "currentInterviewStep": 3 ... }
}

** Prompt 5
When the customer clicks "Ver proceso" we should navigate to the new screen with the information of the position. THis is not happening right now

** Prompt 6
when I go to http://localhost:3000/position/1 I get an error page with the message "No se pudieron cargar los datos de la posición."


