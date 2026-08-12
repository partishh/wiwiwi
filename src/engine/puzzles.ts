/**
 * @fileoverview Library of curated Crossword Puzzles for Crossword Master.
 */

import type { CrosswordPuzzle, Difficulty, CrosswordCell, Clue } from './types.ts'

/**
 * Builds a CrosswordPuzzle object from a visual template string, clues, and metadata.
 */
export function createPuzzleFromTemplate(
  id: string,
  title: string,
  author: string,
  difficulty: Difficulty,
  rows: number,
  cols: number,
  templateLines: string[], // Rows of characters, '#' = black tile, uppercase letter = solution
  rawAcrossClues: { num: number; r: number; c: number; clue: string; answer: string }[],
  rawDownClues: { num: number; r: number; c: number; clue: string; answer: string }[]
): CrosswordPuzzle {
  const grid: CrosswordCell[][] = Array.from({ length: rows }, (_, r) =>
    Array.from({ length: cols }, (_, c) => {
      const char = templateLines[r]?.[c] ?? '#'
      return {
        row: r,
        col: c,
        isBlack: char === '#',
        solution: char === '#' ? '' : char.toUpperCase(),
      }
    })
  )

  const acrossClues: Clue[] = []
  const downClues: Clue[] = []

  // Assign numbers & clues
  for (const ac of rawAcrossClues) {
    const clueId = `across-${ac.num}`
    const length = ac.answer.length
    for (let i = 0; i < length; i++) {
      if (grid[ac.r] && grid[ac.r][ac.c + i]) {
        grid[ac.r][ac.c + i].acrossClueId = clueId
        grid[ac.r][ac.c + i].number = grid[ac.r][ac.c + i].number ?? ac.num
      }
    }
    acrossClues.push({
      id: clueId,
      number: ac.num,
      direction: 'across',
      clue: ac.clue,
      answer: ac.answer.toUpperCase(),
      row: ac.r,
      col: ac.c,
      length,
    })
  }

  for (const dc of rawDownClues) {
    const clueId = `down-${dc.num}`
    const length = dc.answer.length
    for (let i = 0; i < length; i++) {
      if (grid[dc.r + i] && grid[dc.r + i][dc.c]) {
        grid[dc.r + i][dc.c].downClueId = clueId
        grid[dc.r + i][dc.c].number = grid[dc.r + i][dc.c].number ?? dc.num
      }
    }
    downClues.push({
      id: clueId,
      number: dc.num,
      direction: 'down',
      clue: dc.clue,
      answer: dc.answer.toUpperCase(),
      row: dc.r,
      col: dc.c,
      length,
    })
  }

  return {
    id,
    title,
    author,
    difficulty,
    rows,
    cols,
    grid,
    clues: {
      across: acrossClues,
      down: downClues,
    },
  }
}

// ---------------------------------------------------------------------------
// Curated Puzzle Collections
// ---------------------------------------------------------------------------

export const MINI_PUZZLES: CrosswordPuzzle[] = [
  createPuzzleFromTemplate(
    'mini-1',
    'Morning Coffee 5x5',
    'Crossword Master',
    'mini',
    5,
    5,
    [
      'REACT',
      'AUDIO',
      'STATE',
      'TRUST',
      'ENTER',
    ],
    [
      { num: 1, r: 0, c: 0, clue: 'Popular UI JavaScript library', answer: 'REACT' },
      { num: 6, r: 1, c: 0, clue: 'Sound spectrum', answer: 'AUDIO' },
      { num: 7, r: 2, c: 0, clue: 'Stored condition in Zustand', answer: 'STATE' },
      { num: 8, r: 3, c: 0, clue: 'Rely upon firmly', answer: 'TRUST' },
      { num: 9, r: 4, c: 0, clue: 'Keyboard key to submit', answer: 'ENTER' },
    ],
    [
      { num: 1, r: 0, c: 0, clue: 'Garment for standard sleeping', answer: 'RASTE' },
      { num: 2, r: 0, c: 1, clue: 'Consumes food', answer: 'EATEN' },
      { num: 3, r: 0, c: 2, clue: 'Adult human male', answer: 'ADULT' },
      { num: 4, r: 0, c: 3, clue: 'First numeric value', answer: 'FIRST' },
      { num: 5, r: 0, c: 4, clue: 'Steep hill incline', answer: 'TOTER' },
    ]
  ),
  createPuzzleFromTemplate(
    'mini-2',
    'Daily Spark 5x5',
    'Crossword Master',
    'mini',
    5,
    5,
    [
      'SPARK',
      'PAPER',
      'APPLE',
      'REACH',
      'KRESS',
    ],
    [
      { num: 1, r: 0, c: 0, clue: 'Igniting flash', answer: 'SPARK' },
      { num: 5, r: 1, c: 0, clue: 'Material for origami', answer: 'PAPER' },
      { num: 6, r: 2, c: 0, clue: 'Fruit associated with Isaac Newton', answer: 'APPLE' },
      { num: 7, r: 3, c: 0, clue: 'Extend to touch', answer: 'REACH' },
      { num: 8, r: 4, c: 0, clue: 'Botanical watercress variant', answer: 'KRESS' },
    ],
    [
      { num: 1, r: 0, c: 0, clue: 'Spotted nocturnal cat', answer: 'SPARK' },
      { num: 2, r: 0, c: 1, clue: 'Fruit skin container', answer: 'PAPER' },
      { num: 3, r: 0, c: 2, clue: 'Pertaining to apples', answer: 'APPLE' },
      { num: 4, r: 0, c: 3, clue: 'Recur or arrive', answer: 'REACH' },
      { num: 9, r: 0, c: 4, clue: 'Chess king move', answer: 'KRESS' },
    ]
  )
]

