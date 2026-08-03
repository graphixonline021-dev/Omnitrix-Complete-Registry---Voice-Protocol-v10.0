  
      
    
        const omnitrixDatabase = [
            { name: "Heatblast", species: "Pyronite", pitch: 1.1, rate: 0.9 },
            { name: "Wildmutt", species: "Vulpimancer", pitch: 0.4, rate: 0.8 },
            { name: "Diamondhead", species: "Petrosapien", pitch: 0.85, rate: 0.9 },
            { name: "XLR8", species: "Kineceleran", pitch: 1.4, rate: 1.3 },
            { name: "Grey Matter", species: "Galvan", pitch: 1.6, rate: 1.2 },
            { name: "Four Arms", species: "Tetramand", pitch: 0.5, rate: 0.8 },
            { name: "Stinkfly", species: "Lepidopterran", pitch: 1.3, rate: 1.0 },
            { name: "Ripjaws", species: "Piscciss Volann", pitch: 0.7, rate: 0.95 },
            { name: "Upgrade", species: "Galvanic Mechamorph", pitch: 0.9, rate: 0.85 },
            { name: "Ghostfreak", species: "Ectonurite", pitch: 0.6, rate: 0.75 },
            { name: "Cannonbolt", species: "Arburian Pelarota", pitch: 0.75, rate: 0.9 },
            { name: "Wildvine", species: "Florauna", pitch: 0.95, rate: 0.95 },
            { name: "Spitter", species: "Spheroid", pitch: 1.1, rate: 1.0 },
            { name: "Buzzshock", species: "Nosedeenian", pitch: 1.5, rate: 1.4 },
            { name: "Blitzwolfer", species: "Lobonan", pitch: 0.5, rate: 0.85 },
            { name: "Snare-Oh", species: "Thep Khufan", pitch: 0.7, rate: 0.8 },
            { name: "Frankenstrike", species: "Transylian", pitch: 0.55, rate: 0.8 },
            { name: "Upchuck", species: "Gourmand", pitch: 1.3, rate: 1.1 },
            { name: "Ditto", species: "Splixson", pitch: 1.2, rate: 1.15 },
            { name: "Eye Guy", species: "Opticoid", pitch: 0.8, rate: 0.95 },
            { name: "Way Big", species: "To'kustar", pitch: 0.3, rate: 0.7 },
            { name: "Swampfire", species: "Methanosian", pitch: 0.8, rate: 0.85 },
            { name: "Echo Echo", species: "Sonorosian", pitch: 1.25, rate: 1.0 },
            { name: "Humungousaur", species: "Vaxasaurian", pitch: 0.45, rate: 0.8 },
            { name: "Jetray", species: "Aerophibian", pitch: 1.1, rate: 1.1 },
            { name: "Big Chill", species: "Necrofriggian", pitch: 0.6, rate: 0.7 },
            { name: "Chromastone", species: "Crystalsapien", pitch: 0.9, rate: 0.95 },
            { name: "Brainstorm", species: "Cerebrocrustacean", pitch: 1.2, rate: 0.9 },
            { name: "Spidermonkey", species: "Arachnichimp", pitch: 1.35, rate: 1.1 },
            { name: "Goop", species: "Polymorph", pitch: 1.15, rate: 1.0 },
            { name: "Alien X", species: "Celestialsapien", pitch: 0.7, rate: 0.65 },
            { name: "Lodestar", species: "Biosovortian", pitch: 0.85, rate: 0.9 },
            { name: "Rath", species: "Appoplexian", pitch: 0.65, rate: 1.1 },
            { name: "Water Hazard", species: "Orishan", pitch: 0.8, rate: 0.9 },
            { name: "Armodrillo", species: "Talpaedan", pitch: 0.5, rate: 0.85 },
            { name: "AmpFibian", species: "Amperi", pitch: 1.0, rate: 1.0 },
            { name: "Terraspin", species: "Geochelone Aerio", pitch: 0.8, rate: 0.9 },
            { name: "NRG", species: "Prypiatosian-B", pitch: 0.6, rate: 0.8 },
            { name: "Fasttrack", species: "Citrakayah", pitch: 1.1, rate: 1.2 },
            { name: "Clockwork", species: "Chronosapien", pitch: 0.75, rate: 0.75 },
            { name: "ChamAlien", species: "Merlinisapien", pitch: 0.95, rate: 1.05 },
            { name: "Eatle", species: "Oryctini", pitch: 0.65, rate: 0.9 },
            { name: "Juryrigg", species: "Planchaküle", pitch: 1.5, rate: 1.4 },
            { name: "Shocksquatch", species: "Gimlinopithecus", pitch: 0.6, rate: 0.9 },
            { name: "Feedback", species: "Conductoid", pitch: 1.0, rate: 1.0 },
            { name: "Bloxx", species: "Segmentasapien", pitch: 0.8, rate: 0.95 },
            { name: "Gravattack", species: "Galilean", pitch: 0.4, rate: 0.75 },
            { name: "Crashhopper", species: "Orthopteroid", pitch: 1.1, rate: 1.15 },
            { name: "Ball Weevil", species: "Insectoid", pitch: 1.4, rate: 1.2 },
            { name: "Walkatrout", species: "Ickthyoid", pitch: 1.3, rate: 1.1 },
            { name: "Pesky Dust", species: "Nemuina", pitch: 1.7, rate: 1.2 },
            { name: "Mole-Stache", species: "Rodentian", pitch: 1.1, rate: 0.95 },
            { name: "The Worst", species: "Atrocyan", pitch: 1.2, rate: 0.9 },
            { name: "Kickin Hawk", species: "Galli-form", pitch: 0.9, rate: 1.05 },
            { name: "Toepick", species: "Unknown Bio-Hazard", pitch: 0.45, rate: 0.65 },
            { name: "Astrodactyl", species: "Pturbosaurian", pitch: 1.3, rate: 1.25 },
            { name: "Bullfrag", species: "Incursean", pitch: 0.85, rate: 0.95 },
            { name: "Atomix", species: "Unknown Nuclear Core", pitch: 0.5, rate: 0.75 },
            { name: "Gutrot", species: "Unknown Chemical Core", pitch: 0.7, rate: 0.85 },
            { name: "Whampire", species: "Vladat", pitch: 0.75, rate: 0.85 },
            { name: "Overflow", species: "Cascan", pitch: 0.85, rate: 0.95 },
            { name: "Shock Rock", species: "Fulmini", pitch: 0.55, rate: 0.85 },
            { name: "Slapback", species: "Ekoplekton", pitch: 1.2, rate: 1.1 },
            { name: "Alien X", species: "Celestialsapien", pitch: 0.4, rate: 0.55 }
        ];

        let index = 0;
        let modeMaster = false;
        let modeUlt = false;
        let modeOmniverse = false;
        let transformed = false;

        const uiContainer = document.getElementById('matrix-container');
        const frameCore = document.getElementById('core-frame');
        const txtName = document.getElementById('lbl-name');
        const txtSpecies = document.getElementById('lbl-species');
        const txtIndex = document.getElementById('lbl-index');
        const txtConsole = document.getElementById('console-log');
        const fxFlash = document.getElementById('flash-screen');
        const dotRadar = document.getElementById('radar');
        const voiceBtn = document.getElementById('voice-toggle');

        const btnMaster = document.getElementById('btn-master');
        const btnUlt = document.getElementById('btn-ult');
        const btnOmni = document.getElementById('btn-omni');

        function renderDisplay() {
            const current = omnitrixDatabase[index];
            let namePrefix = "";
            let specPrefix = "";

            if (modeUlt) {
                namePrefix = "ULTIMATE ";
                specPrefix = "EVOLVED ";
            }

            txtName.textContent = namePrefix + current.name;
            txtSpecies.textContent = specPrefix + current.species;
            txtIndex.textContent = `DNA REPLICANT ${index + 1} / ${omnitrixDatabase.length}`;
            
            uiContainer.className = "omnitrix";
            if (modeMaster) uiContainer.classList.add('master-control-active');
            if (modeUlt) uiContainer.className = "omnitrix ultimate-active";
            if (modeOmniverse) uiContainer.className = "omnitrix omniverse-active";
        }

        function triggerFlash() {
            fxFlash.classList.remove('active');
            void fxFlash.offsetWidth;
            fxFlash.classList.add('active');
        }

        function playAlienVocalEngine() {
            window.speechSynthesis.cancel();
            const current = omnitrixDatabase[index];
            let vocalString = (modeUlt ? "Ultimate " : "") + current.name;

            const utterance = new SpeechSynthesisUtterance(vocalString);
            utterance.pitch = modeUlt ? current.pitch * 0.75 : current.pitch;
            utterance.rate = current.rate;
            utterance.volume = 1.0;
            window.speechSynthesis.speak(utterance);
        }

        function shiftIndex(direction) {
            if (transformed && !modeMaster) return;
            index = (index + direction + omnitrixDatabase.length) % omnitrixDatabase.length;
            renderDisplay();

            if (modeMaster) {
                triggerFlash();
                playAlienVocalEngine();
            }
        }

        document.getElementById('core-dial').addEventListener('click', () => {
            transformed = !transformed;
            if (transformed) {
                frameCore.classList.add('slammed');
                triggerFlash();
                playAlienVocalEngine();
            } else {
                frameCore.classList.remove('slammed');
                window.speechSynthesis.cancel();
            }
        });

        function runDirectTransformation(alienIndex) {
            index = alienIndex;
            renderDisplay();
            triggerFlash();
            transformed = true;
            frameCore.classList.add('slammed');
            playAlienVocalEngine();
        }

        btnMaster.addEventListener('click', () => {
            modeMaster = !modeMaster;
            btnMaster.classList.toggle('on', modeMaster);
            setGlobalMasterState(modeMaster);
        });

        btnUlt.addEventListener('click', () => {
            if (modeOmniverse) return;
            modeUlt = !modeUlt;
            btnUlt.classList.toggle('on', modeUlt);
            renderDisplay();
            if (transformed || modeMaster) { triggerFlash(); playAlienVocalEngine(); }
        });

        btnOmni.addEventListener('click', () => {
            modeOmniverse = !modeOmniverse;
            btnOmni.classList.toggle('on', modeOmniverse);
            if (modeOmniverse) {
                modeUlt = false;
                btnUlt.classList.remove('on');
            }
            renderDisplay();
            if (transformed || modeMaster) { triggerFlash(); playAlienVocalEngine(); }
        });

        document.getElementById('prev-dna').addEventListener('click', () => shiftIndex(-1));
        document.getElementById('next-dna').addEventListener('click', () => shiftIndex(1));

        function setGlobalMasterState(state) {
            if (state) {
                transformed = true;
                frameCore.classList.add('slammed');
                triggerFlash();
                playAlienVocalEngine();
            } else {
                transformed = false;
                frameCore.classList.remove('slammed');
            }
            renderDisplay();
        }

        const SpeechEngine = window.SpeechRecognition || window.webkitSpeechRecognition;
        let recognition = null;
        let isListening = false;

        if (SpeechEngine) {
            recognition = new SpeechEngine();
            recognition.continuous = true;
            recognition.interimResults = false;
            recognition.lang = 'en-US';

            recognition.onstart = () => {
                isListening = true;
                voiceBtn.textContent = "STOP MIC";
                voiceBtn.classList.add('listening');
                dotRadar.classList.add('active');
                txtConsole.textContent = "AWAITING TRANSFORMATION COMMAND...";
            };

            recognition.onend = () => {
                if (isListening) {
                    recognition.start(); 
                } else {
                    voiceBtn.textContent = "START MIC";
                    voiceBtn.classList.remove('listening');
                    dotRadar.classList.remove('active');
                    txtConsole.textContent = "MIC DISCONNECTED";
                }
            };

            recognition.onerror = (e) => {
                txtConsole.textContent = `SYSTEM ERROR: ${e.error.toUpperCase()}`;
            };

            recognition.onresult = (event) => {
                const speechInput = event.results[event.resultIndex][0].transcript.toLowerCase().trim();
                txtConsole.textContent = `HEARD: "${speechInput.toUpperCase()}"`;

                // Meta Command Implementations
                if (speechInput.includes("activate master control")) {
                    modeMaster = true;
                    btnMaster.classList.add('on');
                    setGlobalMasterState(true);
                    return;
                }
                if (speechInput.includes("deactivate master control")) {
                    modeMaster = false;
                    btnMaster.classList.remove('on');
                    setGlobalMasterState(false);
                    return;
                }
                if (speechInput.includes("evolve") || speechInput.includes("ultimate mode")) {
                    if (!modeOmniverse) {
                        modeUlt = true;
                        btnUlt.classList.add('on');
                        renderDisplay();
                        if (transformed || modeMaster) { triggerFlash(); playAlienVocalEngine(); }
                    }
                    return;
                }
                if (speechInput.includes("revert") || speechInput.includes("human form") || speechInput.includes("power down")) {
                    transformed = false;
                    frameCore.classList.remove('slammed');
                    window.speechSynthesis.cancel();
                    renderDisplay();
                    return;
                }
                if (speechInput.includes("next alien") || speechInput.includes("scan next")) {
                    shiftIndex(1);
                    return;
                }
                if (speechInput.includes("previous alien") || speechInput.includes("scan previous")) {
                    shiftIndex(-1);
                    return;
                }
                if (speechInput.includes("activate omniverse") || speechInput.includes("omniverse mode")) {
                    modeOmniverse = true;
                    btnOmni.classList.add('on');
                    modeUlt = false;
                    btnUlt.classList.remove('on');
                    renderDisplay();
                    if (transformed || modeMaster) { triggerFlash(); playAlienVocalEngine(); }
                    return;
                }
                if (speechInput.includes("deactivate omniverse")) {
                    modeOmniverse = false;
                    btnOmni.classList.remove('on');
                    renderDisplay();
                    return;
                }
                if (speechInput.includes("random selection") || speechInput.includes("random alien")) {
                    const randomIndex = Math.floor(Math.random() * omnitrixDatabase.length);
                    runDirectTransformation(randomIndex);
                    return;
                }

                const matchedIndex = omnitrixDatabase.findIndex(alien => speechInput.includes(alien.name.toLowerCase()));
                if (matchedIndex !== -1) {
                    runDirectTransformation(matchedIndex);
                }
            };

            
            voiceBtn.addEventListener('click', () => {
                if (!isListening) {
                    recognition.start();
                } else {
                    isListening = false;
                    recognition.stop();
                }
            });

        } else {
            voiceBtn.style.display = "none";
            txtConsole.textContent = "V-ENGINE NOT SUPPORTED ON CURRENT ENVIRONMENT";
        }

        window.addEventListener('DOMContentLoaded', renderDisplay);
