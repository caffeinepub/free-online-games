# Free Online Games

## Current State
New project with no existing frontend or backend logic.

## Requested Changes (Diff)

### Add
- Home page with game grid (thumbnails, titles, categories)
- Navigation bar with logo and category filters
- Category filter tabs: All, Puzzle, Arcade, Strategy, Reflex
- 5 fully playable mini-games:
  1. Memory Card Match (Puzzle) - flip cards to find pairs
  2. Snake (Arcade) - classic snake game on canvas
  3. Tic-Tac-Toe (Strategy) - vs CPU or 2-player
  4. Number Guesser (Puzzle) - guess 1-100 number
  5. Reaction Speed Test (Reflex) - click when screen turns green
- Each game page: instructions panel + play area + score/stats
- High score tracker using localStorage per game
- Game cards on home page with thumbnail placeholder, title, category badge

### Modify
- N/A (new project)

### Remove
- N/A

## Implementation Plan
1. Set up React Router with routes: `/`, `/games/:id`
2. Create game registry (id, title, category, description, thumbnail color)
3. Build Navbar with logo and links
4. Build HomePage with CategoryFilter + GameGrid
5. Build GamePage wrapper with instructions + dynamic game component
6. Implement MemoryGame component
7. Implement SnakeGame component (canvas + requestAnimationFrame)
8. Implement TicTacToe component (vs simple CPU)
9. Implement NumberGuesser component
10. Implement ReactionTest component
11. Wire localStorage high scores for each game