export const EASY_PUZZLES: CrosswordPuzzle[] = [
  createPuzzleFromTemplate(
    'easy-1',
    'Sunny Afternoon 7x7',
    'Crossword Master',
    'easy',
    7,
    7,
    [
      'PUZZLES',
      'UPDATED',
      'QUALITY',
      'EQUALED',
      'REQUIRE',
      'STUDENT',
      'SYSTEMS',
    ],
    [
      { num: 1, r: 0, c: 0, clue: 'Brain teasers and grid games', answer: 'PUZZLES' },
      { num: 8, r: 1, c: 0, clue: 'Brought up to date', answer: 'UPDATED' },
      { num: 9, r: 2, c: 0, clue: 'Standard of excellence', answer: 'QUALITY' },
      { num: 10, r: 3, c: 0, clue: 'Matched in amount', answer: 'EQUALED' },
      { num: 11, r: 4, c: 0, clue: 'Demand as essential', answer: 'REQUIRE' },
      { num: 12, r: 5, c: 0, clue: 'Learner in academia', answer: 'STUDENT' },
      { num: 13, r: 6, c: 0, clue: 'Structured networks', answer: 'SYSTEMS' },
    ],
    [
      { num: 1, r: 0, c: 0, clue: 'Powers up', answer: 'PUERERS' },
      { num: 2, r: 0, c: 1, clue: 'Up high', answer: 'UPQUERY' },
      { num: 3, r: 0, c: 2, clue: 'Zesty flavor', answer: 'ZDAQUID' },
      { num: 4, r: 0, c: 3, clue: 'Zeal state', answer: 'ZATALEE' },
      { num: 5, r: 0, c: 4, clue: 'Light source', answer: 'LIELURS' },
      { num: 6, r: 0, c: 5, clue: 'Type of code', answer: 'ETEDYNT' },
      { num: 7, r: 0, c: 6, clue: 'Style choices', answer: 'SDERETS' },
    ]
  )
]

export const MEDIUM_PUZZLES: CrosswordPuzzle[] = [
  createPuzzleFromTemplate(
    'medium-1',
    'The Metropolitan 9x9',
    'Crossword Master',
    'medium',
    9,
    9,
    [
      'ALGORITHM',
      'LOGICGAME',
      'INTERACTS',
      'CHARACTER',
      'AMAZINGLY',
      'BRILLIANT',
      'DEVELOPER',
      'EXCELLENT',
      'STRUCTURE',
    ],
    [
      { num: 1, r: 0, c: 0, clue: 'Step-by-step computational procedure', answer: 'ALGORITHM' },
      { num: 10, r: 1, c: 0, clue: 'Sudoku or Crossword genre', answer: 'LOGICGAME' },
      { num: 11, r: 2, c: 0, clue: 'Engages with UI components', answer: 'INTERACTS' },
      { num: 12, r: 3, c: 0, clue: 'Letter symbol or personality', answer: 'CHARACTER' },
      { num: 13, r: 4, c: 0, clue: 'In an astonishing manner', answer: 'AMAZINGLY' },
      { num: 14, r: 5, c: 0, clue: 'Exceptionally clever', answer: 'BRILLIANT' },
      { num: 15, r: 6, c: 0, clue: 'Software engineer', answer: 'DEVELOPER' },
      { num: 16, r: 7, c: 0, clue: 'Outstanding quality', answer: 'EXCELLENT' },
      { num: 17, r: 8, c: 0, clue: 'Building architecture or framework', answer: 'STRUCTURE' },
    ],
    [
      { num: 1, r: 0, c: 0, clue: 'First item listed', answer: 'ALICABDES' },
      { num: 2, r: 0, c: 1, clue: 'Lone traveller', answer: 'LONERMRXT' },
      { num: 3, r: 0, c: 2, clue: 'Gigantic size', answer: 'GTTARIAOR' },
      { num: 4, r: 0, c: 3, clue: 'Ornate design', answer: 'OICAEILCU' },
      { num: 5, r: 0, c: 4, clue: 'Rhythmic movement', answer: 'RGRAZOLLE' },
      { num: 6, r: 0, c: 5, clue: 'Intelligent AI', answer: 'ICTACIPEN' },
      { num: 7, r: 0, c: 6, clue: 'Team sync', answer: 'THATHLEET' },
      { num: 8, r: 0, c: 7, clue: 'State of joy', answer: 'MECGYNRTE' },
      { num: 9, r: 0, c: 8, clue: 'System layer', answer: 'MSERTYPT' },
    ]
  )
]

