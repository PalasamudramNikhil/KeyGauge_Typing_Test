// Key Gauge - Interactive Typing Platform
// Complete JavaScript functionality

class KeyGauge {
    constructor() {
        this.currentSection = 'typing-test';
        this.theme = localStorage.getItem('theme') || 'light';
        this.isTestActive = false;
        this.testStartTime = null;
        this.testTimer = null;
        this.currentText = '';
        this.userInput = '';
        this.gameData = {
            score: 0,
            level: 1,
            lives: 3,
            timeLeft: 60,
            currentWord: '',
            words: ['HELLO', 'WORLD', 'TYPE', 'FAST', 'SPEED', 'SKILL', 'PRACTICE', 'ACCURACY']
        };
        
        this.init();
    }

    init() {
        this.initializeTheme();
        this.bindEvents();
        this.generateTestText();
        this.showSection('typing-test');
        this.loadPracticeTexts();
    }

    initializeTheme() {
        document.documentElement.setAttribute('data-theme', this.theme);
        const themeIcon = document.querySelector('.theme-icon');
        if (themeIcon) {
            themeIcon.textContent = this.theme === 'dark' ? '☀️' : '🌙';
        }
    }

    bindEvents() {
        // Theme toggle
        const themeToggle = document.getElementById('themeToggle');
        if (themeToggle) {
            themeToggle.addEventListener('click', () => this.toggleTheme());
        }

        // Mobile menu toggle
        const mobileToggle = document.getElementById('mobileMenuToggle');
        const sidebar = document.getElementById('sidebar');
        if (mobileToggle && sidebar) {
            mobileToggle.addEventListener('click', () => {
                sidebar.classList.toggle('open');
                mobileToggle.classList.toggle('active');
            });
        }

        // Navigation buttons
        const navButtons = document.querySelectorAll('.nav-btn');
        navButtons.forEach(btn => {
            btn.addEventListener('click', (e) => {
                const section = e.currentTarget.getAttribute('data-section');
                this.showSection(section);
                
                // Close mobile menu if open
                if (sidebar) sidebar.classList.remove('open');
                if (mobileToggle) mobileToggle.classList.remove('active');
            });
        });

        // Typing test events
        this.bindTypingTestEvents();
        
        // Practice events
        this.bindPracticeEvents();
        
        // Lesson events
        this.bindLessonEvents();
        
        // Tricky keys events
        this.bindTrickyKeysEvents();
        
        // Benchmark events
        this.bindBenchmarkEvents();
        
        // Games events
        this.bindGamesEvents();
    }

    toggleTheme() {
        this.theme = this.theme === 'dark' ? 'light' : 'dark';
        document.documentElement.setAttribute('data-theme', this.theme);
        localStorage.setItem('theme', this.theme);
        
        const themeIcon = document.querySelector('.theme-icon');
        if (themeIcon) {
            themeIcon.textContent = this.theme === 'dark' ? '☀️' : '🌙';
        }
    }

    showSection(sectionId) {
        // Hide all sections
        const sections = document.querySelectorAll('.content-section');
        sections.forEach(section => section.classList.remove('active'));
        
        // Show target section
        const targetSection = document.getElementById(sectionId);
        if (targetSection) {
            targetSection.classList.add('active');
        }
        
        // Update navigation
        const navButtons = document.querySelectorAll('.nav-btn');
        navButtons.forEach(btn => {
            btn.classList.remove('active');
            if (btn.getAttribute('data-section') === sectionId) {
                btn.classList.add('active');
            }
        });
        
        this.currentSection = sectionId;
        
        // Initialize section-specific functionality
        if (sectionId === 'typing-benchmark') {
            this.initializeBenchmarkChart();
        }
    }

