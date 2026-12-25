const BOARD_ELEMENT = document.getElementById('game-board');
const TOUCH_QUERY   = window.matchMedia('(hover: none), (pointer: coarse)');
const BOARD_SIZE    = 7;
const CHAR_THRESH   = 20;
const DIRECTIONS    = [{r: 0,  c: 1}, {r: 0,  c: -1}, {r: 1,  c: 0}, {r: -1, c: 0}, {r: 1,  c: 1}, {r: -1, c: -1}, {r: 1,  c: -1}, {r: -1, c: 1}];
const FLIP_THRESH   = BOARD_SIZE ** 2 - BOARD_SIZE;
const MIDDLE_TILE   = Math.floor(BOARD_SIZE ** 2 / 2);
const TOTAL_TILES   = BOARD_SIZE ** 2;

let audioTimeout        = null;
let boardState          = Array(TOTAL_TILES).fill('grey');
let boardHistory        = [];
let currentAudio        = null;
let hasFlippedFilled    = {red: false, green: false, white: false, blue: false};
let questionCount       = 0;
let shuffledQuestions   = [];

function stopAudio() {
    if (currentAudio) {
        currentAudio.pause();

        currentAudio.currentTime    = 0;
        currentAudio                = null;
    }

    if (audioTimeout) {
        clearTimeout(audioTimeout);
        audioTimeout = null;
    }

    const playBtn = document.getElementById('btn-audio-play');
    if (playBtn) playBtn.innerText = 'Start';
}

function shuffleArray(array) {
    const copy = [...array];

    for (let i = copy.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [copy[i], copy[j]] = [copy[j], copy[i]];
    }

    return copy;
}

function buildCategorizedQuestions() {
    if (typeof QUESTIONS === 'undefined' || !QUESTIONS) return [];

    const categories    = ['VERY_EASY', 'EASY', 'MEDIUM', 'HARD', 'VERY_HARD'];
    const pools         = categories.map(cat => shuffleArray(QUESTIONS[cat] || []));

    const totalAvailable = pools.reduce((sum, pool) => sum + pool.length, 0);
    if (totalAvailable === 0) return [];

    const drawFromCategory = (catIndex) => {
        if (pools[catIndex].length === 0) {
            const source = QUESTIONS[categories[catIndex]] || [];
            if (source.length === 0) return null;
            pools[catIndex] = shuffleArray(source);
        }

        return pools[catIndex].pop();
    };

    const resultSequence    = [];
    const blockSize         = 10;

    for (let catIndex = 0; catIndex < categories.length; catIndex++) {
        for (let i = 0; i < blockSize; i++) {
            const q = drawFromCategory(catIndex);
            if (q) resultSequence.push(q);
        }
    }

    const remainingCount = Math.max(0, totalAvailable - resultSequence.length);

    for (let i = 0; i < remainingCount; i++) {
        const catIndex = i % categories.length;

        const q = drawFromCategory(catIndex);
        if (q) resultSequence.push(q);
    }

    return resultSequence;
}

function updateNextButtonState() {
    const nextBtn = document.getElementById('btn-next');
    if (!nextBtn) return;
    nextBtn.disabled = shuffledQuestions.length === 0;
}

function initQuestions() {
    shuffledQuestions = buildCategorizedQuestions();
    updateNextButtonState();
}

function createBoard() {
    initQuestions();

    BOARD_ELEMENT.innerHTML                 = '';
    BOARD_ELEMENT.style.gridTemplateColumns = `repeat(${BOARD_SIZE}, 1fr)`;
    BOARD_ELEMENT.style.gridTemplateRows    = `repeat(${BOARD_SIZE}, 1fr)`;

    for (let i = 0; i < TOTAL_TILES; i++) {
        const panel = document.createElement('div');
        panel.classList.add('panel', 'grey');

        panel.dataset.index = i;
        panel.innerText     = i + 1;

        const menu = document.createElement('div');
        menu.classList.add('hover-menu');

        panel.appendChild(menu);
        panel.addEventListener('click', () => {
            if (!TOUCH_QUERY.matches) return;
            if (!panel.classList.contains('playable') || !panel.dataset.validColors) return;

            openPanelPicker(i, panel.dataset.validColors.split(','));
        });
        BOARD_ELEMENT.appendChild(panel);
    }

    setupTeamNameLimits     ();
    setupDashboardControls  ();
    setupPanelPicker        ();
    renderBoard             ();
    updateScoreboard        ();
}

