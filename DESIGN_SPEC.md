# Tango Logic Puzzle Game — Design Specification

## 1. Overview
- **Name:** Tango Logic Puzzle
- **Genre:** Logic / deduction puzzle
- **Platform:** Web / desktop browser-based game
- **Goal:** Players solve a sequence of logic-based puzzles by placing and moving tango dancer pieces on a grid, observing rules and constraints to reach a valid final arrangement.

## 2. Core Concept
- The game blends:
  - A tiled grid representing a dance floor.
  - Pieces representing tango dancers or dance moves.
  - Logic constraints based on tango relationships and movement rules.
- Players must deduce the correct arrangement using clues and solve each puzzle without guessing.

## 3. Game Components
### 3.1 Grid
- Rectangular grid, typically 5x5 or adjustable per level.
- Each cell may contain:
  - Empty space
  - A dancer
  - A dance step marker
  - Obstacle/wall (optional)
- Grid coordinates use row/column indexing.

### 3.2 Pieces
- **Dancers**
  - Lead
  - Follow
  - Possibly other styles or roles
- **Attributes**
  - Position
  - Orientation/direction
  - Partner relationship
  - Movement capability
- **Optional pieces**
  - Mirrors
  - Markers
  - Barriers

### 3.3 Clues
- Puzzle clues define constraints such as:
  - “Lead A dances next to Follow B”
  - “A tango move occurs one square diagonally from a wall”
  - “The pair facing north is not on the same row as the pair wearing red”
- Clues are the primary source of information and reasoning.

## 4. Rules
- Standard entries:
  - All dancers must occupy unique grid positions.
  - No two pieces share a cell.
- Movement rules:
  - Dancers may move only in specific directions permitted by tango steps.
  - Certain pieces might only occupy cells with matching orientation or partner conditions.
- Constraint satisfaction:
  - Puzzle is solved when all clues are satisfied simultaneously.
  - Invalid states include conflicting clue assignments or rule violations.
- Optional difficulty layers:
  - Fixed starting positions
  - Mandatory move sequences
  - Time-limited or step-limited solutions

## 5. Gameplay Flow
### 5.1 Puzzle Start
- Display grid, pieces, and clue list.
- Some pieces may be pre-placed.
- Player begins with all remaining positions empty.

### 5.2 Player Actions
- Place a dancer piece onto an empty cell.
- Move a placed dancer to another allowed cell.
- Rotate a dancer to change orientation (if orientation is part of rules).
- Mark cells with notes or candidate symbols.
- Undo/redo moves.
- Validate current layout.

### 5.3 Puzzle Completion
- The game verifies all clues and rules.
- If all constraints pass, the level is solved.
- Feedback is provided:
  - Success animation
  - Summary of moves or time
  - Option to move to next puzzle

## 6. UI / UX
### 6.1 Main Screen
- Grid panel with interactive cells.
- Side panel with:
  - Clue list
  - Piece inventory
  - Controls: Undo, Redo, Validate, Reset
- Visual cues:
  - Highlight valid placement targets
  - Show rule violations in red
  - Display partner links or adjacency hints

### 6.2 Clue Presentation
- Clear natural language clues
- Grouped by type or importance
- Ability to mark clues as “used” or “confirmed”

### 6.3 Feedback
- Real-time validation of moves
- Hover/tooltips explaining piece attributes
- Alerts for invalid moves
- Progress indicators for puzzle completion

## 7. Data Model
### 7.1 Puzzle Definition
- `Puzzle`
  - `id`
  - `title`
  - `description`
  - `gridWidth`
  - `gridHeight`
  - `pieces`: initial piece placements and types
  - `clues`: constraint definitions
  - `difficulty`
  - `solution` (for validation/testing)
- `Piece`
  - `type`
  - `id`
  - `orientation`
  - `startingPosition` (optional)
  - `allowedCells` / movement constraints
- `Clue`
  - `type`
  - `subject`
  - `relation`
  - `object`
  - `parameters`

### 7.2 Game State
- `GameState`
  - `positions`: map of cell -> piece
  - `movesHistory`
  - `notes`
  - `validityFlags`
  - `elapsedTime`
  - `stepsUsed`

## 8. Puzzle Types
- **Placement puzzles**
  - Figure out where each dancer belongs.
- **Sequence puzzles**
  - Determine a valid order of tango steps.
- **Orientation puzzles**
  - Assign facing directions to dancers.
- **Partner puzzles**
  - Match leads and follows under constraints.

## 9. Difficulty Progression
- Start with simple placement and adjacency puzzles.
- Add:
  - multiple overlapping clues
  - orientation requirements
  - restricted move sets
  - conditional logic (if/then)
- Later levels combine:
  - grid barriers
  - timed or minimal-move objectives
  - full deduction without direct initial placements

## 10. Validation & Puzzle Generation
- Puzzle generator or authoring tool can:
  - define a complete valid solution
  - derive clue sets from that solution
  - verify uniqueness of solution
- Validation engine must:
  - evaluate all clues against current state
  - detect contradictions
  - confirm complete solution coverage

## 11. Optional Features
- Hint system
  - Show next deduction step or eliminate invalid options
- Puzzle gallery
  - curated levels, daily challenge
- Save/load progress
- Accessibility support
  - keyboard navigation
  - high-contrast mode
- Theme variations
  - different dancer styles, floor designs

## 12. Success Criteria
- Player can solve each puzzle using logic alone.
- UI clearly communicates the puzzle state and rule violations.
- Puzzle definitions are expressive enough to encode tango logic constraints and movement relations.
- The game supports consistent validation and a smooth progression of difficulty.