    // TYPING TEST FUNCTIONALITY
    bindTypingTestEvents() {
        const startBtn = document.getElementById('startTest');
        const resetBtn = document.getElementById('resetTest');
        const typingInput = document.getElementById('typingInput');
        const durationSelect = document.getElementById('testDuration');
        const difficultySelect = document.getElementById('testDifficulty');

        if (startBtn) {
            startBtn.addEventListener('click', () => this.startTypingTest());
        }

        if (resetBtn) {
            resetBtn.addEventListener('click', () => this.resetTypingTest());
        }

        if (typingInput) {
            typingInput.addEventListener('input', (e) => this.handleTypingInput(e));
            typingInput.addEventListener('focus', () => {
                if (!this.isTestActive) {
                    this.startTypingTest();
                }
            });
        }

        if (durationSelect) {
            durationSelect.addEventListener('change', () => {
                if (!this.isTestActive) {
                    this.resetTypingTest();
                }
            });
        }

        if (difficultySelect) {
            difficultySelect.addEventListener('change', () => {
                if (!this.isTestActive) {
                    this.generateTestText();
                    this.resetTypingTest();
                }
            });
        }
    }

    generateTestText() {
        const difficulty = document.getElementById('testDifficulty')?.value || 'medium';
        const texts = {
            easy: [
                'The quick brown fox jumps over the lazy dog. This is a simple sentence with common words that helps practice basic typing skills.',
                'I love to read books and learn new things every day. Reading helps expand our knowledge and improves our vocabulary significantly.',
                'The sun is bright and the sky is blue today. It is a perfect day to go outside and enjoy the beautiful weather with friends.'
            ],
            medium: [
                'Technology has revolutionized the way we communicate and interact with each other in modern society. Digital platforms enable global connectivity.',
                'The complexity of artificial intelligence continues to grow, challenging our understanding of machine learning and computational thinking processes.',
                'Sustainable development requires balancing economic growth with environmental protection to ensure future generations inherit a healthy planet.'
            ],
            hard: [
                'Pneumonoultramicroscopicsilicovolcanoconiosisisa is an extraordinarily long word that challenges even experienced typists with its complex structure.',
                'The serendipitous concatenation of fortuitous circumstances precipitated an unprecedented paradigm shift in contemporary analytical methodologies.',
                'Quantum entanglement phenomena demonstrate the intrinsic interconnectedness of subatomic particles across vast distances in space-time continuum.'
            ]
        };

        const textArray = texts[difficulty] || texts.medium;
        this.currentText = textArray[Math.floor(Math.random() * textArray.length)];
        this.displayText();
    }

    displayText() {
        const textDisplay = document.getElementById('textDisplay');
        if (textDisplay) {
            textDisplay.innerHTML = this.currentText.split('').map((char, index) => 
                `<span class="char" data-index="${index}">${char}</span>`
            ).join('');
        }
    }

    startTypingTest() {
        if (this.isTestActive) return;
        
        this.isTestActive = true;
        this.testStartTime = Date.now();
        const duration = parseInt(document.getElementById('testDuration')?.value || '60');
        
        const typingInput = document.getElementById('typingInput');
        if (typingInput) {
            typingInput.disabled = false;
            typingInput.focus();
        }

        const startBtn = document.getElementById('startTest');
        if (startBtn) {
            startBtn.style.display = 'none';
        }

        this.updateTimer(duration);
        this.testTimer = setInterval(() => {
            duration--;
            this.updateTimer(duration);
            
            if (duration <= 0) {
                this.endTypingTest();
            }
        }, 1000);
    }

    handleTypingInput(e) {
        if (!this.isTestActive) return;
        
        this.userInput = e.target.value;
        this.updateTextHighlighting();
        this.updateStats();
    }

    updateTextHighlighting() {
        const chars = document.querySelectorAll('#textDisplay .char');
        chars.forEach((char, index) => {
            char.className = 'char';
            
            if (index < this.userInput.length) {
                if (this.userInput[index] === this.currentText[index]) {
                    char.classList.add('char-correct');
                } else {
                    char.classList.add('char-error');
                }
            } else if (index === this.userInput.length) {
                char.classList.add('char-current');
            }
        });
    }

    updateStats() {
        const timeElapsed = (Date.now() - this.testStartTime) / 1000;
        const words = this.userInput.trim().split(' ').length;
        const wpm = Math.round((words / timeElapsed) * 60) || 0;
        
        let correctChars = 0;
        let totalChars = this.userInput.length;
        
        for (let i = 0; i < Math.min(this.userInput.length, this.currentText.length); i++) {
            if (this.userInput[i] === this.currentText[i]) {
                correctChars++;
            }
        }
        
        const accuracy = totalChars > 0 ? Math.round((correctChars / totalChars) * 100) : 100;
        const errors = totalChars - correctChars;
        
        document.getElementById('wpmValue').textContent = wpm;
        document.getElementById('accuracyValue').textContent = `${accuracy}%`;
        document.getElementById('errorsValue').textContent = errors;
    }