function setupPanelPicker() {
    const pickerModal = document.getElementById('panel-picker-modal');
    const closeBtn    = document.getElementById('btn-picker-close');
    if (!pickerModal || !closeBtn) return;

    closeBtn.addEventListener('click', closePanelPicker);
    pickerModal.addEventListener('click', (e) => {
        if (e.target === pickerModal) closePanelPicker();
    });
}

function closePanelPicker() {
    const pickerModal = document.getElementById('panel-picker-modal');
    if (pickerModal) pickerModal.classList.add('hidden');
}

function openPanelPicker(index, validColors) {
    const pickerModal   = document.getElementById('panel-picker-modal');
    const pickerTitle   = document.getElementById('picker-title');
    const pickerOptions = document.getElementById('picker-options');
    if (!pickerModal || !pickerTitle || !pickerOptions) return;

    pickerTitle.innerText   = `Panel ${index + 1}`;
    pickerOptions.innerHTML = '';
    pickerOptions.classList.toggle('single-option', validColors.length === 1);

    const colorOrder = ['red', 'green', 'white', 'blue'];
    colorOrder.filter(color => validColors.includes(color)).forEach(color => {
        const teamNameEl = document.querySelector(`.team-${color} .team-name`);
        const label      = (teamNameEl && teamNameEl.innerText.trim()) || (color.charAt(0).toUpperCase() + color.slice(1));

        const btn = document.createElement('button');
        btn.type  = 'button';
        btn.classList.add('picker-btn', `btn-${color}`);
        btn.innerText = label;

        btn.addEventListener('click', () => {
            closePanelPicker();
            handlePanelSelection(index, color);
        });

        pickerOptions.appendChild(btn);
    });

    pickerModal.classList.remove('hidden');
}

function createHistorySnapshot() {return {
    boardState          : [...boardState],
    hasFlippedFilled    : {...hasFlippedFilled},
    questionCount,
    shuffledQuestions   : [...shuffledQuestions]
}}

