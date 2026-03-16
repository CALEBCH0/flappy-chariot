class CutsceneManager {
    constructor() {
        this.currentCutscene = null;
        this.currentDialogueIndex = 0;
        this.onComplete = null;

        this.prologueDialogues = [
            {
                speaker: "Narrator",
                text: "Among the children of men there lived a boy named Phaethon, whose birth was often mocked. The other youths laughed at his claims, saying he was no son of the radiant god of the sun.",
                isNarrative: true
            },
            {
                speaker: "Narrator",
                text: "Ashamed and troubled, Phaethon returned to his mother and demanded the truth of his origin. She swore by the light of heaven that his father was none other than Phoebus, lord of the blazing chariot that carries the sun across the sky.",
                isNarrative: true
            },
            {
                speaker: "Narrator",
                text: "Yet words alone could not silence the doubts that haunted him. Burning with the need to prove his birthright, Phaethon set out across distant lands to find the golden palace of Phoebus at the edge of the rising sun.",
                isNarrative: true
            },
            {
                speaker: "Narrator",
                text: "There, he would seek the proof that none could deny.",
                isNarrative: true
            },
            {
                speaker: "Phaethon",
                text: "Phoebus, my father, give me proof that verifies to all that I'm your child. Release my mind from this uncertainty!"
            },
            {
                speaker: "Phoebus",
                text: "You're worthy to be mine, and your mother has told you your true birth. To quell your doubt, ask for some gift that you can take from me."
            },
            {
                speaker: "Phaethon",
                text: "Then give me a sign no one can deny. Let me take the reins of your chariot today and drive the horses of the sun across the heavens."
            },
            {
                speaker: "Phoebus",
                text: "I wish I could ungive that pledge. Even the king of vast Olympus, who hurls fierce lightning in his awful hand, cannot drive the sun chariot through the path."
            },
            {
                speaker: "Phoebus",
                text: "It's not an honour, Phaethon, but torment - you seek torment, not a gift!"
            },
            {
                speaker: "Phaethon",
                text: "Father, your warnings do not turn me aside. My heart burns for the chariot. Grant me the reins, and I will prove myself worthy."
            },
            {
                speaker: "Narrator",
                text: "Reluctantly, Phoebus takes Phaethon to the sun chariot..."
            }
        ];

        this.badEndingDialogues = [
            {
                speaker: "Zeus",
                text: "See how the earth withers beneath that reckless path. The fields burn, the seas boil, and all creation stands on the brink of ruin. I cannot allow the world to perish."
            }
        ];

        this.goodEndingDialogues = [
            {
                speaker: "Phaethon",
                text: "Father, I have followed the course you showed me. The chariot has crossed the heavens, and I have completed the path. I have proven my worth!"
            },
            {
                speaker: "Phoebus",
                text: "My son, my heart trembled as you rode the sky. Yet you have held the sacred course. Now none shall doubt that the blood of the sun runs in your veins."
            },
            {
                speaker: "Narrator",
                text: "And so the chariot returned to its golden hall, and the name of Phaethon was honored among gods and mortals alike."
            }
        ];
    }

    startPrologue(onComplete) {
        this.currentCutscene = 'prologue';
        this.currentDialogueIndex = 0;
        this.onComplete = onComplete;

        document.getElementById('cutscene-overlay').classList.remove('hidden');
        // Clear any existing background classes
        document.getElementById('cutscene-overlay').classList.remove('good-ending-background');
        // Don't add prologue-background initially - let showCurrentDialogue handle it
        document.getElementById('dialogue-box').classList.add('hidden');
        document.getElementById('bottom-dialogue-box').classList.remove('hidden');
        document.getElementById('bottom-skip-button').classList.remove('hidden');
        document.getElementById('epilogue-tombstone').classList.add('hidden');
        document.getElementById('good-ending-victory').classList.add('hidden');

        this.showCurrentDialogue();
    }

    startEpilogue(onComplete) {
        this.currentCutscene = 'epilogue';
        this.onComplete = onComplete;

        document.getElementById('cutscene-overlay').classList.remove('hidden');
        document.getElementById('cutscene-overlay').classList.remove('prologue-background');
        document.getElementById('cutscene-overlay').classList.remove('crying-background');
        document.getElementById('cutscene-overlay').classList.remove('good-ending-background');
        document.getElementById('dialogue-box').classList.add('hidden');
        document.getElementById('epilogue-tombstone').classList.add('hidden');
        document.getElementById('good-ending-victory').classList.add('hidden');

        // Play thunder effect (visual)
        this.playThunderEffect();

        // Show tombstone after 3 second delay
        setTimeout(() => {
            document.getElementById('epilogue-tombstone').classList.remove('hidden');
        }, 3000);
    }

    startEpilogueDirectly(onComplete) {
        this.currentCutscene = 'epilogue';
        this.onComplete = onComplete;

        document.getElementById('cutscene-overlay').classList.remove('hidden');
        document.getElementById('cutscene-overlay').classList.remove('prologue-background');
        document.getElementById('cutscene-overlay').classList.remove('crying-background');
        document.getElementById('cutscene-overlay').classList.remove('good-ending-background');
        document.getElementById('dialogue-box').classList.add('hidden');
        document.getElementById('bad-ending-dialogue-box').classList.add('hidden');
        document.getElementById('epilogue-tombstone').classList.add('hidden');
        document.getElementById('good-ending-victory').classList.add('hidden');

        // Show tombstone immediately without thunder effects
        document.getElementById('epilogue-tombstone').classList.remove('hidden');
    }

    playThunderEffect() {
        const canvas = game.canvas;
        const ctx = game.ctx;

        // Flash effect
        let flashCount = 0;
        const flashInterval = setInterval(() => {
            if (flashCount % 2 === 0) {
                ctx.fillStyle = 'white';
                ctx.fillRect(0, 0, canvas.width, canvas.height);
            } else {
                // Show falling chariot
                this.renderFallingChariot(ctx);
            }

            flashCount++;
            if (flashCount > 6) {
                clearInterval(flashInterval);
                // Final render of the falling chariot
                this.renderFallingChariot(ctx);
            }
        }, 200);
    }

    renderFallingChariot(ctx) {
        const canvas = game.canvas;

        // Dark stormy sky
        const gradient = ctx.createLinearGradient(0, 0, 0, canvas.height);
        gradient.addColorStop(0, '#2C3E50');
        gradient.addColorStop(0.7, '#34495E');
        gradient.addColorStop(1, '#1ABC9C');

        ctx.fillStyle = gradient;
        ctx.fillRect(0, 0, canvas.width, canvas.height);

        // Lightning bolt
        ctx.strokeStyle = '#FFFF00';
        ctx.lineWidth = 4;
        ctx.beginPath();
        ctx.moveTo(canvas.width / 2 - 20, 0);
        ctx.lineTo(canvas.width / 2 - 10, canvas.height / 3);
        ctx.lineTo(canvas.width / 2 + 10, canvas.height / 3);
        ctx.lineTo(canvas.width / 2, canvas.height / 2);
        ctx.stroke();

        // Falling chariot (small, like a shooting star)
        ctx.fillStyle = '#FF6B6B';
        ctx.beginPath();
        ctx.arc(canvas.width / 2 + 50, canvas.height / 2 + 50, 8, 0, Math.PI * 2);
        ctx.fill();

        // Fire trail
        ctx.fillStyle = '#FF8C00';
        ctx.beginPath();
        ctx.arc(canvas.width / 2 + 40, canvas.height / 2 + 40, 6, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = '#FFD700';
        ctx.beginPath();
        ctx.arc(canvas.width / 2 + 30, canvas.height / 2 + 30, 4, 0, Math.PI * 2);
        ctx.fill();
    }

    showCurrentDialogue() {
        if (this.currentCutscene !== 'prologue') return;

        const dialogue = this.prologueDialogues[this.currentDialogueIndex];
        if (!dialogue) {
            this.completeCutscene();
            return;
        }

        // Handle narrative sections with crying background vs throne room scenes
        const overlay = document.getElementById('cutscene-overlay');
        if (dialogue.isNarrative) {
            // All narrative sections use crying background
            overlay.classList.remove('prologue-background');
            overlay.classList.add('crying-background');
        } else {
            // Throne room background for dialogue
            overlay.classList.remove('crying-background');
            overlay.classList.add('prologue-background');
        }

        document.getElementById('bottom-speaker-name').textContent = dialogue.speaker;
        document.getElementById('bottom-dialogue-text').textContent = dialogue.text;

        // Color coding for speakers
        const speakerElement = document.getElementById('bottom-speaker-name');
        switch (dialogue.speaker) {
            case 'Phoebus':
                speakerElement.style.color = '#FFD700'; // Gold
                break;
            case 'Phaethon':
                speakerElement.style.color = '#FF6B6B'; // Red
                break;
            case 'Narrator':
                speakerElement.style.color = '#87CEEB'; // Light blue
                break;
        }
    }

    nextDialogue() {
        console.log('nextDialogue called, currentCutscene:', this.currentCutscene, 'dialogueIndex:', this.currentDialogueIndex);
        if (this.currentCutscene === 'prologue') {
            this.currentDialogueIndex++;
            this.showCurrentDialogue();
        } else if (this.currentCutscene === 'bad-ending') {
            this.currentDialogueIndex++;
            this.showCurrentBadEndingDialogue();
        } else if (this.currentCutscene === 'good-ending') {
            this.currentDialogueIndex++;
            this.showCurrentGoodEndingDialogue();
        } else if (this.currentCutscene === 'epilogue') {
            // Epilogue doesn't have dialogue progression
            // Player can restart from the button
        }
    }

    skipToEnd() {
        if (this.currentCutscene === 'prologue') {
            this.completeCutscene();
        } else if (this.currentCutscene === 'good-ending') {
            // Skip to victory screen
            document.getElementById('bottom-dialogue-box').classList.add('hidden');
            document.getElementById('good-ending-victory').classList.remove('hidden');
        }
    }

    startBadEndingDialogue(onComplete) {
        console.log('Starting bad ending dialogue');
        this.currentCutscene = 'bad-ending';
        this.currentDialogueIndex = 0;
        this.onComplete = onComplete;

        // Don't show the cutscene overlay - just show the independent bad ending dialogue box
        document.getElementById('cutscene-overlay').classList.add('hidden');
        document.getElementById('dialogue-box').classList.add('hidden');
        document.getElementById('bottom-dialogue-box').classList.add('hidden');
        document.getElementById('bad-ending-dialogue-box').classList.remove('hidden');
        document.getElementById('epilogue-tombstone').classList.add('hidden');
        document.getElementById('good-ending-victory').classList.add('hidden');

        this.showCurrentBadEndingDialogue();
    }

    startGoodEnding(onComplete) {
        console.log('Starting good ending dialogue');
        this.currentCutscene = 'good-ending';
        this.currentDialogueIndex = 0;
        this.onComplete = onComplete;

        const overlay = document.getElementById('cutscene-overlay');
        overlay.classList.remove('hidden');
        overlay.classList.remove('prologue-background');
        overlay.classList.remove('crying-background');
        overlay.classList.add('good-ending-background');
        console.log('Good ending background class added. Classes:', overlay.classList.toString());

        document.getElementById('dialogue-box').classList.add('hidden');
        document.getElementById('bottom-dialogue-box').classList.remove('hidden');
        document.getElementById('bottom-skip-button').classList.add('hidden');
        document.getElementById('epilogue-tombstone').classList.add('hidden');
        document.getElementById('good-ending-victory').classList.add('hidden');

        this.showCurrentGoodEndingDialogue();
    }

    showCurrentBadEndingDialogue() {
        if (this.currentCutscene !== 'bad-ending') return;

        const dialogue = this.badEndingDialogues[this.currentDialogueIndex];
        if (!dialogue) {
            this.completeCutscene();
            return;
        }

        document.getElementById('bad-ending-speaker-name').textContent = dialogue.speaker;
        document.getElementById('bad-ending-dialogue-text').textContent = dialogue.text;

        // Color coding for Zeus
        const speakerElement = document.getElementById('bad-ending-speaker-name');
        speakerElement.style.color = '#87CEEB'; // Lightning blue for Zeus
    }

    showCurrentGoodEndingDialogue() {
        if (this.currentCutscene !== 'good-ending') return;

        const dialogue = this.goodEndingDialogues[this.currentDialogueIndex];
        if (!dialogue) {
            // Show good ending victory screen after good ending dialogues
            document.getElementById('bottom-dialogue-box').classList.add('hidden');
            document.getElementById('good-ending-victory').classList.remove('hidden');
            return;
        }

        document.getElementById('bottom-speaker-name').textContent = dialogue.speaker;
        document.getElementById('bottom-dialogue-text').textContent = dialogue.text;

        // Color coding for speakers
        const speakerElement = document.getElementById('bottom-speaker-name');
        switch (dialogue.speaker) {
            case 'Phoebus':
                speakerElement.style.color = '#FFD700'; // Gold
                break;
            case 'Phaethon':
                speakerElement.style.color = '#FF6B6B'; // Red
                break;
            case 'Narrator':
                speakerElement.style.color = '#87CEEB'; // Light blue
                break;
        }
    }

    completeCutscene() {
        this.currentCutscene = null;
        this.currentDialogueIndex = 0;

        document.getElementById('cutscene-overlay').classList.add('hidden');
        document.getElementById('cutscene-overlay').classList.remove('prologue-background');
        document.getElementById('cutscene-overlay').classList.remove('crying-background');
        document.getElementById('cutscene-overlay').classList.remove('good-ending-background');
        document.getElementById('dialogue-box').classList.add('hidden');
        document.getElementById('bottom-dialogue-box').classList.add('hidden');
        document.getElementById('bad-ending-dialogue-box').classList.add('hidden');
        document.getElementById('epilogue-tombstone').classList.add('hidden');
        document.getElementById('good-ending-victory').classList.add('hidden');

        if (this.onComplete) {
            this.onComplete();
            this.onComplete = null;
        }
    }
}

const cutsceneManager = new CutsceneManager();