    updateTimer(timeLeft) {
        const totalTime = parseInt(document.getElementById('testDuration')?.value || '60');
        const progress = ((totalTime - timeLeft) / totalTime) * 100;
        
        document.getElementById('timeLeft').textContent = timeLeft;
        document.getElementById('timeProgress').style.width = `${progress}%`;
    }

    endTypingTest() {
        this.isTestActive = false;
        clearInterval(this.testTimer);
        
        const typingInput = document.getElementById('typingInput');
        if (typingInput) {
            typingInput.disabled = true;
        }
        
        this.showTestResults();
    }

    showTestResults() {
        const timeElapsed = (Date.now() - this.testStartTime) / 1000;
        const words = this.userInput.trim().split(' ').length;
        const wpm = Math.round((words / timeElapsed) * 60) || 0;
        
        let correctChars = 0;
        let totalChars = this.userInput.length;
        
        for (let i = 0; i < Math.min(this.userInput.length, this.currentText.length); i++) {
            if (this.userInput[i] === this.currentText[i]) {
                correctChars++;
            }
        }
        
        const accuracy = totalChars > 0 ? Math.round((correctChars / totalChars) * 100) : 100;
        const errors = totalChars - correctChars;
        const netSpeed = Math.max(0, wpm - errors);
        
        document.getElementById('finalWPM').textContent = wpm;
        document.getElementById('finalAccuracy').textContent = `${accuracy}%`;
        document.getElementById('finalErrors').textContent = errors;
        document.getElementById('netSpeed').textContent = netSpeed;
        
        document.getElementById('testResults').classList.remove('hidden');
    }

    resetTypingTest() {
        this.isTestActive = false;
        clearInterval(this.testTimer);
        
        const typingInput = document.getElementById('typingInput');
        if (typingInput) {
            typingInput.value = '';
            typingInput.disabled = false;
        }
        
        const startBtn = document.getElementById('startTest');
        if (startBtn) {
            startBtn.style.display = 'inline-flex';
        }
        
        this.userInput = '';
        this.generateTestText();
        
        const duration = parseInt(document.getElementById('testDuration')?.value || '60');
        this.updateTimer(duration);
        
        document.getElementById('wpmValue').textContent = '0';
        document.getElementById('accuracyValue').textContent = '100%';
        document.getElementById('errorsValue').textContent = '0';
        document.getElementById('testResults').classList.add('hidden');
    }

    // PRACTICE FUNCTIONALITY
    bindPracticeEvents() {
        const practiceInput = document.getElementById('practiceInput');
        const newTextBtn = document.getElementById('newPracticeText');
        const practiceType = document.getElementById('practiceType');

        if (practiceInput) {
            practiceInput.addEventListener('input', (e) => this.handlePracticeInput(e));
        }

        if (newTextBtn) {
            newTextBtn.addEventListener('click', () => this.loadNewPracticeText());
        }

        if (practiceType) {
            practiceType.addEventListener('change', () => this.loadNewPracticeText());
        }
    }