function setupDashboardControls() {
    document.getElementById('btn-next').addEventListener('click', () => {
        if (questionCount >= shuffledQuestions.length) {
            questionCount = 0;
            initQuestions();
        }

        stopAudio();
        questionCount++;

        const currentQ      = shuffledQuestions[questionCount - 1];
        const formattedNum  = String(questionCount).padStart(2, '0');

        document.getElementById('question-title')   .innerText = `Q${formattedNum}`;
        document.getElementById('question-text')    .innerText = currentQ.question;

        const answerEl = document.getElementById('question-answer');
        answerEl.innerText = currentQ.answer;
        answerEl.classList.add('hidden');

        document.getElementById('controls-container').classList.remove('hidden');
        
        const audioContainer    = document.getElementById('audio-container');
        const playBtn           = document.getElementById('btn-audio-play');
        const imageContainer    = document.getElementById('image-container');
        const questionImage     = document.getElementById('question-image');

        if (currentQ.type === 'audio') {
            audioContainer.classList.remove('hidden');
            currentAudio = new Audio(currentQ.source);

            currentAudio.addEventListener('ended', () => {
                playBtn.innerText = 'Start';
                if (audioTimeout) clearTimeout(audioTimeout);
            });
        } else audioContainer.classList.add('hidden');

        if (currentQ.type === 'image') {
            questionImage.src = currentQ.source;
            imageContainer.classList.remove('hidden');
        } else {
            imageContainer.classList.add('hidden');
            questionImage.src = '';
        }

        document.getElementById('question-modal').classList.remove('hidden');
    });

    document.getElementById('btn-audio-play').addEventListener('click', () => {
        if (!currentAudio) return;
        const playBtn = document.getElementById('btn-audio-play');

        if (currentAudio.paused) {
            currentAudio.play();

            playBtn.innerText = 'Pause';
            if (audioTimeout) clearTimeout(audioTimeout);

            audioTimeout = setTimeout(() => {
                if (currentAudio) {
                    currentAudio.pause();
                    playBtn.innerText = 'Start';
                }
            }, 5000);
        } else {
            currentAudio.pause();
            playBtn.innerText = 'Start';
            if (audioTimeout) clearTimeout(audioTimeout);
        }
    });

    document.getElementById('btn-show-answer').addEventListener('click', () => {
        document.getElementById('controls-container')   .classList.add      ('hidden');
        document.getElementById('question-answer')      .classList.remove   ('hidden');
    });

    document.getElementById('btn-question-back').addEventListener('click', () => {
        stopAudio();
        document.getElementById('question-modal').classList.add('hidden');
    });

    document.getElementById('btn-reset').addEventListener('click', () => {
        stopAudio();

        boardHistory    .push(createHistorySnapshot());
        boardState      .fill('grey');

        hasFlippedFilled    = {red: false, green: false, white: false, blue: false};
        questionCount       = 0;

        initQuestions   ();
        renderAndScore  ();
    });

    document.getElementById('btn-undo').addEventListener('click', () => {
        if (boardHistory.length) {
            stopAudio();

            const historyState  = boardHistory.pop();
            boardState          = historyState.boardState;
            hasFlippedFilled    = {...historyState.hasFlippedFilled};

            if (typeof historyState.questionCount === 'number') questionCount = historyState.questionCount;

            if (Array.isArray(historyState.shuffledQuestions)) {
                shuffledQuestions = [...historyState.shuffledQuestions];
                updateNextButtonState();
            }

            renderAndScore();
        }
    });
}

function setupTeamNameLimits() {
    document.querySelectorAll('.team-name').forEach(name => {
        name.addEventListener('keydown', (e) => {if (e.key.length === 1 && !e.ctrlKey && !e.metaKey && name.innerText.length >= CHAR_THRESH) e.preventDefault()});

        name.addEventListener('paste', (e) => {
            e.preventDefault();

            const text      = (e.originalEvent || e).clipboardData.getData('text/plain');
            const remaining = CHAR_THRESH - name.innerText.length;

            if (remaining > 0) document.execCommand('insertText', false, text.substring(0, remaining));
        });

        name.addEventListener('blur', updateScoreboard);
    });
}

function handlePanelSelection(index, chosenColor) {
    boardHistory.push(createHistorySnapshot());

    if (boardState[index] !== 'grey') hasFlippedFilled[chosenColor] = true;
    boardState[index] = chosenColor;

    if (chosenColor !== 'grey') processFlips(index, chosenColor);
    renderAndScore();
}

function canColorSteal(startIndex, color) {
    const startRow = Math.floor(startIndex / BOARD_SIZE);
    const startCol = startIndex % BOARD_SIZE;

    for (let dir of DIRECTIONS) {
        let r = startRow + dir.r;
        let c = startCol + dir.c;
        let countBetween = 0;

        while (r >= 0 && r < BOARD_SIZE && c >= 0 && c < BOARD_SIZE) {
            const currentIndex = r * BOARD_SIZE + c;
            const currentColor = boardState[currentIndex];

            if (currentColor === 'grey') break;

            if (currentColor === color) {
                if (countBetween > 0) return true;
                break;
            }

            countBetween++;
            r += dir.r;
            c += dir.c;
        }
    }

    return false;
}

function isAdjacentToFilled(index) {
    const r = Math.floor(index / BOARD_SIZE);
    const c = index % BOARD_SIZE;

    return DIRECTIONS.slice(0, 4).some(offset => {
        const nr = r + offset.r;
        const nc = c + offset.c;

        return nr >= 0 && nr < BOARD_SIZE && nc >= 0 && nc < BOARD_SIZE && boardState[nr * BOARD_SIZE + nc] !== 'grey';
    });
}