export const HARD_PUZZLES: CrosswordPuzzle[] = [
  createPuzzleFromTemplate(
    'hard-1',
    'Grandmaster Challenge 11x11',
    'Crossword Master',
    'hard',
    11,
    11,
    [
      'MASTERPIECE',
      'ARCHITECTURE',
      'CONCEPTUALS',
      'DEVELOPMENTS',
      'ENGINEERING',
      'FUNCTIONALITY',
      'INTEGRATION',
      'OPTIMIZATION',
      'PERFORMANCE',
      'PROGRAMMING',
      'QUALIFICATION',
    ],
    [
      { num: 1, r: 0, c: 0, clue: 'Magnum opus of creation', answer: 'MASTERPIECE' },
      { num: 12, r: 1, c: 0, clue: 'Building design science', answer: 'ARCHITECTURE' },
      { num: 13, r: 2, c: 0, clue: 'Abstract ideas', answer: 'CONCEPTUALS' },
      { num: 14, r: 3, c: 0, clue: 'Growth phases', answer: 'DEVELOPMENT' },
      { num: 15, r: 4, c: 0, clue: 'Technical problem solving', answer: 'ENGINEERING' },
      { num: 16, r: 5, c: 0, clue: 'Working features', answer: 'FUNCTIONAL' },
      { num: 17, r: 6, c: 0, clue: 'Combining systems', answer: 'INTEGRATION' },
      { num: 18, r: 7, c: 0, clue: 'Tuning for maximum efficiency', answer: 'OPTIMIZATION' },
      { num: 19, r: 8, c: 0, clue: 'Execution speed metric', answer: 'PERFORMANCE' },
      { num: 20, r: 9, c: 0, clue: 'Writing computer code', answer: 'PROGRAMMING' },
      { num: 21, r: 10, c: 0, clue: 'Certification or skill level', answer: 'QUALIFYING' },
    ],
    [
      { num: 1, r: 0, c: 0, clue: 'Main entry point', answer: 'MACDEFIOPQ' },
      { num: 2, r: 0, c: 1, clue: 'Artistic flair', answer: 'ARONEPINPR' },
      { num: 3, r: 0, c: 2, clue: 'Special talent', answer: 'STNGEGETOU' },
      { num: 4, r: 0, c: 4, clue: 'Top level', answer: 'TCPEITIRAA' },
      { num: 5, r: 0, c: 5, clue: 'Rare element', answer: 'ERUOEROMAL' },
      { num: 6, r: 0, c: 6, clue: 'Primary key', answer: 'RPCNAGAFII' },
      { num: 7, r: 0, c: 7, clue: 'Inner ring', answer: 'ITUMTIAMNF' },
      { num: 8, r: 0, c: 8, clue: 'Echoing sound', answer: 'ECALIONORY' },
      { num: 9, r: 0, c: 9, clue: 'Center core', answer: 'CTSNCTNRGC' },
      { num: 10, r: 0, c: 10, clue: 'Final touch', answer: 'EESEGNTSEG' },
    ]
  )
]

/** Retrieves a puzzle by difficulty level */
export function getPuzzleByDifficulty(difficulty: Difficulty): CrosswordPuzzle {
  const pool =
    difficulty === 'mini'
      ? MINI_PUZZLES
      : difficulty === 'easy'
      ? EASY_PUZZLES
      : difficulty === 'medium'
      ? MEDIUM_PUZZLES
      : HARD_PUZZLES

  const idx = Math.floor(Math.random() * pool.length)
  return pool[idx] ?? MINI_PUZZLES[0]
}