    loadPracticeTexts() {
        this.practiceTexts = {
            quotes: [
                "The only way to do great work is to love what you do. - Steve Jobs",
                "Innovation distinguishes between a leader and a follower. - Steve Jobs",
                "Life is what happens to you while you're busy making other plans. - John Lennon",
                "The future belongs to those who believe in the beauty of their dreams. - Eleanor Roosevelt"
            ],
            paragraphs: [
                "The art of writing is the art of discovering what you believe. Writing is not just about putting words on paper; it's about finding your voice and expressing your thoughts clearly and effectively.",
                "Technology continues to reshape our world in ways we never imagined. From artificial intelligence to renewable energy, innovation drives progress and creates new opportunities for growth.",
                "Education is the most powerful weapon which you can use to change the world. It opens minds, builds bridges between cultures, and creates the foundation for a better future."
            ],
            technical: [
                "function calculateTypingSpeed(words, timeInMinutes) { return Math.round(words / timeInMinutes); }",
                "SELECT * FROM users WHERE typing_speed > 50 ORDER BY accuracy DESC LIMIT 10;",
                "const apiResponse = await fetch('/api/typing-test', { method: 'POST', headers: { 'Content-Type': 'application/json' } });"
            ],
            numbers: [
                "Invoice #12345: $1,234.67 - Due: 12/31/2023 - Account: 987-654-3210",
                "Temperature: 72.5°F, Humidity: 45%, Pressure: 30.15 inHg, Wind: 15 mph NE",
                "Coordinates: 40.7589° N, 73.9851° W - Elevation: 154 ft - ZIP: 10001"
            ]
        };
        
        this.loadNewPracticeText();
    }

    loadNewPracticeText() {
        const type = document.getElementById('practiceType')?.value || 'quotes';
        const texts = this.practiceTexts[type];
        const randomText = texts[Math.floor(Math.random() * texts.length)];
        
        const practiceTextElement = document.getElementById('practiceText');
        if (practiceTextElement) {
            practiceTextElement.textContent = randomText;
        }
        
        // Reset input
        const practiceInput = document.getElementById('practiceInput');
        if (practiceInput) {
            practiceInput.value = '';
        }
        
        this.updatePracticeStats('', randomText);
    }

    handlePracticeInput(e) {
        const input = e.target.value;
        const targetText = document.getElementById('practiceText').textContent;
        this.updatePracticeStats(input, targetText);
    }

    updatePracticeStats(input, targetText) {
        const progress = Math.min((input.length / targetText.length) * 100, 100);
        
        let correctChars = 0;
        for (let i = 0; i < input.length; i++) {
            if (input[i] === targetText[i]) {
                correctChars++;
            }
        }
        
        const accuracy = input.length > 0 ? Math.round((correctChars / input.length) * 100) : 100;
        const words = input.trim().split(' ').filter(word => word.length > 0).length;
        const wpm = Math.round(words * 2); // Rough estimate
        
        document.getElementById('practiceProgress').style.width = `${progress}%`;
        document.getElementById('practicePercentage').textContent = `${Math.round(progress)}%`;
        document.getElementById('practiceWPM').textContent = wpm;
        document.getElementById('practiceAccuracy').textContent = `${accuracy}%`;
    }

    // LESSONS FUNCTIONALITY
    bindLessonEvents() {
        const lessonCards = document.querySelectorAll('.lesson-card');
        const closeLessonBtn = document.getElementById('closeLessonBtn');
        const lessonInput = document.getElementById('lessonInput');

        lessonCards.forEach(card => {
            card.addEventListener('click', (e) => {
                const lessonNumber = e.currentTarget.getAttribute('data-lesson');
                this.startLesson(lessonNumber);
            });
        });

        if (closeLessonBtn) {
            closeLessonBtn.addEventListener('click', () => this.closeLesson());
        }

        if (lessonInput) {
            lessonInput.addEventListener('input', (e) => this.handleLessonInput(e));
        }
    }

    startLesson(lessonNumber) {
        const lessons = {
            '1': {
                title: 'Home Row Keys - ASDF JKL;',
                text: 'asdf jkl; asdf jkl; fd sa jk l; fd sa jk l; ask flak; ask flak; sad flask; sad flask;'
            },
            '2': {
                title: 'Top Row Keys - QWERTY UIOP',
                text: 'qwerty uiop qwerty uiop qw er ty ui op qw er ty ui op quiet weather; quiet weather;'
            },
            '3': {
                title: 'Bottom Row Keys - ZXCV BNM',
                text: 'zxcv bnm zxcv bnm zx cv bn m zx cv bn m zebra mix; zebra mix; back venom; back venom;'
            },
            '4': {
                title: 'Numbers & Symbols - 1234567890',
                text: '1234567890 1234567890 12 34 56 78 90 12 34 56 78 90 phone: 555-0123; phone: 555-0123;'
            },
            '5': {
                title: 'Advanced Punctuation',
                text: '!@#$%^&*() !@#$%^&*() email@domain.com email@domain.com "Hello, World!" "Hello, World!"'
            },
            '6': {
                title: 'Speed Building Exercise',
                text: 'The quick brown fox jumps over the lazy dog. Pack my box with five dozen liquor jugs.'
            }
        };

        const lesson = lessons[lessonNumber];
        if (lesson) {
            document.getElementById('lessonTitle').textContent = lesson.title;
            document.getElementById('lessonText').textContent = lesson.text;
            document.getElementById('lessonInput').value = '';
            
            document.querySelector('.lessons-grid').style.display = 'none';
            document.getElementById('lessonContent').classList.remove('hidden');
        }
    }

