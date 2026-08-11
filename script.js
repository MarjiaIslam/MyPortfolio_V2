/* =========================================================
   MARJIA ISLAM — GAMIFIED PIXEL PORTFOLIO
   Quest engine, cassette player, project archive, theming.
   ========================================================= */

(function () {
    "use strict";

    const $ = (selector, scope) => (scope || document).querySelector(selector);
    const $$ = (selector, scope) => Array.from((scope || document).querySelectorAll(selector));
    const clamp = (value, min, max) => Math.min(max, Math.max(min, value));

    /* =====================================================
       THEME
       ===================================================== */
    const THEME_KEY = "marjia-portfolio-theme";
    const root = document.documentElement;

    const applyTheme = (theme) => {
        root.setAttribute("data-theme", theme);
        const icon = $("#theme-toggle .theme-toggle-thumb i");
        if (icon) icon.className = theme === "dark" ? "fa-solid fa-sun" : "fa-solid fa-moon";
    };

    const storedTheme = localStorage.getItem(THEME_KEY);
    const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
    applyTheme(storedTheme || (prefersDark ? "dark" : "light"));

    const themeToggle = $("#theme-toggle");
    if (themeToggle) {
        themeToggle.addEventListener("click", () => {
            const next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
            applyTheme(next);
            localStorage.setItem(THEME_KEY, next);
        });
    }

    /* =====================================================
       NAVIGATION
       ===================================================== */
    const menuBtn = $("#menu-btn");
    const mobileMenu = $("#mobile-menu");

    if (menuBtn && mobileMenu) {
        menuBtn.addEventListener("click", () => {
            const open = mobileMenu.classList.toggle("is-open");
            menuBtn.setAttribute("aria-expanded", String(open));
            menuBtn.innerHTML = open
                ? '<i class="fa-solid fa-xmark"></i>'
                : '<i class="fa-solid fa-bars"></i>';
        });

        $$(".mobile-nav-tab", mobileMenu).forEach((link) => {
            link.addEventListener("click", () => {
                mobileMenu.classList.remove("is-open");
                menuBtn.setAttribute("aria-expanded", "false");
                menuBtn.innerHTML = '<i class="fa-solid fa-bars"></i>';
            });
        });
    }

    const navTabs = $$(".nav-tab");
    const sections = $$("section[id]");

    const syncActiveTab = () => {
        const offset = window.scrollY + 140;
        let current = sections.length ? sections[0].id : "";

        sections.forEach((section) => {
            if (section.offsetTop <= offset) current = section.id;
        });

        navTabs.forEach((tab) => {
            tab.classList.toggle("active", tab.dataset.nav === current);
        });
    };

    /* =====================================================
       QUEST ENGINE
       ===================================================== */
    const MODULES = {
        quality: {
            number: "01",
            title: "QUALITY",
            objectName: "BUG LENS",
            homeName: "QA LAB",
            accent: "var(--accent-quality)",
            summary:
                "I care about software that behaves. I study SQA methodologies and testing practice so the systems I build hold up under real use, not just the happy path.",
            proof:
                "Test case design · manual testing · SDLC & STLC · defect tracking · requirement analysis · SRS documentation",
            tools: ["Jira", "Test Cases", "SDLC / STLC", "Miro", "SRS Docs"],
            glyph: '<svg viewBox="0 0 32 32"><rect x="6" y="5" width="14" height="2" class="fx-line"/><rect x="4" y="7" width="2" height="10" class="fx-line"/><rect x="20" y="7" width="2" height="10" class="fx-line"/><rect x="6" y="17" width="14" height="2" class="fx-line"/><rect x="6" y="7" width="14" height="10" class="fx-glass"/><rect x="11" y="10" width="4" height="4" class="fx-bug"/><rect x="9" y="11" width="2" height="2" class="fx-bug"/><rect x="15" y="11" width="2" height="2" class="fx-bug"/><rect x="20" y="19" width="3" height="3" class="fx-line"/><rect x="22" y="22" width="3" height="5" class="fx-line"/></svg>'
        },
        code: {
            number: "02",
            title: "CODE",
            objectName: "CODE SCREEN",
            homeName: "DEV STUDIO",
            accent: "var(--accent-code)",
            summary:
                "I build full-stack systems end to end — React and TypeScript on the front, Spring Boot and MySQL behind it — plus IoT builds on Arduino, ESP32, ESP8266 and Raspberry Pi.",
            proof:
                "MediMind health platform · CrimeSync reporting system · WALL-E rover dashboard · Hydro Trash Collector · inventory systems",
            tools: ["React", "Spring Boot", "TypeScript", "MySQL", "PHP", "Java"],
            glyph: '<svg viewBox="0 0 32 32"><rect x="4" y="6" width="24" height="16" class="fx-line"/><rect x="6" y="8" width="20" height="12" class="fx-glass"/><rect x="9" y="12" width="2" height="2" class="fx-bug"/><rect x="7" y="14" width="2" height="2" class="fx-bug"/><rect x="9" y="16" width="2" height="2" class="fx-bug"/><rect x="21" y="12" width="2" height="2" class="fx-bug"/><rect x="23" y="14" width="2" height="2" class="fx-bug"/><rect x="21" y="16" width="2" height="2" class="fx-bug"/><rect x="14" y="11" width="2" height="2" class="fx-accent"/><rect x="15" y="13" width="2" height="2" class="fx-accent"/><rect x="16" y="15" width="2" height="2" class="fx-accent"/><rect x="12" y="23" width="8" height="2" class="fx-line"/><rect x="8" y="25" width="16" height="2" class="fx-line"/></svg>'
        },
        data: {
            number: "03",
            title: "DATA",
            objectName: "DNA HELIX",
            homeName: "BIO LAB",
            accent: "var(--accent-data)",
            summary:
                "My undergraduate thesis is in bioinformatics: using computational methods to analyse biological data. Alongside it I work through machine learning models and data science tooling in Python.",
            proof:
                "Bioinformatics thesis (ongoing) · regression & classification models · clustering · data visualisation · Data Science major at UIU",
            tools: ["Python", "Pandas", "NumPy", "Scikit-Learn", "TensorFlow", "PyTorch"],
            glyph: '<svg viewBox="0 0 32 32"><rect x="8" y="4" width="16" height="2" class="fx-line"/><rect x="8" y="26" width="16" height="2" class="fx-line"/><rect x="10" y="7" width="2" height="3" class="fx-line"/><rect x="20" y="7" width="2" height="3" class="fx-line"/><rect x="12" y="10" width="2" height="3" class="fx-line"/><rect x="18" y="10" width="2" height="3" class="fx-line"/><rect x="14" y="13" width="4" height="3" class="fx-line"/><rect x="12" y="16" width="2" height="3" class="fx-line"/><rect x="18" y="16" width="2" height="3" class="fx-line"/><rect x="10" y="19" width="2" height="3" class="fx-line"/><rect x="20" y="19" width="2" height="3" class="fx-line"/><rect x="12" y="8" width="8" height="2" class="fx-accent"/><rect x="13" y="20" width="8" height="2" class="fx-accent"/><rect x="14" y="11" width="5" height="2" class="fx-bug"/><rect x="13" y="17" width="6" height="2" class="fx-bug"/></svg>'
        }
    };

    const IDS = ["quality", "code", "data"];
    // Just below the shop shelf, clear of the ground line at 74%.
    const START_POSITIONS = {
        quality: { x: 17, y: 42 },
        code: { x: 50, y: 42 },
        data: { x: 83, y: 42 }
    };

    const stage = $("#stage");
    const artifacts = {};
    const stations = {};
    const positions = {};
    let completed = [];
    let carriedId = null;
    let draggingId = null;
    let selectedId = null;
    let dragMoved = false;
    let rewardTimer = null;

    $$(".pixel-artifact").forEach((el) => { artifacts[el.dataset.artifact] = el; });
    $$(".pixel-station").forEach((el) => { stations[el.dataset.home] = el; });

    const setPosition = (id, x, y) => {
        positions[id] = { x, y };
        const el = artifacts[id];
        if (!el) return;
        el.style.setProperty("--x", x + "%");
        el.style.setProperty("--y", y + "%");
    };

    const resetPositions = () => {
        IDS.forEach((id) => setPosition(id, START_POSITIONS[id].x, START_POSITIONS[id].y));
    };

    const renderDetails = () => {
        const body = $("#detail-body");
        const numberEl = $("#detail-number");
        if (!body) return;

        if (!selectedId) {
            numberEl.textContent = "--";
            body.innerHTML =
                '<div class="pixel-empty-details">' +
                '<span aria-hidden="true">?</span>' +
                "<h2>Choose an artifact</h2>" +
                "<p>Its tools and the story behind it will appear here.</p>" +
                "</div>";
            return;
        }

        const module = MODULES[selectedId];
        numberEl.textContent = module.number;

        if (!completed.includes(selectedId)) {
            body.innerHTML =
                '<div class="pixel-detail-icon" style="--detail-accent:' + module.accent + '">' + module.glyph + "</div>" +
                '<span class="pixel-details-status">ARTIFACT OUT OF PLACE</span>' +
                "<h2>" + module.title + "</h2>" +
                '<div class="pixel-locked-details">' +
                '<span aria-hidden="true">&#9639;</span>' +
                "<strong>ENTRY SEALED</strong>" +
                "<p>Return the <b>" + module.objectName + "</b> to <b>" + module.homeName +
                "</b>. Its toolkit, proof of work and story appear here once it arrives home.</p>" +
                "</div>";
            return;
        }

        body.innerHTML =
            '<div class="pixel-detail-icon" style="--detail-accent:' + module.accent + '">' + module.glyph + "</div>" +
            '<span class="pixel-details-status">STATION RESTORED // +100 XP</span>' +
            "<h2>" + module.title + "</h2>" +
            "<p>" + module.summary + "</p>" +
            '<div class="pixel-tool-list"><span>TOOLKIT</span><div>' +
            module.tools.map((tool) => "<i>" + tool + "</i>").join("") +
            "</div></div>" +
            '<div class="pixel-proof-box"><span>PROOF OF WORK</span><p>' + module.proof + "</p></div>";
    };

    const renderProgress = () => {
        const xp = completed.length * 100;
        const remaining = IDS.length - completed.length;
        const isComplete = remaining === 0;

        const xpEl = $("#xp-value");
        if (xpEl) xpEl.textContent = String(xp);

        const message = $("#progress-message");
        if (message) {
            message.textContent = isComplete
                ? "COLLECTION COMPLETE // PROJECT ARCHIVE OPEN"
                : completed.length === 0
                    ? "RETURN EACH ARTIFACT TO ITS MATCHING STATION"
                    : remaining + " ARTIFACT" + (remaining === 1 ? "" : "S") + " LEFT TO RETURN";
        }

        $$(".pixel-progress-dots i").forEach((dot) => {
            dot.classList.toggle("is-complete", completed.includes(dot.dataset.dot));
        });

        const portal = $("#portal-button");
        if (portal) {
            portal.classList.toggle("is-unlocked", isComplete);
            portal.textContent = isComplete
                ? "OPEN PROJECT ARCHIVE →"
                : "GATHER " + (300 - xp) + " MORE XP";
        }

        const navProjects = $("#nav-projects");
        if (navProjects) navProjects.classList.toggle("is-unlocked", isComplete);

        const holding = $("#holding-label");
        if (holding) holding.textContent = carriedId ? "HOLDING: " + carriedId.toUpperCase() : "SELECT OBJECT";

        const reading = $("#reading-label");
        if (reading) reading.textContent = selectedId ? "READING: " + MODULES[selectedId].title : "NO ARTIFACT SELECTED";

        syncArchiveLock(isComplete);
    };

    const renderStations = () => {
        IDS.forEach((id) => {
            const station = stations[id];
            const artifact = artifacts[id];
            const done = completed.includes(id);
            if (!station || !artifact) return;

            station.classList.toggle("is-complete", done);
            artifact.classList.toggle("is-hidden", done);
            artifact.classList.toggle("is-carried", carriedId === id);

            const small = $("small", station);
            if (small) {
                small.textContent = done
                    ? "✓ RESTORED"
                    : carriedId === id
                        ? "PLACE HERE"
                        : "RETURN HERE";
            }

            const body = $(".pixel-home-body", station);
            const existing = $(".pixel-restored-object", station);

            if (done && !existing && body) {
                const badge = document.createElement("span");
                badge.className = "pixel-restored-object";
                badge.innerHTML = MODULES[id].glyph;
                body.appendChild(badge);
            } else if (!done && existing) {
                existing.remove();
            }
        });
    };

    const showReward = (id) => {
        const popup = $("#reward-popup");
        if (!popup) return;
        $("#reward-text").textContent = MODULES[id].homeName + " RESTORED";
        popup.hidden = true;
        void popup.offsetWidth;
        popup.hidden = false;
        clearTimeout(rewardTimer);
        rewardTimer = setTimeout(() => { popup.hidden = true; }, 1400);
    };

    const completeModule = (id) => {
        if (completed.includes(id)) return;
        completed.push(id);
        carriedId = null;
        selectedId = id;
        showReward(id);
        renderStations();
        renderProgress();
        renderDetails();
    };

    const rejectDrop = (id) => {
        const el = artifacts[id];
        if (!el) return;
        el.classList.add("is-wrong");
        setTimeout(() => el.classList.remove("is-wrong"), 700);
        setPosition(id, START_POSITIONS[id].x, START_POSITIONS[id].y);
    };

    const stationUnder = (clientX, clientY) => {
        let hit = null;
        IDS.forEach((id) => {
            const station = stations[id];
            if (!station || completed.includes(id)) return;
            const rect = station.getBoundingClientRect();
            const pad = 14;
            if (
                clientX >= rect.left - pad && clientX <= rect.right + pad &&
                clientY >= rect.top - pad && clientY <= rect.bottom + pad
            ) hit = id;
        });
        return hit;
    };

    const highlightStation = (id) => {
        IDS.forEach((key) => {
            const station = stations[key];
            if (station) station.classList.toggle("is-hovered", key === id);
        });
    };

    if (stage) {
        IDS.forEach((id) => {
            const el = artifacts[id];
            if (!el) return;

            el.addEventListener("pointerdown", (event) => {
                if (completed.includes(id)) return;
                event.preventDefault();
                draggingId = id;
                dragMoved = false;
                el.setPointerCapture(event.pointerId);
                el.classList.add("is-dragging");
            });

            el.addEventListener("pointermove", (event) => {
                if (draggingId !== id) return;
                dragMoved = true;

                const rect = stage.getBoundingClientRect();
                const x = clamp(((event.clientX - rect.left) / rect.width) * 100, 4, 96);
                const y = clamp(((event.clientY - rect.top) / rect.height) * 100, 6, 94);
                setPosition(id, x, y);
                highlightStation(stationUnder(event.clientX, event.clientY));
            });

            const endDrag = (event) => {
                if (draggingId !== id) return;
                draggingId = null;
                el.classList.remove("is-dragging");
                highlightStation(null);

                if (!dragMoved) {
                    // A tap without movement means "pick it up / put it down".
                    selectedId = id;
                    carriedId = carriedId === id ? null : id;
                    renderStations();
                    renderProgress();
                    renderDetails();
                    return;
                }

                const target = stationUnder(event.clientX, event.clientY);
                if (target === id) {
                    completeModule(id);
                } else if (target) {
                    rejectDrop(id);
                } else {
                    selectedId = id;
                    renderProgress();
                    renderDetails();
                }
            };

            el.addEventListener("pointerup", endDrag);
            el.addEventListener("pointercancel", endDrag);
        });

        IDS.forEach((id) => {
            const station = stations[id];
            if (!station) return;

            station.addEventListener("click", () => {
                if (completed.includes(id)) {
                    selectedId = id;
                    renderProgress();
                    renderDetails();
                    return;
                }

                if (!carriedId) {
                    selectedId = id;
                    renderProgress();
                    renderDetails();
                    return;
                }

                if (carriedId === id) {
                    completeModule(id);
                } else {
                    rejectDrop(carriedId);
                    carriedId = null;
                    renderStations();
                    renderProgress();
                }
            });
        });
    }

    const resetQuest = () => {
        completed = [];
        carriedId = null;
        selectedId = null;
        draggingId = null;
        resetPositions();
        $$(".pixel-artifact").forEach((el) => el.classList.remove("is-hidden", "is-wrong", "is-carried"));
        renderStations();
        renderProgress();
        renderDetails();
    };

    const resetBtn = $("#reset-quest");
    if (resetBtn) resetBtn.addEventListener("click", resetQuest);

    const portalButton = $("#portal-button");
    if (portalButton) {
        portalButton.addEventListener("click", () => {
            if (completed.length === IDS.length) {
                const target = $("#projects");
                if (target) target.scrollIntoView({ behavior: "smooth", block: "start" });
                return;
            }
            portalButton.classList.add("is-nudged");
            setTimeout(() => portalButton.classList.remove("is-nudged"), 800);
            if (stage) stage.scrollIntoView({ behavior: "smooth", block: "center" });
        });
    }

    /* =====================================================
       PROJECT ARCHIVE
       ===================================================== */
    const PROJECTS = [
        {
            id: "medimind",
            title: "MediMind — Digital Health Companion",
            category: "FULL-STACK",
            course: "Advanced OOP Lab",
            shortLabel: "health",
            colour: "var(--accent-quality)",
            fileCount: "4 files",
            description:
                "A comprehensive full-stack health management platform built with Java Spring Boot and React TypeScript, covering medicine tracking, allergy-aware meal planning, mood journaling, hydration tracking and a gamified wellness system.",
            highlights: [
                "Smart medicine tracking with cron-scheduled reminders and browser notifications",
                "Allergy-aware meal planning with automatic BMI and calorie recommendations",
                "REST APIs for every CRUD flow, with thread-pooled asynchronous scheduling",
                "Gamified streak rewards, achievement badges and secure email verification"
            ],
            tech: ["Java", "Spring Boot", "React", "TypeScript", "MySQL", "REST APIs"],
            links: [{ label: "View code", icon: "fa-brands fa-github", url: "https://github.com/MarjiaIslam/MediMind" }]
        },
        {
            id: "wall-e",
            title: "WALL-E — Rover Monitoring System",
            category: "IOT",
            course: "Microprocessor & Micro-controllers Lab",
            shortLabel: "iot",
            colour: "var(--accent-code)",
            fileCount: "4 files",
            description:
                "A web-based environmental monitoring system for a prototype rover in hazardous environments, streaming live sensor readings from Arduino and ESP8266 into a web dashboard.",
            highlights: [
                "Real-time temperature, humidity and gas sensing (MQ2, MQ135, MQ7, MQ8)",
                "Python data acquisition script built on the PySerial library",
                "Responsive PHP + MySQL dashboard with automatic data refresh",
                "Historical data viewing for every logged reading"
            ],
            tech: ["Arduino", "ESP8266", "Python", "PySerial", "PHP", "MySQL"],
            links: [
                { label: "View code", icon: "fa-brands fa-github", url: "https://github.com/MarjiaIslam/WALL-E" },
                { label: "Watch demo", icon: "fa-solid fa-play", url: "https://drive.google.com/file/d/1htmF_pccXf3SHI4lxRd6EhUVjWumbeRv/view?usp=sharing" }
            ]
        },
        {
            id: "crimesync",
            title: "CrimeSync — Crime Reporting System",
            category: "WEB APP",
            course: "Database Management System Lab",
            shortLabel: "civic",
            colour: "var(--accent-data)",
            fileCount: "4 files",
            description:
                "A secure crime reporting and analysis platform with role-based access control for citizens, officers and administrators, built around a carefully designed relational schema.",
            highlights: [
                "Role-based access for three user types: citizens, officers and admins",
                "Structured crime reports with image-based evidence upload",
                "Case management portal with Pending / In Progress / Solved statuses",
                "Admin panel for user management and system oversight"
            ],
            tech: ["PHP", "MySQL", "HTML", "CSS", "Database Design"],
            links: [{ label: "Watch demo", icon: "fa-brands fa-youtube", url: "https://youtu.be/0z_dPx2PnJc" }]
        },
        {
            id: "htc-223",
            title: "Hydro Trash Collector (HTC-223)",
            category: "EMBEDDED",
            course: "Electronics Lab",
            shortLabel: "embedded",
            colour: "var(--mint)",
            fileCount: "4 files",
            description:
                "An automated water-cleaning system that collects floating debris from water bodies, transports it to a collection bin and alerts a smartphone when the bin reaches capacity.",
            highlights: [
                "Ultrasonic sensor-based trash detection",
                "DC gear motor driving a conveyor belt collection mechanism",
                "Infrared fill-level monitoring with LED and buzzer alerts",
                "ESP8266 maintenance notifications, powered by a 12V battery"
            ],
            tech: ["Arduino", "ESP8266", "Embedded Systems", "LaTeX"],
            links: [{ label: "Read documentation", icon: "fa-solid fa-file-lines", url: "https://www.overleaf.com/read/jtrvcrypbrgb#ae246e" }]
        },
        {
            id: "shastho-shurokkha",
            title: "Shastho Shurokkha — Healthcare Prototype",
            category: "UI / UX",
            course: "System Analysis and Design Lab",
            shortLabel: "design",
            colour: "var(--gold)",
            fileCount: "4 files",
            description:
                "A team-designed unified healthcare platform tackling fragmentation in Bangladesh's healthcare infrastructure, delivered as high-fidelity Figma prototypes with a detailed Software Requirements Specification.",
            highlights: [
                "Vaccination tracking and blood donation request flows",
                "Doctor appointment booking and hospital bed reservations",
                "Ambulance coordination and emergency guest access",
                "High-fidelity interactive prototypes plus a full SRS document"
            ],
            tech: ["Figma", "UI/UX Design", "SRS Documentation", "System Analysis"],
            links: [
                { label: "View prototype", icon: "fa-brands fa-figma", url: "https://drive.google.com/drive/folders/1s1ILOBYC7grOK_jFoOQn3IftHyEdid2b?usp=sharing" },
                { label: "Read the SRS", icon: "fa-solid fa-file-lines", url: "https://drive.google.com/file/d/14fBK3hX5xsOXk0RPkLNEfJ7rbVTyRuHd/view?usp=sharing" }
            ]
        },
        {
            id: "cookbook",
            title: "CookBook — Recipe Sharing Platform",
            category: "WEB APP",
            course: "Web Programming Lab",
            shortLabel: "social",
            colour: "var(--accent-quality)",
            fileCount: "4 files",
            description:
                "A full-stack web application, currently in development, where users share, discover and interact with recipes through search and social engagement features.",
            highlights: [
                "User authentication and recipe uploads with image support",
                "Categorisation, search and recipe discovery",
                "Commenting and liking interactions",
                "Responsive card-based UI prototyped in Figma"
            ],
            tech: ["PHP", "MySQL", "HTML", "CSS", "Figma"],
            links: [
                { label: "View code", icon: "fa-brands fa-github", url: "https://github.com/MarjiaIslam/Online-Recipe-Sharing" },
                { label: "View prototype", icon: "fa-brands fa-figma", url: "https://www.figma.com/proto/OTWCdNlbFpUHkXsiXmNUBp/Web-Project?node-id=127-10021&starting-point-node-id=107%3A438&t=2MZUwkFUpEdC2E9j-1" }
            ]
        },
        {
            id: "inventory",
            title: "Inventory Management System",
            category: "WEB APP",
            shortLabel: "tools",
            colour: "var(--accent-code)",
            fileCount: "4 files",
            description:
                "A small web application built to practise fundamental CRUD operations and responsive interface design for everyday product management.",
            highlights: [
                "Add new products to the inventory",
                "View stock in either list or card format",
                "Update existing product details",
                "Delete items through a responsive interface"
            ],
            tech: ["PHP", "MySQL", "HTML", "CSS"],
            links: [{ label: "View code", icon: "fa-brands fa-github", url: "https://github.com/MarjiaIslam/InventoryManagementSystem" }]
        },
        {
            id: "snake-game",
            title: "Snake Game",
            category: "GAME",
            shortLabel: "game",
            colour: "var(--accent-data)",
            fileCount: "4 files",
            description:
                "A classic snake game showcasing game logic, movement control, collision handling and score progression.",
            highlights: [
                "Interactive keyboard-based movement",
                "Collision and game-over detection",
                "Score tracking",
                "Simple, engaging gameplay loop"
            ],
            tech: ["Game Logic", "JavaScript", "HTML", "CSS"],
            links: [{ label: "View code", icon: "fa-brands fa-github", url: "https://github.com/MarjiaIslam/SnakeGame" }]
        }
    ];

    const grid = $("#folders-grid");

    const buildFolders = () => {
        if (!grid) return;

        grid.innerHTML = PROJECTS.map((project, index) => {
            const num = String(index + 1).padStart(2, "0");
            return (
                '<button type="button" class="folder is-locked" data-project="' + project.id + '" ' +
                'style="--folder-colour:' + project.colour + '">' +
                '<span class="folder-lock" aria-hidden="true"><i class="fa-solid fa-lock"></i></span>' +
                '<span class="folder-graphic">' +
                '<span class="folder-index">' + num + "</span>" +
                '<span class="folder-tag">' + project.category + "</span>" +
                '<span class="folder-open-hint">OPEN</span>' +
                "</span>" +
                '<span class="folder-name">' + project.title + "</span>" +
                '<span class="folder-meta">' + project.shortLabel + "/" + project.id + ".folder</span>" +
                "</button>"
            );
        }).join("");

        $$(".folder", grid).forEach((folder) => {
            folder.addEventListener("click", () => {
                if (folder.classList.contains("is-locked")) {
                    const warning = $("#projects-lock");
                    if (warning && warning.animate) {
                        warning.animate(
                            [
                                { transform: "translateX(-5px)" },
                                { transform: "translateX(5px)" },
                                { transform: "translateX(0)" }
                            ],
                            { duration: 260, iterations: 2 }
                        );
                    }
                    return;
                }
                openProject(folder.dataset.project);
            });
        });
    };

    function syncArchiveLock(isComplete) {
        const warning = $("#projects-lock");
        if (warning) warning.classList.toggle("is-visible", !isComplete);
        $$(".folder").forEach((folder) => folder.classList.toggle("is-locked", !isComplete));
    }

    const modal = $("#project-modal");
    const modalWindow = $("#project-window");
    let lastFocused = null;

    function openProject(id) {
        const project = PROJECTS.find((item) => item.id === id);
        if (!project || !modal) return;

        lastFocused = document.activeElement;

        $("#modal-filename").textContent = project.shortLabel + "/" + project.id + ".folder";
        $("#modal-category").textContent = project.category;
        $("#modal-preview-title").textContent = project.title;
        $("#modal-title").textContent = project.title;
        $("#modal-description").textContent = project.description;

        const courseLine = $("#modal-course");
        if (courseLine) {
            courseLine.textContent = project.course ? "Course: " + project.course : "";
            courseLine.hidden = !project.course;
        }

        $("#modal-filecount").textContent = project.fileCount;

        $("#modal-highlights").innerHTML = project.highlights
            .map((item) => "<li>" + item + "</li>")
            .join("");

        $("#modal-tech").innerHTML = project.tech
            .map((item) => "<i>" + item + "</i>")
            .join("");

        $("#modal-actions").innerHTML = project.links
            .map((link) =>
                '<a href="' + link.url + '" target="_blank" rel="noopener noreferrer">' +
                '<i class="' + link.icon + '"></i>' + link.label + "</a>"
            )
            .join("");

        if (modalWindow) modalWindow.style.setProperty("--modal-colour", project.colour);
        const preview = $(".project-preview");
        if (preview) preview.style.setProperty("--modal-colour", project.colour);

        modal.hidden = false;
        document.body.style.overflow = "hidden";
        const closeBtn = $("#modal-close");
        if (closeBtn) closeBtn.focus();
    }

    function closeProject() {
        if (!modal) return;
        modal.hidden = true;
        document.body.style.overflow = "";
        if (lastFocused && lastFocused.focus) lastFocused.focus();
    }

    if (modal) {
        modal.addEventListener("click", (event) => {
            if (event.target === modal) closeProject();
        });
        const closeBtn = $("#modal-close");
        if (closeBtn) closeBtn.addEventListener("click", closeProject);
    }

    document.addEventListener("keydown", (event) => {
        if (event.key === "Escape" && modal && !modal.hidden) closeProject();
    });

    // The quest should be a bonus, never a wall between a visitor and the work.
    const lockWarning = $("#projects-lock");
    if (lockWarning) {
        const skip = document.createElement("button");
        skip.type = "button";
        skip.className = "pixel-link";
        skip.style.marginTop = "0";
        skip.innerHTML = '<i class="fa-solid fa-unlock"></i> Skip quest &amp; unlock archive';
        skip.addEventListener("click", () => {
            completed = IDS.slice();
            carriedId = null;
            renderStations();
            renderProgress();
            renderDetails();
        });
        lockWarning.appendChild(skip);
    }

    /* =====================================================
       CASSETTE ABOUT
       ===================================================== */
    const lyrics = $$("#cassette-lyrics p");
    const tape = $("#cassette-tape");
    const eq = $("#cassette-eq");
    const cassetteDot = $("#cassette-dot");
    const playBtn = $("#cassette-play");
    const trackLabel = $("#cassette-track");
    const timeLabel = $("#cassette-time");

    const TRACK_NAMES = [
        "TRACK 01 — WHO I AM",
        "TRACK 02 — WHAT I LOVE",
        "TRACK 03 — THE THESIS",
        "TRACK 04 — WHAT I BUILD",
        "TRACK 05 — HOW I GREW",
        "TRACK 06 — WHAT'S NEXT"
    ];

    let lineIndex = 0;
    let playing = false;
    let lineTimer = null;
    let seconds = 0;
    let clockTimer = null;

    const paintLines = () => {
        lyrics.forEach((line, index) => {
            line.classList.toggle("is-active", index === lineIndex);
            line.classList.toggle("is-past", index < lineIndex);
        });
        if (trackLabel) trackLabel.textContent = TRACK_NAMES[lineIndex] || TRACK_NAMES[0];
    };

    const formatTime = (total) => {
        const m = String(Math.floor(total / 60)).padStart(2, "0");
        const s = String(total % 60).padStart(2, "0");
        return m + ":" + s;
    };

    const setPlaying = (state) => {
        playing = state;
        if (tape) tape.classList.toggle("is-playing", state);
        if (eq) eq.classList.toggle("is-live", state);
        if (cassetteDot) cassetteDot.classList.toggle("is-live", state);
        if (playBtn) {
            playBtn.innerHTML = state
                ? '<i class="fa-solid fa-pause"></i>'
                : '<i class="fa-solid fa-play"></i>';
            playBtn.setAttribute("aria-label", state ? "Pause tape" : "Play tape");
        }

        clearInterval(lineTimer);
        clearInterval(clockTimer);

        if (!state) return;

        lineTimer = setInterval(() => {
            lineIndex += 1;
            if (lineIndex >= lyrics.length) {
                lineIndex = lyrics.length - 1;
                paintLines();
                setPlaying(false);
                return;
            }
            paintLines();
        }, 5200);

        clockTimer = setInterval(() => {
            seconds += 1;
            if (timeLabel) timeLabel.textContent = formatTime(seconds);
        }, 1000);
    };

    if (playBtn) playBtn.addEventListener("click", () => setPlaying(!playing));

    const stepLine = (delta) => {
        if (!lyrics.length) return;
        lineIndex = (lineIndex + delta + lyrics.length) % lyrics.length;
        paintLines();
    };

    const prevBtn = $("#cassette-prev");
    const nextBtn = $("#cassette-next");
    if (prevBtn) prevBtn.addEventListener("click", () => stepLine(-1));
    if (nextBtn) nextBtn.addEventListener("click", () => stepLine(1));

    paintLines();

    /* =====================================================
       SKILL ORBIT
       ===================================================== */
    const ORBIT_SKILLS = [
        "Python", "Java", "C++", "React", "Spring Boot", "MySQL",
        "TypeScript", "PHP", "Pandas", "TensorFlow", "Figma", "Git",
        "Jira", "Arduino", "Scikit-Learn", "SQL"
    ];

    const orbitItems = $("#orbit-items");
    if (orbitItems) {
        // Percentage translations resolve against the chip, not the ring, so the
        // orbit position is computed here and written as left/top percentages.
        const radii = [30, 40, 46];
        orbitItems.innerHTML = ORBIT_SKILLS.map((skill, index) => {
            const angle = ((360 / ORBIT_SKILLS.length) * index * Math.PI) / 180;
            const radius = radii[index % radii.length];
            const left = (50 + radius * Math.cos(angle)).toFixed(2);
            const top = (50 + radius * Math.sin(angle)).toFixed(2);
            return (
                '<span class="orbit-chip" style="--left:' + left + "%;--top:" + top + '%">' +
                '<span class="orbit-chip-inner">' + skill + "</span></span>"
            );
        }).join("");
    }

    /* =====================================================
       REVEAL + MISC
       ===================================================== */
    $$(".pixel-card, .pixel-timeline-card, .contact-card, .folder, .cassette-player, .section-heading")
        .forEach((el) => el.classList.add("reveal"));

    if ("IntersectionObserver" in window) {
        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        entry.target.classList.add("is-visible");
                        observer.unobserve(entry.target);
                    }
                });
            },
            { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
        );
        $$(".reveal").forEach((el) => observer.observe(el));
    } else {
        $$(".reveal").forEach((el) => el.classList.add("is-visible"));
    }

    const footerTime = $("#footer-time");
    const updateFooter = () => {
        if (!footerTime) return;
        const now = new Date();
        const time = now.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
        footerTime.textContent =
            "GAME SAVED · DHAKA " + time + " · © " + now.getFullYear() + " MARJIA ISLAM";
    };
    updateFooter();
    setInterval(updateFooter, 30000);

    // Sparkle cursor, pointer devices only.
    const cursor = $(".magic-cursor");
    if (cursor && window.matchMedia("(pointer: fine)").matches) {
        let raf = null;
        window.addEventListener("pointermove", (event) => {
            if (raf) return;
            const { clientX, clientY } = event;
            raf = requestAnimationFrame(() => {
                cursor.style.transform = "translate(" + (clientX - 7) + "px," + (clientY - 7) + "px)";
                cursor.classList.add("is-visible");
                raf = null;
            });
        });
        document.addEventListener("mouseleave", () => cursor.classList.remove("is-visible"));
    }

    window.addEventListener("scroll", syncActiveTab, { passive: true });

    /* =====================================================
       BOOT
       ===================================================== */
    buildFolders();
    resetPositions();
    renderStations();
    renderProgress();
    renderDetails();
    syncActiveTab();
})();
