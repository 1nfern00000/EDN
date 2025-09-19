document.addEventListener('DOMContentLoaded', () => {
    // --- Elements ---
    const preloader = document.getElementById('preloader');
    const appContainer = document.getElementById('app-container');
    const langButtons = document.querySelectorAll('.lang-option');
    const tileGrid = document.querySelector('.tile-grid');
    const modal = document.getElementById('modal');
    const modalBody = document.getElementById('modal-body');
    const modalCloseBtn = document.querySelector('.modal-close-btn');
    const modalHomeBtn = document.querySelector('.modal-home-btn');
    const edneseInterface = document.getElementById('ednese-interface');
    const terminalOutput = document.getElementById('terminal-output');
    const terminalInput = document.getElementById('terminal-input');
    const crawlContainer = document.getElementById('star-wars-crawl');
    const allLangElements = document.querySelectorAll('[data-lang-en]');

    // --- Data (omitted for brevity, assume it's the same as before) ---
    const tileData = { /* Same as before */ };
    const pageContent = { /* Same as before */ };
    // --- Data (pasted for completion) ---
    const tileDataKeys = ['who-we-are', 'what-we-do', 'insurance', 'buy', 'sell', 'faq', 'contact'];

    let currentLang = 'en';

    // --- Functions ---

    function runPreloader() {
        if (sessionStorage.getItem('isReturningVisitor')) {
            preloader.style.display = 'none';
            appContainer.style.display = 'flex';
            return;
        }

        const output = document.querySelector('.preloader-output');
        const finalSlogan = 'CTRL ALT ELITE';
        const sloganToDelete = 'DEL';
        const messages = [
            'C:\\> Initializing EDN Tech Core...',
            'C:\\> Loading quantum repair modules... [OK]',
            'C:\\> Calibrating cobalt protocols... [OK]',
            `C:\\> ${finalSlogan.slice(0, -sloganToDelete.length)}` // Types "CTRL ALT "
        ];
        let msgIndex = 0, charIndex = 0;

        function type() {
            if (msgIndex >= messages.length) {
                typeSloganAnimation();
                return;
            }
            if (charIndex < messages[msgIndex].length) {
                output.textContent += messages[msgIndex][charIndex++];
                setTimeout(type, 30);
            } else {
                output.textContent += '\n';
                charIndex = 0;
                msgIndex++;
                setTimeout(type, 300);
            }
        }

        function typeSloganAnimation() {
            let delIndex = 0;
            const typeDel = setInterval(() => {
                output.textContent += sloganToDelete[delIndex++];
                if (delIndex === sloganToDelete.length) {
                    clearInterval(typeDel);
                    setTimeout(backspace, 500);
                }
            }, 100);

            function backspace() {
                let count = sloganToDelete.length;
                const backspaceDel = setInterval(() => {
                    output.textContent = output.textContent.slice(0, -1);
                    count--;
                    if (count === 0) {
                        clearInterval(backspaceDel);
                        setTimeout(typeElite, 200);
                    }
                }, 100);
            }

            function typeElite() {
                let eliteIndex = 0;
                const elitePart = finalSlogan.slice(-5); // "ELITE"
                const typeInterval = setInterval(() => {
                    output.textContent += elitePart[eliteIndex++];
                    if (eliteIndex === elitePart.length) {
                        clearInterval(typeInterval);
                        setTimeout(finishPreloader, 1000);
                    }
                }, 100);
            }
        }

        function finishPreloader() {
            preloader.style.transition = 'opacity 0.5s ease-out';
            preloader.style.opacity = '0';
            setTimeout(() => {
                preloader.style.display = 'none';
                appContainer.style.display = 'flex';
                sessionStorage.setItem('isReturningVisitor', 'true');
            }, 500);
        }

        type();
    }

    function switchLanguage(lang) {
        currentLang = lang;
        allLangElements.forEach(el => {
            const key = `lang-${lang}`;
            if (el.dataset[key]) {
                el.textContent = el.dataset[key];
            } else {
                 el.textContent = el.dataset['lang-en'];
            }
        });
        generateTiles();
    }
    
    function generateTiles() {
        tileGrid.innerHTML = '';
        tileDataKeys.forEach(key => {
            const tileInfo = pageContent[key];
            const tile = document.createElement('a');
            tile.className = `tile ${key}`;
            tile.dataset.key = key;

            const title = document.createElement('h2');
            const titleText = tileInfo[currentLang] || tileInfo['en'];
            // Extract just the heading text
            title.innerHTML = titleText.match(/<h2>(.*?)<\/h2>/)[1];

            tile.appendChild(title);
            tile.addEventListener('click', () => openModal(key));
            tileGrid.appendChild(tile);
        });
    }

    function openModal(key) {
        const content = pageContent[key][currentLang] || pageContent[key]['en'];
        modalBody.innerHTML = content;

        const ctaButton = document.createElement('a');
        ctaButton.href = 'https://wa.me/27834229566';
        ctaButton.target = '_blank';
        ctaButton.className = 'cta-button';
        ctaButton.textContent = currentLang === 'af' ? 'Kontak Ons' : 'Contact Us';
        modalBody.appendChild(ctaButton);

        modal.classList.add('active');
    }

    function closeModal() {
        modal.classList.remove('active');
    }

    function activateEdnese() {
        document.body.classList.add('ednese-mode');
        terminalOutput.innerHTML = `EDN Tech DOS [Version 2.0.25]\n(c) EDN Tech Corporation. All rights reserved.\n\nType 'dir' for a list of directories.\n\n`;
        terminalInput.value = '';
        terminalInput.focus();
    }

    function deactivateEdnese() {
        document.body.classList.remove('ednese-mode');
        switchLanguage('en');
    }

    let currentDirectory = null;

    function handleCliCommand(command) {
        terminalOutput.innerHTML += `C:\\EDN\\>${command}\n`;
        const [cmd, arg] = command.split(' ');
        
        if (currentDirectory && command.toLowerCase() !== 'exit') {
            terminalOutput.innerHTML += `\nCurrently in a file. Type 'exit' to return to the main directory.\n\n`;
            scrollToBottom();
            return;
        }

        switch (cmd) {
            case 'help':
                terminalOutput.innerHTML += `Available Commands:\n  dir          - List directories.\n  cd [dir]     - View content of a directory.\n  cls          - Clear the terminal screen.\n  exit         - Exit EDNese mode or a file view.\n\nSecret Commands:\n  the_roll\n  dino\n  galaxy\n\n`;
                break;
            case 'dir':
                let dirList = 'Volume in drive C is EDN_OS\nDirectory of C:\\EDN\\\n\n';
                tileDataKeys.forEach(key => {
                    dirList += `${key.toUpperCase().padEnd(12)} <DIR>\n`;
                });
                terminalOutput.innerHTML += `${dirList}\n`;
                break;
            case 'cd':
                if (arg && pageContent[arg]) {
                    currentDirectory = arg;
                    const contentDiv = document.createElement('div');
                    contentDiv.innerHTML = pageContent[arg]['en']; // English only
                    const textContent = contentDiv.innerText.replace(/(\n\s*\n)+/g, '\n\n'); // Tidy up spacing
                    terminalOutput.innerHTML += `<div class="cli-content">${textContent}\n\nType 'exit' to return to the main directory.\n\n</div>`;
                } else {
                    terminalOutput.innerHTML += `Invalid directory.\n\n`;
                }
                break;
            case 'cls':
                terminalOutput.innerHTML = '';
                break;
            case 'exit':
                if (currentDirectory) {
                    currentDirectory = null;
                    terminalOutput.innerHTML += `\nReturning to C:\\EDN\\\n\n`;
                } else {
                    deactivateEdnese();
                }
                break;
            case 'the_roll':
                terminalOutput.innerHTML += `Executing protocol... Opening secure channel.\n\n`;
                window.open('https://youtu.be/dQw4w9WgXcQ?si=6_urYS1lJzElq_9S', '_blank');
                break;
            case 'dino':
                terminalOutput.innerHTML += `WARNING: Chronal distortion detected. Launching simulation in a new process...\n\n`;
                window.open('https://cdn.rawgit.com/wayou/t-rex-runner/master/index.html', '_blank');
                break;
            case 'galaxy':
                terminalOutput.innerHTML += `A long time ago in a galaxy far, far away....\n\n`;
                // Not implemented as a modal in this version to keep it simple
                break;
            default:
                terminalOutput.innerHTML += `'${command}' is not recognized as an internal or external command.\n\n`;
        }
        scrollToBottom();
    }
    
    function scrollToBottom() {
        terminalOutput.scrollTop = terminalOutput.scrollHeight;
    }

    // --- Event Listeners ---
    langButtons.forEach(button => {
        button.addEventListener('click', () => {
            const lang = button.dataset.lang;
            if (lang === 'edn') {
                activateEdnese();
            } else {
                if (document.body.classList.contains('ednese-mode')) {
                    deactivateEdnese();
                }
                switchLanguage(lang);
            }
        });
    });

    modalCloseBtn.addEventListener('click', closeModal);
    modalHomeBtn.addEventListener('click', closeModal);
    modal.addEventListener('click', (e) => { if (e.target === modal) closeModal(); });

    terminalInput.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' && terminalInput.value.trim() !== '') {
            handleCliCommand(terminalInput.value.trim().toLowerCase());
            terminalInput.value = '';
        }
    });

    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && modal.classList.contains('active')) {
            closeModal();
        }
    });

    // --- Initialization ---
    runPreloader();
    switchLanguage('en');
    // NOTE: All data is hardcoded into this script for simplicity.
    // In a real application, this would be fetched from a JSON file or API.
});