    closeLesson() {
        document.querySelector('.lessons-grid').style.display = 'grid';
        document.getElementById('lessonContent').classList.add('hidden');
    }

    handleLessonInput(e) {
        const input = e.target.value;
        const targetText = document.getElementById('lessonText').textContent;
        
        let correctChars = 0;
        for (let i = 0; i < input.length; i++) {
            if (input[i] === targetText[i]) {
                correctChars++;
            }
        }
        
        const accuracy = input.length > 0 ? Math.round((correctChars / input.length) * 100) : 100;
        const words = input.trim().split(' ').filter(word => word.length > 0).length;
        const wpm = Math.round(words * 3); // Rough estimate
        
        document.getElementById('lessonAccuracy').textContent = `${accuracy}%`;
        document.getElementById('lessonSpeed').textContent = `${wpm} WPM`;
    }

    // TRICKY KEYS FUNCTIONALITY
    bindTrickyKeysEvents() {
        const categoryBtns = document.querySelectorAll('.key-category-btn');
        const trickyInput = document.getElementById('trickyInput');

        categoryBtns.forEach(btn => {
            btn.addEventListener('click', (e) => {
                const category = e.currentTarget.getAttribute('data-category');
                this.loadTrickyKeysCategory(category);
                
                categoryBtns.forEach(b => b.classList.remove('active'));
                e.currentTarget.classList.add('active');
            });
        });

        if (trickyInput) {
            trickyInput.addEventListener('input', (e) => this.handleTrickyKeysInput(e));
        }
    }

    loadTrickyKeysCategory(category) {
        const categories = {
            common: {
                keys: ['Q', 'P', 'Z', ';'],
                sequence: 'QP QP QP ZZ ZZ ;; ;; QZ QZ PQ PQ',
                instruction: 'Practice these commonly missed keys. Focus on accuracy over speed.'
            },
            numbers: {
                keys: ['1', '2', '9', '0'],
                sequence: '12 90 12 90 19 20 19 20 1029 1029',
                instruction: 'Master number row typing. Use proper finger placement.'
            },
            symbols: {
                keys: ['!', '@', '#', '$'],
                sequence: '!@ #$ !@ #$ !#@ $#@ !@#$ !@#$',
                instruction: 'Practice symbols with shift key combinations.'
            },
            combinations: {
                keys: ['TH', 'ER', 'IN', 'ON'],
                sequence: 'THE ERR INN ONN THERE INNER ONION',
                instruction: 'Practice common letter combinations and digraphs.'
            }
        };

        const categoryData = categories[category];
        if (categoryData) {
            const targetKeys = document.getElementById('targetKeys');
            const practiceSequence = document.getElementById('practiceSequence');
            const keyInstruction = document.getElementById('keyInstruction');
            const trickyInput = document.getElementById('trickyInput');

            if (targetKeys) {
                targetKeys.innerHTML = categoryData.keys.map(key => 
                    `<span class="key-highlight">${key}</span>`
                ).join('');
            }

            if (practiceSequence) {
                practiceSequence.textContent = categoryData.sequence;
            }

            if (keyInstruction) {
                keyInstruction.textContent = categoryData.instruction;
            }

            if (trickyInput) {
                trickyInput.value = '';
            }

            this.updateTrickyKeysStats('', categoryData.sequence);
        }
    }

    handleTrickyKeysInput(e) {
        const input = e.target.value;
        const targetSequence = document.getElementById('practiceSequence').textContent;
        this.updateTrickyKeysStats(input, targetSequence);
    }