function processFlips(startIndex, color) {
    const startRow = Math.floor(startIndex / BOARD_SIZE);
    const startCol = startIndex % BOARD_SIZE;

    DIRECTIONS.forEach(dir => {
        let r = startRow + dir.r;
        let c = startCol + dir.c;

        const panelsToFlip = [];

        while (r >= 0 && r < BOARD_SIZE && c >= 0 && c < BOARD_SIZE) {
            const currentIndex = r * BOARD_SIZE + c;
            const currentColor = boardState[currentIndex];

            if (currentColor === 'grey') break;

            if (currentColor === color) {
                panelsToFlip.forEach(idx => boardState[idx] = color);
                break;
            }

            panelsToFlip.push(currentIndex);

            r += dir.r;
            c += dir.c;
        }
    });
}

function renderBoard() {
    const panels        = document.querySelectorAll('.panel');
    const filledCount   = boardState.filter(color => color !== 'grey').length;
    const isBoardEmpty  = filledCount === 0;
    const isGameFinished = filledCount === TOTAL_TILES;

    document.getElementById('empty-counter')    .innerText  = `${TOTAL_TILES - filledCount}/${TOTAL_TILES}`;
    document.getElementById('btn-undo')         .disabled   = !boardHistory.length;
    document.getElementById('btn-reset')        .disabled   = isBoardEmpty;

    const counts = {red: 0, green: 0, white: 0, blue: 0};
    boardState.forEach(color => {if (color !== 'grey') counts[color]++;});

    const maxScore          = Math.max(...Object.values(counts));
    const leadingTeams      = Object.keys(counts).filter(color => counts[color] === maxScore && maxScore > 0);
    const allTeams          = ['red', 'green', 'white', 'blue'];
    const teamHasStealMove  = {};

    allTeams.forEach(color => {
        teamHasStealMove[color] = false;
        for (let idx = 0; idx < TOTAL_TILES; idx++) {
            if (boardState[idx] === 'grey' && canColorSteal(idx, color)) {
                teamHasStealMove[color] = true;
                break;
            }
        }
    });

    panels.forEach((panel, i) => {
        panel.classList.remove  ('red', 'green', 'white', 'blue', 'grey', 'playable', 'has-valid-hover');
        panel.classList.add     (boardState[i]);
        delete panel.dataset.validColors;

        const menu      = panel.querySelector('.hover-menu');
        menu.innerHTML  = '';

        if (isGameFinished) return;

        const isFilledTile  = boardState[i] !== 'grey';
        let validColors     = [];

        if (isFilledTile) {
            if (filledCount >= FLIP_THRESH) validColors = allTeams.filter(color => {return color !== boardState[i] && !leadingTeams.includes(color) && !hasFlippedFilled[color]});
        } else {
            if (isBoardEmpty) {
                if (i === MIDDLE_TILE) validColors = [...allTeams];
            } else {
                const isAdj = isAdjacentToFilled(i);

                allTeams.forEach(color => {
                    const canStealHere = canColorSteal(i, color);
                    if (isAdj && (canStealHere || !teamHasStealMove[color])) validColors.push(color);
                });
            }
        }

        const isHighlightEligible = filledCount >= FLIP_THRESH ? (isFilledTile || isAdjacentToFilled(i)) : true;

        if (validColors.length > 0 && isHighlightEligible) {
            panel.classList.add('playable');
            panel.classList.add('has-valid-hover');
            panel.dataset.validColors = validColors.join(',');
        }

        if (validColors.length > 0 && isHighlightEligible) {
            if (validColors.length >= 3) {
                const quadrantOrder = ['red', 'green', 'white', 'blue'];

                menu.style.gridTemplateColumns  = 'repeat(2, 1fr)';
                menu.style.gridTemplateRows     = 'repeat(2, 1fr)';

                quadrantOrder.forEach(color => {
                    const btn = document.createElement('div');

                    if (validColors.includes(color)) {
                        btn.classList.add('menu-btn', `btn-${color}`);

                        btn.addEventListener('click', (e) => {
                            e.stopPropagation();
                            handlePanelSelection(i, color);
                        });
                    } else {
                        btn.classList.add('menu-btn', 'btn-black');
                        btn.addEventListener('click', (e) => e.stopPropagation());
                    }

                    menu.appendChild(btn);
                });
            } else {
                menu.style.gridTemplateColumns  = validColors.length === 1 ? '1fr' : 'repeat(2, 1fr)';
                menu.style.gridTemplateRows     = '1fr';

                validColors.forEach(color => {
                    const btn = document.createElement('div');
                    btn.classList.add('menu-btn', `btn-${color}`);

                    btn.addEventListener('click', (e) => {
                        e.stopPropagation();
                        handlePanelSelection(i, color);
                    });

                    menu.appendChild(btn);
                });
            }
        }
    });
}

