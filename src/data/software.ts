export interface SoftwareLink { label: string; url: string; }
export interface Software {
  name: string;
  description: string;
  platforms: string[];
  access: string;
  /** Current release as published by the project, with its month where known. */
  release?: string;
  availability?: string;
  links: SoftwareLink[];
}
export interface SoftwareGroup { id: string; name: string; description: string; items: Software[]; }

// Project websites and public release assets checked 4 December 2026.
// Keep descriptions about supported tasks; release availability is separate.
export const softwareGroups: SoftwareGroup[] = [
  {
    id: 'jupiter', name: 'My chess software',
    description: 'Windows chess apps and the Bear engine by Ian Rastall. Download links are shown where a public build is available.',
    items: [
      {
        name: 'Chess Engine Compiler', platforms: ['Windows'], access: 'Free / Open source',
        description: 'Build Stockfish, Lc0 and Obsidian from stable releases or selected source revisions. Configure build targets, verify engine binaries, download upstream builds and export build scripts.',
        availability: 'Windows x64 installer available.',
        links: [
          { label: 'Windows installer', url: 'https://github.com/ianrastall/chess-engine-compiler/releases/download/v1.1.0/ChessEngineCompiler-1.1.0-win-x64-setup.exe' },
          { label: 'Releases', url: 'https://github.com/ianrastall/chess-engine-compiler/releases' },
          { label: 'Source', url: 'https://github.com/ianrastall/chess-engine-compiler' }
        ]
      },
      {
        name: 'Lichess Puzzles', platforms: ['Windows'], access: 'Free / Open source',
        description: 'Solve Lichess puzzles offline. Filter by rating, theme or opening, screen for short mates or shallow engine solutions, track local ratings and attempt history, and export positions.',
        availability: 'Windows x64 installer available. Download the puzzle database separately.',
        links: [
          { label: 'Windows installer', url: 'https://github.com/ianrastall/lichess-puzzles/releases/download/3.3.0/LichessPuzzles-3.3.0-win-x64-setup.exe' },
          { label: 'Releases', url: 'https://github.com/ianrastall/lichess-puzzles/releases' },
          { label: 'Source', url: 'https://github.com/ianrastall/lichess-puzzles' }
        ]
      },
      {
        name: 'Lichess Local', platforms: ['Windows'], access: 'Free / Open source',
        description: 'Play offline against Fairy-Stockfish in all nine Lichess variants. Review and save games as PGN and track an optional local progress rating. Unofficial.',
        availability: 'Windows x64 installer available.',
        links: [
          { label: 'Windows installer', url: 'https://github.com/ianrastall/lichess-local/releases/download/v0.1.0/LichessLocal-0.1.0-Setup.exe' },
          { label: 'Releases', url: 'https://github.com/ianrastall/lichess-local/releases' },
          { label: 'Source', url: 'https://github.com/ianrastall/lichess-local' }
        ]
      },
      {
        name: 'Chess.com Crawler', platforms: ['Windows'], access: 'Free / Open source',
        description: 'Collect Chess.com games into monthly PGNs for several rating floors at once. Filter by time control and optionally match players against local FIDE standard rating lists. Runs in the notification area.',
        availability: 'The public release contains a portable build. The Jupiter installer is pending publication.',
        links: [{ label: 'Source and instructions', url: 'https://github.com/ianrastall/chesscom-crawler' }]
      },
      {
        name: 'Boardroom', platforms: ['Windows'], access: 'Public release pending',
        description: 'Play offline against Maia-2 human-style models or another person at the same computer. Choose a rating population, use premoves and takebacks, and export the game as PGN.',
        links: []
      },
      {
        name: 'Fastchess Desktop', platforms: ['Windows'], access: 'Public release pending',
        description: 'Set up, pause and resume UCI engine tournaments. Run round robins, gauntlets, Swiss events, knockouts and SPRT tests, and follow live standings and games.',
        links: []
      },
      {
        name: 'EditPGN', platforms: ['Windows'], access: 'Public release pending',
        description: 'Browse large PGN files with a background game index. Filter games by tag text, edit PGN source and game headers, and follow the current move or variation on a board.',
        links: []
      },
      {
        name: 'Tour Breaker', platforms: ['Windows'], access: 'Public release pending',
        description: 'Extract complete tournaments from PGN files using rating, variant, time-control and checkmate filters. Recover missing ratings for known classical games from a local FIDE archive and review why events were excluded.',
        links: []
      },
      {
        name: 'PGN Tools', platforms: ['Windows'], access: 'Free / Open source',
        description: 'Download games, clean and organise PGN files, enrich game tags and run engine analysis. Processes large PGN files one game at a time.',
        links: [
          { label: 'Windows download', url: 'https://github.com/ianrastall/PgnTools/releases/download/2.1.0/PgnTools-2.1.0-win-x64.exe' },
          { label: 'Releases', url: 'https://github.com/ianrastall/PgnTools/releases' },
          { label: 'Source', url: 'https://github.com/ianrastall/PgnTools' }
        ]
      },
      {
        name: 'Bear', platforms: ['Windows'], access: 'Free / Open source',
        description: 'A Rust UCI engine for standard chess and Chess960. Build it from source and load it in a compatible engine interface.',
        links: [{ label: 'Source and build instructions', url: 'https://github.com/ianrastall/bear' }]
      }
    ]
  },
  {
    id: 'databases', name: 'Databases & game analysis', description: 'Store, search, annotate and analyse game collections.',
    items: [
      { name: 'ChessBase', platforms: ['Windows'], access: 'Commercial', release: "ChessBase '27, November 2026", description: 'Manage game databases, search positions and players, prepare against opponents and analyse with engines. Version 27 adds an assistant that answers questions about the current position, a coach mode with shared boards and faster searches and imports.', availability: 'Sold as the program alone or in packages with the Mega or Premium database. ChessBase for Mac is a separate subscription product.', links: [{ label: "ChessBase '27", url: 'https://shop.chessbase.com/en/products/chessbase_27_program_only' }, { label: 'All editions', url: 'https://shop.chessbase.com/en/categories/chessbase' }] },
      { name: 'SCID', platforms: ['Windows', 'macOS', 'Linux'], access: 'Free / Open source', release: '5.2, March 2026', description: 'Maintain large game databases, search positions and headers, explore opening trees and generate player reports.', links: [{ label: 'Website', url: 'https://scid.sourceforge.net/' }] },
      { name: 'Scid vs. PC', platforms: ['Windows', 'macOS', 'Linux'], access: 'Free / Open source', release: '4.27', description: 'A separate SCID fork with database searches, opening and player reports, an opening trainer, engine analysis, game play and engine tournaments.', links: [{ label: 'Website', url: 'https://scidvspc.sourceforge.net/' }] },
      { name: 'ChessX', platforms: ['Windows', 'macOS', 'Linux'], access: 'Free / Open source', description: 'Browse and edit PGN databases, remove duplicates, search by position or text, explore opening trees and analyse with UCI engines. Includes a move reader for visually impaired users.', links: [{ label: 'Website', url: 'https://chessx.sourceforge.io/' }] },
      { name: 'En Croissant', platforms: ['Windows', 'macOS', 'Linux'], access: 'Free / Open source', release: '0.16.1, November 2026', description: 'Import games from Lichess and Chess.com, manage databases and engines, and review engine analysis reports. Browser extensions can open completed games in the desktop app.', links: [{ label: 'Website', url: 'https://encroissant.org/' }, { label: 'Downloads', url: 'https://encroissant.org/download' }] },
      { name: 'HIARCS Chess Explorer', platforms: ['Windows', 'macOS'], access: 'Commercial', release: 'Chess Explorer 1.15 and Pro 1.6, November 2026', description: 'Combine PGN databases, opening preparation, engine analysis and adjustable-strength computer opponents. The Pro edition also reads ChessBase databases.', links: [{ label: 'Chess Explorer', url: 'https://www.hiarcs.com/chess-explorer.html' }, { label: 'Chess Explorer Pro', url: 'https://www.hiarcs.com/chess-explorer-pro.html' }] },
      {
        name: 'PGNBase', platforms: ['Web'], access: 'Free + paid features',
        description: 'Search a database of over-the-board master games by player, position, opening or event, and keep your own databases of games imported from Chess.com, Lichess or PGN files. Build opening trees, review games with Stockfish in the browser and share databases.',
        availability: 'An account is needed for your own databases. Extra search filters, full opening trees and cloud analysis require Pro.',
        links: [{ label: 'Website', url: 'https://www.pgnbase.com/' }]
      },
      {
        name: 'Chess Coach', platforms: ['Web'], access: 'Free plan + optional paid plan',
        description: 'Review public, finished Chess.com and Lichess games with Stockfish in Claude or ChatGPT. Explore key positions on an interactive board, ask follow-up questions and practise mistakes from your own games.',
        availability: 'By Chals AI. Seven-day trial without a card.',
        links: [
          { label: 'Website', url: 'https://thechesscoach.app/' },
          { label: 'Knight fork game review', url: 'https://thechesscoach.app/journey/week-2026-w13/' }
        ]
      }
    ]
  },
  {
    id: 'interfaces', name: 'Engine interfaces & testing', description: 'Run engines for analysis, game play, matches and automated tournaments.',
    items: [
      { name: 'Cute Chess', platforms: ['Windows', 'macOS', 'Linux'], access: 'Free / Open source', release: '1.5.1, June 2026', description: 'Run engine matches and tournaments through a graphical interface or automate testing with cutechess-cli.', links: [{ label: 'Website', url: 'https://cutechess.com/' }, { label: 'Source and releases', url: 'https://github.com/cutechess/cutechess' }] },
      { name: 'Arena', platforms: ['Windows', 'Linux'], access: 'Freeware', release: '3.5.1 for Windows, December 2015; 3.10 beta for Linux, January 2020', description: 'Load UCI and WinBoard engines for analysis, computer opponents and engine tournaments. Supports Chess960, Gaviota tablebases and DGT electronic boards and clocks.', links: [{ label: 'Website (HTTP)', url: 'http://www.playwitharena.de/' }] },
      { name: 'BanksiaGUI', platforms: ['Windows', 'macOS', 'Linux'], access: 'Freeware', description: 'Manage engines, games, opening books and databases; run tournaments and analyse positions or games.', links: [{ label: 'Website', url: 'https://banksiagui.com/' }] },
      { name: 'Nibbler', platforms: ['Windows', 'macOS', 'Linux'], access: 'Free / Open source', release: '2.5.8, March 2026', description: 'Analyse positions interactively with Lc0 or other UCI engines, including directing the engine to investigate particular moves.', links: [{ label: 'Source and releases', url: 'https://github.com/rooklift/nibbler' }] },
      { name: 'XBoard / WinBoard', platforms: ['Windows', 'Linux'], access: 'Free / Open source', release: '4.9.1, August 2016', description: 'Use a graphical board with chess engines, saved PGNs and chess servers. Supports many chess variants; WinBoard is the Windows port.', links: [{ label: 'Website', url: 'https://www.gnu.org/software/xboard/' }] },
      { name: 'Shredder', platforms: ['Windows', 'macOS', 'Linux', 'iOS', 'Android'], access: 'Commercial', release: 'Shredder 14 and Deep Shredder 14', description: 'Play against an adjustable-strength engine, analyse games and practise positions. Shredder 14 uses a neural-network engine and supports x64 and ARM64. Desktop editions are separate from the mobile apps.', availability: 'Shredder Classic 6 has a 30-day demo.', links: [{ label: 'Website', url: 'https://www.shredderchess.com/' }] }
    ]
  },
  {
    id: 'training', name: 'Training & opening preparation', description: 'Practise tactics and endgames, build repertoires and study annotated games.',
    items: [
      { name: 'Lucas Chess', platforms: ['Windows', 'Linux'], access: 'Free / Open source', description: 'Play engines at different levels and practise tactics, calculation, openings and endgames. Includes PGN and database tools.', links: [{ label: 'Website', url: 'https://lucaschess.pythonanywhere.com/' }] },
      { name: 'Chess Forge', platforms: ['Windows'], access: 'Free / Open source', description: 'Create PGN study workbooks with opening repertoires, annotated games and exercises, then train against the material.', links: [{ label: 'Website', url: 'https://chessforge.sourceforge.io/' }] },
      { name: 'Lichess studies', platforms: ['Web'], access: 'Free / Open source', description: 'Create and share annotated, multi-chapter studies with variations, engine analysis and interactive lessons. Browse public studies by topic or staff pick. An account is needed to create studies.', links: [{ label: 'Open studies', url: 'https://lichess.org/study' }] },
      { name: 'Chess Tempo', platforms: ['Web', 'iOS', 'Android'], access: 'Free + paid features', description: 'Train tactics and endgames, build and drill opening repertoires with spaced repetition, play live or correspondence games, search a game database and train with interactive books. Every rated game is analysed by an engine.', availability: 'Free accounts have daily endgame and guess-the-move limits and a 10-move opening explorer. Silver, Gold and Diamond memberships cost $20 to $79 a year.', links: [{ label: 'Website', url: 'https://chesstempo.com/' }, { label: 'Mobile apps', url: 'https://mobileapp.chesstempo.com/mobile/' }] },
      { name: 'Listudy', platforms: ['Web'], access: 'Free / Open source', description: 'Practise opening repertoires with spaced repetition, solve tactics and train endgames against Stockfish.', links: [{ label: 'Website', url: 'https://listudy.org/' }] },
      { name: 'Chessable', platforms: ['Web', 'iOS', 'Android'], access: 'Free + paid courses', description: 'Study chess courses and review their variations with the MoveTrainer spaced-repetition system. An account is required.', links: [{ label: 'Website', url: 'https://www.chessable.com/' }, { label: 'iOS app', url: 'https://apps.apple.com/us/app/chessable-study-chess-smarter/id1523279049' }, { label: 'Android app', url: 'https://play.google.com/store/apps/details?id=com.chessable.chessable' }, { label: 'MoveTrainer documentation', url: 'https://support.chess.com/en/articles/10319322-how-does-the-spaced-repetition-scheduling-work' }] }
    ]
  },
  {
    id: 'pgn', name: 'PGN utilities & image recognition', description: 'Filter game files and convert diagrams or scoresheets into usable chess data.',
    items: [
      { name: 'pgn-extract', platforms: ['Windows', 'macOS', 'Linux'], access: 'Free / Open source', release: '26-08, November 2026', description: 'Search, filter, deduplicate and reformat PGN files from the command line. Selection criteria include headers, move sequences, positions and material.', links: [{ label: 'Website and downloads', url: 'https://www.cs.kent.ac.uk/people/staff/djb/pgn-extract/' }] },
      { name: 'ScanChess', platforms: ['Web'], access: 'Free tools + paid scanning', description: 'Convert board images to FEN and handwritten scoresheets to PGN, with review before export. Scan a full round of scoresheets or use the browser extension to capture diagrams. Stockfish analysis and most PGN tools are free.', availability: 'Scanning uses credits. New accounts receive 10 free credits.', links: [{ label: 'Website', url: 'https://scanchess.com/' }] },
      { name: 'Chessvision.ai', platforms: ['Web', 'iOS', 'Android'], access: 'Free + paid products', description: 'Scan chess diagrams with a browser extension or mobile app. Save positions to the Library or use the separate eBook Reader to analyse diagrams in chess PDFs.', links: [{ label: 'Website', url: 'https://chessvision.ai/' }, { label: 'Mobile apps', url: 'https://chessvision.ai/mobile/' }] }
    ]
  },
  {
    id: 'engines', name: 'Chess engines & human-style models', description: 'Analysis engines and models to use with a compatible interface. See Engine releases for a larger engine list.',
    items: [
      { name: 'Stockfish', platforms: ['Windows', 'macOS', 'Linux', 'Android'], access: 'Free / Open source', release: 'Stockfish 19, September 2026', description: 'A UCI chess engine for CPU-based analysis and game play. The standard downloads detect the processor features they can use. Load the engine in an engine interface.', links: [{ label: 'Website', url: 'https://stockfishchess.org/' }, { label: 'Engine downloads', url: 'https://stockfishchess.org/download/' }] },
      { name: 'Leela Chess Zero (Lc0)', platforms: ['Windows', 'macOS', 'Linux', 'Android'], access: 'Free / Open source', release: '0.32.1, November 2025', description: 'A neural-network chess engine with several hardware backends. Use a compatible network and engine interface, and choose a backend for your CPU or GPU.', links: [{ label: 'Website', url: 'https://lczero.org/' }, { label: 'Engine downloads', url: 'https://lczero.org/play/download/' }] },
      { name: 'Maia', platforms: ['Web'], access: 'Free online play', description: 'Human-style chess models trained to predict moves by players at different rating levels. Play Maia at a chosen level with an optional practice mode, compare its predictions with Stockfish 19 in game analysis, and use its puzzles, opening drills and Hand & Brain games.', availability: 'Sign-in uses a Lichess account.', links: [{ label: 'Website', url: 'https://www.maiachess.com/' }] },
      { name: 'Fairy-Stockfish', platforms: ['Windows', 'macOS', 'Linux'], access: 'Free / Open source', release: '14, September 2021', description: 'A Stockfish-derived engine for chess variants, including user-defined rules through configuration files. Requires a compatible variant interface.', links: [{ label: 'Website', url: 'https://fairy-stockfish.github.io/' }] }
    ]
  },
  {
    id: 'tournaments', name: 'Tournament administration', description: 'Register players, make pairings and publish standings.',
    items: [
      { name: 'Swiss-Manager', platforms: ['Windows'], access: 'Commercial', release: 'Build 15.0.0.16, November 2026', description: 'Administer individual and team tournaments using Swiss or round-robin pairings, with results and standings publication.', availability: 'Runs as a demo until an installation code is entered. Rating-list updates are free.', links: [{ label: 'Website', url: 'https://swiss-manager.at/' }] },
      { name: 'Vega', platforms: ['Windows', 'macOS', 'Linux'], access: 'Free + licensed editions', release: '12.1.5, August 2026', description: 'Manage tournament entries, pairings, results and crosstables. The Linux edition has no player or round limit. Free Windows and macOS editions handle up to 20 players.', availability: 'Users who publish on VegaResults.com need version 12.1.5.', links: [{ label: 'Website', url: 'https://www.vegachess.com/' }, { label: 'Downloads and requirements', url: 'https://vegachess.com/v/download/index.html' }] }
    ]
  },
  {
    id: 'development', name: 'Developer libraries & publishing', description: 'Components for writing chess software or displaying games on a website.',
    items: [
      { name: 'python-chess', platforms: ['Library'], access: 'Free / Open source · GPL', release: '1.11.2, February 2025; 2.0 in release candidate', description: 'Python move generation and validation, PGN parsing and writing, engine communication, opening-book reading and endgame tablebase probing.', links: [{ label: 'Documentation', url: 'https://python-chess.readthedocs.io/en/latest/' }] },
      { name: 'chess.js', platforms: ['Library'], access: 'Free / Open source · BSD', release: '1.4.0, June 2025', description: 'TypeScript chess rules, move validation, PGN handling and game-end detection for browsers and Node.js. Does not provide an AI opponent.', links: [{ label: 'Source and documentation', url: 'https://github.com/jhlywa/chess.js' }] },
      { name: 'shakmaty', platforms: ['Library'], access: 'Free / Open source · GPL', release: '0.30.3, November 2026', description: 'Rust chess and variant rules, legal move generation, notation and position handling, with related PGN and Syzygy crates.', links: [{ label: 'Source and documentation', url: 'https://github.com/niklasf/shakmaty' }] },
      { name: 'Chessground', platforms: ['Library'], access: 'Free / Open source · GPL', release: '10.5.0, October 2026', description: 'An interactive chessboard component for browser applications, with drag-and-drop, premoves and annotations. Supply a separate rules library.', links: [{ label: 'Source and documentation', url: 'https://github.com/lichess-org/chessground' }] },
      { name: 'Lichess PGN Viewer', platforms: ['Library'], access: 'Free / Open source · GPL', release: '2.7.3, October 2026', description: 'Embed a navigable PGN game viewer in a content page. Designed for displaying games rather than replacing a full analysis workspace.', links: [{ label: 'Source and documentation', url: 'https://github.com/lichess-org/pgn-viewer' }] },
      { name: 'pgn4web', platforms: ['Library'], access: 'Free / Open source', release: '3.09', description: 'Publish replayable PGN games on web pages using a JavaScript board and game-viewing tools.', links: [{ label: 'Project and downloads', url: 'https://sourceforge.net/projects/pgn4web/' }] }
    ]
  }
];