    updateTrickyKeysStats(input, targetSequence) {
        let correctChars = 0;
        for (let i = 0; i < input.length; i++) {
            if (input[i] === targetSequence[i]) {
                correctChars++;
            }
        }

        const accuracy = input.length > 0 ? Math.round((correctChars / input.length) * 100) : 100;
        const errors = input.length - correctChars;
        const attempts = Math.floor(input.length / 10) + 1;
        const successRate = attempts > 0 ? Math.round((correctChars / (attempts * 10)) * 100) : 0;

        document.getElementById('trickyAccuracy').textContent = `${accuracy}%`;
        document.getElementById('trickyAttempts').textContent = attempts;
        document.getElementById('trickyErrors').textContent = errors;
        document.getElementById('trickySuccessRate').textContent = `${successRate}%`;
    }

    // BENCHMARK FUNCTIONALITY
    bindBenchmarkEvents() {
        const testBtns = document.querySelectorAll('.test-btn');

        testBtns.forEach(btn => {
            btn.addEventListener('click', (e) => {
                const testType = e.currentTarget.getAttribute('data-test');
                this.startBenchmarkTest(testType);
            });
        });
    }

    initializeBenchmarkChart() {
        const canvas = document.getElementById('progressChart');
        if (canvas && canvas.getContext) {
            const ctx = canvas.getContext('2d');
            
            // Simple chart drawing
            ctx.clearRect(0, 0, canvas.width, canvas.height);
            ctx.strokeStyle = '#2D5A5A';
            ctx.lineWidth = 2;
            
            // Draw chart background
            ctx.fillStyle = '#f8f9fa';
            ctx.fillRect(0, 0, canvas.width, canvas.height);
            
            // Draw sample progress line
            ctx.beginPath();
            ctx.moveTo(20, 160);
            ctx.lineTo(60, 140);
            ctx.lineTo(100, 120);
            ctx.lineTo(140, 100);
            ctx.lineTo(180, 80);
            ctx.lineTo(220, 70);
            ctx.lineTo(260, 60);
            ctx.stroke();
            
            // Add chart text
            ctx.fillStyle = '#6C757D';
            ctx.font = '12px Inter';
            ctx.fillText('WPM Progress Over Time', 10, 20);
        }
    }

    startBenchmarkTest(testType) {
        alert(`Starting ${testType} benchmark test...`);
        // In a real implementation, this would start the specific test type
    }

    // GAMES FUNCTIONALITY
    bindGamesEvents() {
        const playBtns = document.querySelectorAll('.play-btn');
        const exitGameBtn = document.getElementById('exitGame');
        const pauseGameBtn = document.getElementById('pauseGame');
        const playAgainBtn = document.getElementById('playAgain');
        const gameInput = document.getElementById('gameInput');

        playBtns.forEach(btn => {
            btn.addEventListener('click', (e) => {
                const gameCard = e.currentTarget.closest('.game-card');
                const gameType = gameCard.getAttribute('data-game');
                this.startGame(gameType);
            });
        });

        if (exitGameBtn) {
            exitGameBtn.addEventListener('click', () => this.exitGame());
        }

        if (pauseGameBtn) {
            pauseGameBtn.addEventListener('click', () => this.pauseGame());
        }

        if (playAgainBtn) {
            playAgainBtn.addEventListener('click', () => this.restartCurrentGame());
        }

        if (gameInput) {
            gameInput.addEventListener('input', (e) => this.handleGameInput(e));
            gameInput.addEventListener('keypress', (e) => {
                if (e.key === 'Enter') {
                    this.checkGameAnswer();
                }
            });
        }
    }

    startGame(gameType) {
        const gameNames = {
            'word-rush': 'Word Rush',
            'typing-race': 'Typing Race',
            'zombie-type': 'Zombie Type',
            'letter-fall': 'Letter Fall'
        };

        document.querySelector('.games-grid').style.display = 'none';
        document.getElementById('gamePlayArea').classList.remove('hidden');
        document.getElementById('currentGameTitle').textContent = gameNames[gameType] || 'Game';
        
        this.currentGame = gameType;
        this.initializeGameData();
        this.startGameLoop();
    }