function updateScoreboard() {
    const counts = {red: 0, green: 0, white: 0, blue: 0, grey: 0};
    boardState.forEach(color => counts[color]++);

    const filledCount       = boardState.filter(color => color !== 'grey').length;
    const isFlipPhaseActive = filledCount >= FLIP_THRESH;
    const isGameFinished    = filledCount === TOTAL_TILES;
    const maxScore          = Math.max(counts.red, counts.green, counts.white, counts.blue);
    const leadingTeams      = Object.keys(counts).filter(color => counts[color] === maxScore && maxScore > 0);
    const scoreboard        = document.querySelector('.scoreboard');
    const scoreBoxes        = Array.from(document.querySelectorAll('.score-box'));

    scoreBoxes.forEach(box => {
        const color = ['red', 'green', 'white', 'blue'].find(c => box.classList.contains(`team-${c}`));

        if (color) {
            box.querySelector('.score-num').innerText = counts[color];
            box.dataset.score = counts[color];
        }
    });

    scoreBoxes.sort((a, b) => parseInt(b.dataset.score) - parseInt(a.dataset.score)).forEach(box => scoreboard.appendChild(box));

    if (isGameFinished) {
        const ranks         = ['1st',       '2nd',      '3rd',      '4th'];
        const rankClasses   = ['rank-1st',  'rank-2nd', 'rank-3rd', 'rank-4th'];
        const sortedBoxes   = Array.from(document.querySelectorAll('.score-box'));

        sortedBoxes.forEach((box, index) => {
            const badge = box.querySelector('.flip-status');

            if (badge) {
                badge.classList.remove('available', 'locked', 'used', 'rank-1st', 'rank-2nd', 'rank-3rd', 'rank-4th');
                badge.innerText = ranks[index];
                badge.classList.add(rankClasses[index]);
            }
        });
    } else {
        scoreBoxes.forEach(box => {
            const color = ['red', 'green', 'white', 'blue'].find(c => box.classList.contains(`team-${c}`));

            if (color) {
                const badge = box.querySelector('.flip-status');

                if (badge) {
                    badge.classList.remove('available', 'locked', 'used', 'rank-1st', 'rank-2nd', 'rank-3rd', 'rank-4th');

                    const hasFlipUsed   = hasFlippedFilled[color];
                    const isLeading     = leadingTeams.includes(color);

                    if (!isFlipPhaseActive) {
                        badge.innerText = 'Wait';
                        badge.classList.add('locked');
                    } else if (hasFlipUsed) {
                        badge.innerText = 'Used';
                        badge.classList.add('used');
                    } else if (isLeading) {
                        badge.innerText = 'Lead';
                        badge.classList.add('locked');
                    } else {
                        badge.innerText = 'Ready';
                        badge.classList.add('available');
                    }
                }
            }
        });
    }
}

function renderAndScore() {
    renderBoard         ();
    updateScoreboard    ();
}

createBoard();