    initializeGameData() {
        this.gameData = {
            score: 0,
            level: 1,
            lives: 3,
            timeLeft: 60,
            currentWord: '',
            isActive: true,
            isPaused: false
        };
        
        this.updateGameDisplay();
        this.generateNewWord();
    }

    startGameLoop() {
        this.gameLoop = setInterval(() => {
            if (!this.gameData.isActive || this.gameData.isPaused) return;
            
            this.gameData.timeLeft--;
            this.updateGameDisplay();
            
            if (this.gameData.timeLeft <= 0) {
                this.endGame();
            }
        }, 1000);
    }

    generateNewWord() {
        const words = ['SPEED', 'TYPE', 'FAST', 'SKILL', 'QUICK', 'POWER', 'FOCUS', 'SHARP'];
        this.gameData.currentWord = words[Math.floor(Math.random() * words.length)];
        
        const gameWord = document.getElementById('gameWord');
        const gameInput = document.getElementById('gameInput');
        
        if (gameWord) gameWord.textContent = this.gameData.currentWord;
        if (gameInput) {
            gameInput.value = '';
            gameInput.focus();
        }
    }

    handleGameInput(e) {
        const input = e.target.value.toUpperCase();
        const gameWord = document.getElementById('gameWord');
        
        if (gameWord) {
            // Highlight correct/incorrect characters
            const wordSpans = this.gameData.currentWord.split('').map((char, index) => {
                let className = '';
                if (index < input.length) {
                    className = input[index] === char ? 'char-correct' : 'char-error';
                }
                return `<span class="${className}">${char}</span>`;
            }).join('');
            
            gameWord.innerHTML = wordSpans;
        }
    }

    checkGameAnswer() {
        const gameInput = document.getElementById('gameInput');
        if (!gameInput) return;
        
        const input = gameInput.value.toUpperCase();
        
        if (input === this.gameData.currentWord) {
            this.gameData.score += 100 * this.gameData.level;
            this.generateNewWord();
        } else {
            this.gameData.lives--;
            if (this.gameData.lives <= 0) {
                this.endGame();
                return;
            }
        }
        
        this.updateGameDisplay();
    }

    updateGameDisplay() {
        document.getElementById('gameScore').textContent = this.gameData.score;
        document.getElementById('gameLevel').textContent = this.gameData.level;
        document.getElementById('gameLives').textContent = this.gameData.lives;
        document.getElementById('gameTime').textContent = this.gameData.timeLeft;
    }

    pauseGame() {
        this.gameData.isPaused = !this.gameData.isPaused;
        const pauseBtn = document.getElementById('pauseGame');
        if (pauseBtn) {
            pauseBtn.textContent = this.gameData.isPaused ? 'Resume' : 'Pause';
        }
    }

    endGame() {
        this.gameData.isActive = false;
        clearInterval(this.gameLoop);
        
        document.getElementById('finalGameScore').textContent = this.gameData.score;
        document.getElementById('gameArea').style.display = 'none';
        document.getElementById('gameResults').classList.remove('hidden');
    }

    restartCurrentGame() {
        document.getElementById('gameArea').style.display = 'block';
        document.getElementById('gameResults').classList.add('hidden');
        this.initializeGameData();
        this.startGameLoop();
    }

    exitGame() {
        this.gameData.isActive = false;
        clearInterval(this.gameLoop);
        
        document.querySelector('.games-grid').style.display = 'grid';
        document.getElementById('gamePlayArea').classList.add('hidden');
        document.getElementById('gameArea').style.display = 'block';
        document.getElementById('gameResults').classList.add('hidden');
    }
}

// Initialize the application when the page loads
document.addEventListener('DOMContentLoaded', () => {
    new KeyGauge();
});

// Handle window resize for responsive adjustments
window.addEventListener('resize', () => {
    const sidebar = document.getElementById('sidebar');
    const mobileToggle = document.getElementById('mobileMenuToggle');
    
    if (window.innerWidth > 768) {
        if (sidebar) sidebar.classList.remove('open');
        if (mobileToggle) mobileToggle.classList.remove('active');
    }
});