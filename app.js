// Robusto iniciador de la aplicación
function initApp() {
    try {
        // ---- LaTeX Rendereing ----
    const renderMath = () => { if (window.MathJax) { MathJax.typesetPromise(); } };

    // ---- Accordion Logic ----
    const accordions = document.querySelectorAll('.accordion-header');
    accordions.forEach(acc => {
        acc.addEventListener('click', () => {
            const content = acc.nextElementSibling;
            if (acc.classList.contains('active')) {
                acc.classList.remove('active');
                content.classList.remove('open');
            } else {
                accordions.forEach(a => { a.classList.remove('active'); a.nextElementSibling.classList.remove('open'); });
                acc.classList.add('active');
                content.classList.add('open');
            }
        });
    });

    // ---- Navigation Logic ----
    const subNavLinks = document.querySelectorAll('.sub-nav-links li');
    const directLinks = document.querySelectorAll('.direct-link');
    const viewContent = document.getElementById('view-content');
    const viewDetail = document.getElementById('view-detail');
    const viewCalculator = document.getElementById('view-calculator');
    const theoryContainer = document.getElementById('theory-container');
    const exerciseGrid = document.getElementById('exercise-grid');
    const contentTitle = document.getElementById('content-title');
    const contentSubtitle = document.getElementById('content-subtitle');

    function clearActiveLinks() {
        subNavLinks.forEach(l => l.classList.remove('active'));
        directLinks.forEach(l => l.classList.remove('active'));
    }

    subNavLinks.forEach(link => {
        link.addEventListener('click', () => {
            clearActiveLinks();
            link.classList.add('active');
            viewCalculator.classList.remove('active');
            viewDetail.classList.remove('active');
            viewContent.classList.add('active');

            const action = link.getAttribute('data-action');
            const type = link.getAttribute('data-type');
            const labelText = link.innerText;

            if (action === 'teoria') {
                theoryContainer.classList.remove('hidden');
                exerciseGrid.classList.add('hidden');
                contentTitle.innerText = `Teoría: ${type === 'espejos' ? 'Espejos Esféricos' : 'Lentes Delgadas y El Ojo'}`;
                contentSubtitle.innerText = 'Conceptos clave, fórmulas y convenios (DIN 1335).';
                theoryContainer.innerHTML = teoria[type];
                renderMath();
            } else if (action === 'ejercicios') {
                theoryContainer.classList.add('hidden');
                exerciseGrid.classList.remove('hidden');
                contentTitle.innerText = `Ejercicios: ${labelText}`;
                contentSubtitle.innerText = 'Selección de casos reales de EBAU Madrid resueltos paso a paso.';
                renderGrid(type);
            }
        });
    });

    directLinks.forEach(link => {
        link.addEventListener('click', () => {
            clearActiveLinks();
            link.classList.add('active');
            viewContent.classList.remove('active');
            viewDetail.classList.remove('active');
            viewCalculator.classList.add('active');
            btnCalc.click();
        });
    });

    // ---- Grids and details ----
    function renderGrid(category) {
        exerciseGrid.innerHTML = '';
        const items = exercises.filter(e => e.category === category);
        if(items.length === 0) {
            exerciseGrid.innerHTML = '<p>No hay ejercicios disponibles para esta categoría.</p>';
            return;
        }

        items.forEach(ex => {
            const card = document.createElement('div');
            card.className = 'exercise-card';
            card.innerHTML = `
                <span class="tag">${ex.year}</span>
                <h3>${category.replace('_', ' ').toUpperCase()}</h3>
                <p>${ex.statement}</p>
            `;
            card.addEventListener('click', () => {
                viewContent.classList.remove('active');
                viewDetail.classList.add('active');
                document.getElementById('exercise-detail-content').innerHTML = `
                    <span class="tag">${ex.year}</span>
                    <h2>${category.replace('_', ' ').toUpperCase()}</h2>
                    <div class="glass-panel" style="margin-bottom:20px; border-color: rgba(255,255,255,0.2)">
                        <p style="font-size: 1.1rem"><b>Enunciado:</b><br>${ex.statement}</p>
                    </div>
                    <div class="glass-panel" style="background: rgba(108, 92, 231, 0.05); border-left: 5px solid var(--accent)">
                        <h3 style="color:#a29bfe; margin-bottom: 10px">Resolución:</h3>
                        ${ex.solution}
                    </div>
                `;
                renderMath();
            });
            exerciseGrid.appendChild(card);
        });
        renderMath();
    }

    document.getElementById('back-to-list').addEventListener('click', () => {
        viewDetail.classList.remove('active');
        viewContent.classList.add('active');
    });

    // ---- SMart AI Chatbot Logic ----
    const chatWidget = document.getElementById('chatbot-widget');
    const chatTrigger = document.getElementById('chatbot-trigger');
    const chatClose = document.getElementById('chat-toggle-btn');
    const chatMessages = document.getElementById('chat-messages');
    const chatInput = document.getElementById('chat-input-text');
    const chatSend = document.getElementById('chat-send-btn');

    chatTrigger.addEventListener('click', () => chatWidget.classList.remove('closed'));
    chatClose.addEventListener('click', () => chatWidget.classList.add('closed'));

    const botResponses = [
        { keys: ['din', 'convenio', 'signo', 'norma'], ans: '<b>Convenio DIN 1335:</b> Luz izq a dcha. Vértice=origen. Izquierda=-, Derecha=+. Arriba=+, Abajo=-.' },
        { keys: ['espejo formula', 'espejo ecuacion', 'formula espejo'], ans: '<b>$1/s\' + 1/s = 1/f = 2/R$</b><br>Espejos cóncavos R negativo! Aumento <b>$M = -s\'/s$</b>.' },
        { keys: ['lente formula', 'lente ecuacion', 'gauss'], ans: '<b>$1/s\' - 1/s = 1/f\'$</b><br>Lleva un SIGNO MENOS. El aumento aquí no lo lleva: <b>$M = s\'/s$</b>.' },
        { keys: ['potencia', 'dioptria'], ans: 'Potencia es <b>$P = 1/f\'$</b>. ¡Cuidado: $f\'$ DEBE estar en metros para que el resultado sea Dioptrías!' },
        { keys: ['sistema', 'dos lentes', 'lentes juntas'], ans: 'Para sistemas de lentes: La lente 2 toma como objeto a la imagen de la lente 1. Ojo: $s_2 = s\'_1 - d$. El aumento total es el producto $M_T = M_1 \\cdot M_2$.' }
    ];

    function handleChat() {
        const text = chatInput.value.trim().toLowerCase();
        if (!text) return;

        chatMessages.innerHTML += `<div class="msg user">${text}</div>`;
        chatInput.value = '';

        let response = 'Intenta preguntar algo clave como "fórmula espejo", "gauss", "sistema", "potencia".';
        for (let item of botResponses) {
            if (item.keys.some(k => text.includes(k))) { response = item.ans; break; }
        }
        
        setTimeout(() => {
            chatMessages.innerHTML += `<div class="msg bot">${response}</div>`;
            chatMessages.scrollTop = chatMessages.scrollHeight;
            renderMath();
        }, 400);
    }
    chatSend.addEventListener('click', handleChat);
    chatInput.addEventListener('keypress', (e) => { if(e.key === 'Enter') handleChat(); });


    // ---- PHYSICS ENGINE EXACT SIMULATOR V3 (With Systems) ----
    const canvas = document.getElementById('ray-canvas');
    const ctx = canvas.getContext('2d');
    const btnCalc = document.getElementById('btn-calculate');
    const typeS = document.getElementById('calc-type');
    const sistemaGroup = document.getElementById('sistema-group');
    const focalLabel = document.getElementById('focal-label');
    const focalHint = document.getElementById('focal-hint');
    
    // UI toggles
    typeS.addEventListener('change', () => {
        let ty = typeS.value;
        if (ty === 'sistema_lentes') {
            sistemaGroup.classList.remove('hidden');
            focalLabel.innerHTML = "Focal de Lente 1 (|f'|) en cm:";
            focalHint.innerHTML = "Se sumirá como Convergente positiva y Divergente negativa si las mezclas. El input es el módulo.";
        } else {
            sistemaGroup.classList.add('hidden');
            focalLabel.innerHTML = "Radio / Focal en cm:";
            focalHint.innerHTML = ty.includes('lente') ? "Módulo |f'| de la Lente." : "Módulo |R| del Espejo.";
        }
    });

    // Solve logic
    btnCalc.addEventListener('click', () => {
        const type = document.getElementById('calc-type').value;
        const inputS = parseFloat(document.getElementById('calc-s').value);
        const y = parseFloat(document.getElementById('calc-y').value); 
        const inputF_raw = parseFloat(document.getElementById('calc-f').value);
        
        if (isNaN(inputS) || isNaN(inputF_raw) || isNaN(y)) return;

        let s = inputS;
        let htmlOutput = "";
        
        // Single element structures (Lenses and Mirrors)
        if (type !== 'sistema_lentes') {
            let R = null, f = 0, fp = 0; 
            let isMirror = type.startsWith('espejo');

            if (isMirror) {
                let absR = Math.abs(inputF_raw);
                R = type.includes('concavo') ? -absR : +absR;
                f = R / 2; 
                let val = (1/f) - (1/s);
                let sp = val === 0 ? Infinity : 1/val;
                let M = -sp/s;
                let isReal = sp < 0; 
                let yp = M * y; 

                htmlOutput += `<p>Espejo $E$: \\[ \\frac{1}{s'} + \\frac{1}{s} = \\frac{1}{f} \\text{ con } f = ${f} \\]</p>`;
                htmlOutput += `<p>\\[ s' = ${sp === Infinity ? '\\infty' : sp.toFixed(2)} \\text{ cm}\\]</p>`;
                if (isFinite(sp)) {
                    htmlOutput += `<p>\\[ M = -\\frac{s'}{s} = ${M.toFixed(3)} \\implies y' = ${yp.toFixed(2)} \\text{ cm}\\]</p>`;
                }
                
                let nature = sp === Infinity ? "Paralelos al infinito." : `<strong>${isReal ? 'Real' : 'Virtual'}</strong>, <strong>${M > 0 ? 'Derecha' : 'Invertida'}</strong>.`;
                document.getElementById('calc-output').innerHTML = htmlOutput + `<div class="result-item" style="border-left-color: var(--success); margin-top:20px;">Características: <br> ${nature}</div>`;
                
                drawExactRayDiagramMirror(s, y, f, R, sp, yp);

            } else {
                let absFp = Math.abs(inputF_raw);
                fp = type.includes('convergente') ? +absFp : -absFp;
                f = -fp; 
                let P = 1 / (fp / 100);

                let val = (1/fp) + (1/s);
                let sp = val === 0 ? Infinity : 1/val;
                let M = sp/s;
                let isReal = sp > 0; 
                let yp = M * y;

                htmlOutput += `<p>Lente: \\[ \\frac{1}{s'} - \\frac{1}{s} = \\frac{1}{f'} \\text{ con } f' = ${fp} \\text{ cm} \\]</p>`;
                htmlOutput += `<p><b>Potencia:</b> \\[ P = \\frac{1}{${fp/100}} = ${(P).toFixed(2)} \\text{ Dioptrías} \\]</p>`;
                htmlOutput += `<p>\\[ s' = ${sp === Infinity ? '\\infty' : sp.toFixed(2)} \\text{ cm}\\]</p>`;
                if (isFinite(sp)) {
                    htmlOutput += `<p>\\[ M = \\frac{s'}{s} = ${M.toFixed(3)} \\implies y' = ${yp.toFixed(2)} \\text{ cm}\\]</p>`;
                }
                
                let nature = sp === Infinity ? "Paralelos al infinito." : `<strong>${isReal ? 'Real' : 'Virtual'}</strong>, <strong>${M > 0 ? 'Derecha' : 'Invertida'}</strong>.`;
                document.getElementById('calc-output').innerHTML = htmlOutput + `<div class="result-item" style="border-left-color: var(--warning); margin-top:20px;">Características: <br> ${nature}</div>`;
                
                drawExactRayDiagramLens(s, y, f, fp, sp, yp);
            }
        } else {
            // === SISTEMA DE LENTES ===
            const type2 = document.getElementById('calc-type-2').value;
            const inputF2_raw = parseFloat(document.getElementById('calc-f2').value);
            const d = parseFloat(document.getElementById('calc-d').value);
            
            // Lente 1 (convergente fijo para la metafora si es módulo, lo derivamos tipo 1)
            let fP1 = Math.abs(inputF_raw); // Assume convergente si es simple 'sistema' o usa un select L1 extra. 
            // In layout it says "Módulo |f'|", we'll default L1 to Convergent given UI limits, or let user set it negative. Let's look at negative input:
            let f1_p = inputF_raw; // Si introduce negativo, es divergente
            let f1 = -f1_p;
            let P1 = 1 / (f1_p / 100);

            let val1 = (1/f1_p) + (1/s);
            let sp1 = val1 === 0 ? Infinity : 1/val1;
            let M1 = sp1 === Infinity ? 1 : sp1/s;
            let yp1 = M1 * y;

            // Lente 2
            let absFp2 = Math.abs(inputF2_raw);
            let f2_p = type2.includes('convergente') ? absFp2 : -absFp2;
            let f2 = -f2_p;
            let P2 = 1 / (f2_p / 100);
            
            let s2 = sp1 === Infinity ? -Infinity : sp1 - d; 
            let sp2, M2 = 1, yp2 = yp1, isRealTotal;

            if (s2 === -Infinity) {
                // parallel rays hitting L2. Form at L2's focal point
                sp2 = f2_p;
                yp2 = 0; // Point
                M2 = 0;
            } else {
                let val2 = (1/f2_p) + (1/s2);
                sp2 = val2 === 0 ? Infinity : 1/val2;
                M2 = sp2/s2;
                yp2 = M2 * yp1;
            }
            
            let Mt = M1 * M2;
            isRealTotal = sp2 > 0;

            htmlOutput += `<h4>--- LENTE 1 ---</h4>`;
            htmlOutput += `<p>Focal $f'_1 = ${f1_p}$ cm, $P_1 = ${P1.toFixed(2)}$ D</p>`;
            htmlOutput += `<p>\\[ \\frac{1}{s'_1} - \\frac{1}{${s}} = \\frac{1}{${f1_p}} \\implies s'_1 = ${sp1 === Infinity ? '\\infty' : sp1.toFixed(2)} \\text{ cm}\\]</p>`;
            
            htmlOutput += `<h4>--- LENTE 2 ---</h4>`;
            htmlOutput += `<p>Focal $f'_2 = ${f2_p}$ cm, $P_2 = ${P2.toFixed(2)}$ D, Separadas $d = ${d}$ cm</p>`;
            if (s2 !== -Infinity) {
                htmlOutput += `<p>La imagen $I_1$ se convierte en Objeto 2: \\[ s_2 = s'_1 - d = ${sp1.toFixed(2)} - ${d} = ${s2.toFixed(2)} \\text{ cm}\\]</p>`;
                htmlOutput += `<p>\\[ \\frac{1}{s'_2} - \\frac{1}{(${s2.toFixed(2)})} = \\frac{1}{${f2_p}} \\implies s'_2 = ${sp2 === Infinity ? '\\infty' : sp2.toFixed(2)} \\text{ cm}\\]</p>`;
            } else {
                 htmlOutput += `<p>La imagen $I_1$ está en $\\infty$, los rayos entran a $L_2$ paralelos: \\[ s'_2 = f'_2 = ${f2_p} \\text{ cm}\\]</p>`;
            }

            htmlOutput += `<h4>--- TOTAL SISTEMA ---</h4>`;
            htmlOutput += `<p>Potencia Total (Aproximada): \\[ P_T = P_1 + P_2 = ${(P1+P2).toFixed(2)} \\text{ D} \\]</p>`;
            if (isFinite(sp2)) {
                htmlOutput += `<p>\\[ M_T = M_1 \\cdot M_2 = ${M1.toFixed(2)} \\cdot ${M2.toFixed(2)} = ${Mt.toFixed(2)} \\]</p>`;
                htmlOutput += `<p>Tamaño Final: \\[ y'_2 = M_T \\cdot y = ${Mt.toFixed(2)} \\cdot ${y} = ${yp2.toFixed(2)} \\text{ cm} \\]</p>`;
            }

            document.getElementById('calc-output').innerHTML = htmlOutput;
            drawExactRayDiagramSystem(s, y, f1, f1_p, d, f2, f2_p, sp1, yp1, s2, sp2, yp2);
        }
        
        renderMath();
    });

    // Drawing utils
    function drawAxisAndArrow(ctx, cmToX, cmToY, yBase, s, y, sp, yp, colorStart, colorEnd) {
        // Objeto
        drawSolidArrow(ctx, cmToX(s), cmToY(0), cmToX(s), cmToY(y), colorStart, " O");
        // Imagen
        if (isFinite(sp)) {
            drawSolidArrow(ctx, cmToX(sp), cmToY(0), cmToX(sp), cmToY(yp), colorEnd, " I");
        }
    }

    function drawSolidArrow(ctx, fx, fy, tx, ty, color, label) {
        if (fy === ty || !isFinite(ty)) return;
        var hlen = 12; var angle = Math.atan2(ty-fy, tx-fx);
        ctx.beginPath(); ctx.moveTo(fx, fy); ctx.lineTo(tx, ty);
        ctx.moveTo(tx, ty); ctx.lineTo(tx - hlen*Math.cos(angle-Math.PI/6), ty - hlen*Math.sin(angle-Math.PI/6));
        ctx.lineTo(tx - hlen*Math.cos(angle+Math.PI/6), ty - hlen*Math.sin(angle+Math.PI/6)); ctx.lineTo(tx,ty);
        ctx.fillStyle = color; ctx.fill();
        ctx.moveTo(fx, fy); ctx.lineTo(tx, ty); ctx.strokeStyle = color; ctx.lineWidth = 4; ctx.stroke();
        if (label) { ctx.font = "bold 16px Inter"; ctx.fillText(label, tx + 5, ty + (ty < fy ? -5 : 15)); }
    }

    // MIRRORS
    function drawExactRayDiagramMirror(s, y, f, R, sp, yp) {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        let cx = canvas.width / 2, cy = canvas.height / 2;
        ctx.strokeStyle = "rgba(255,255,255,0.2)"; ctx.beginPath(); ctx.moveTo(0, cy); ctx.lineTo(canvas.width, cy); ctx.stroke();

        let maxDist = Math.max(Math.abs(s), Math.abs(R)*1.2, isFinite(sp) ? Math.abs(sp)*1.2 : 50);
        let scale = (canvas.width/2 - 60) / (maxDist || 1);
        let h_scale = (cy - 30) / (Math.max(Math.abs(y), isFinite(yp) ? Math.abs(yp) : Math.abs(y)) || 1);
        
        const X = cm => cx + cm * scale; const Y = cm => cy - cm * h_scale;

        ctx.lineWidth = 3; ctx.strokeStyle = "#00cec9";
        ctx.beginPath(); ctx.moveTo(X(0), cy + 150); ctx.lineTo(X(0), cy - 150); ctx.stroke();
        
        ctx.beginPath();
        let ar = Math.max(40, Math.min(Math.abs(R*scale), 900));
        let centerX_visual = R < 0 ? X(0) + ar : X(0) - ar;
        ctx.arc(centerX_visual, cy, ar, R < 0 ? -Math.PI/6 : 5*Math.PI/6, R < 0 ? Math.PI/6 : 7*Math.PI/6, false);
        ctx.stroke();

        ctx.fillStyle = "violet"; ctx.beginPath(); ctx.arc(X(f), cy, 4,0,Math.PI*2); ctx.fill(); ctx.fillText("F", X(f)-5, cy+20);
        ctx.fillStyle = "purple"; ctx.beginPath(); ctx.arc(X(R), cy, 4,0,Math.PI*2); ctx.fill(); ctx.fillText("C", X(R)-5, cy+20);

        drawAxisAndArrow(ctx, X, Y, y, s, y, sp, yp, "yellow", "#00b894");

        const seg = (x1, y1, x2, y2, c, d=false) => {
            ctx.beginPath(); ctx.moveTo(X(x1), Y(y1)); ctx.lineTo(X(x2), Y(y2));
            ctx.strokeStyle=c; ctx.lineWidth=1.5; if(d){ctx.setLineDash([4,4]); ctx.globalAlpha=0.5;}
            ctx.stroke(); ctx.setLineDash([]); ctx.globalAlpha=1;
        };

        // Rayos
        seg(s, y, 0, y, "magenta"); 
        let m1 = -y/f; 
        seg(0, y, s-(maxDist), y + m1*(s-(maxDist)), "magenta"); 
        if (sp > 0) seg(0, y, sp+50, y + m1*(sp+50), "magenta", true);

        let m2 = (0-y)/(R-s); let hitC = y - m2*s; 
        seg(s, y, 0, hitC, "cyan"); seg(0, hitC, s-(maxDist), hitC + m2*(s-(maxDist)), "cyan");
        if (sp > 0) seg(0, hitC, sp+50, hitC + m2*(sp+50), "cyan", true); else seg(0, hitC, sp, yp, "cyan");

        let m3 = (0-y)/(f-s); let hitF = y - m3*s;
        seg(s, y, 0, hitF, "yellow"); seg(0, hitF, s-(maxDist), hitF, "yellow"); 
        if (sp > 0) seg(0, hitF, sp+50, hitF, "yellow", true); 
    }

    // LENSES (Single)
    function drawExactRayDiagramLens(s, y, f, fp, sp, yp) {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        let cx = canvas.width / 2, cy = canvas.height / 2;
        ctx.strokeStyle = "rgba(255,255,255,0.2)"; ctx.beginPath(); ctx.moveTo(0, cy); ctx.lineTo(canvas.width, cy); ctx.stroke();

        let maxDist = Math.max(Math.abs(s), Math.abs(fp)*2, isFinite(sp) ? Math.abs(sp)*1.2 : 50);
        let scale = (canvas.width/2 - 60) / (maxDist || 1);
        let h_scale = (cy - 30) / (Math.max(Math.abs(y), isFinite(yp) ? Math.abs(yp) : Math.abs(y)) || 1);
        const X = cm => cx + cm * scale; const Y = cm => cy - cm * h_scale;

        ctx.lineWidth = 3; ctx.strokeStyle = fp > 0 ? "#a29bfe" : "#ff7675";
        ctx.beginPath(); ctx.moveTo(X(0), cy + 150); ctx.lineTo(X(0), cy - 150); ctx.stroke();
        ctx.fillStyle = ctx.strokeStyle;
        if (fp > 0) { ctx.moveTo(X(0),cy-160); ctx.lineTo(X(0)-10,cy-150); ctx.lineTo(X(0)+10,cy-150); ctx.fill(); ctx.moveTo(X(0),cy+160); ctx.lineTo(X(0)-10,cy+150); ctx.lineTo(X(0)+10,cy+150); ctx.fill(); }
        else { ctx.moveTo(X(0),cy-140); ctx.lineTo(X(0)-10,cy-150); ctx.lineTo(X(0)+10,cy-150); ctx.fill(); ctx.moveTo(X(0),cy+140); ctx.lineTo(X(0)-10,cy+150); ctx.lineTo(X(0)+10,cy+150); ctx.fill(); }

        ctx.fillStyle = "red"; ctx.beginPath(); ctx.arc(X(f), cy, 4,0,Math.PI*2); ctx.fill(); ctx.fillText("F", X(f)-5, cy+20);
        ctx.fillStyle = "blue"; ctx.beginPath(); ctx.arc(X(fp), cy, 4,0,Math.PI*2); ctx.fill(); ctx.fillText("F'", X(fp)-5, cy+20);

        drawAxisAndArrow(ctx, X, Y, y, s, y, sp, yp, "yellow", "#00b894");

        const seg = (x1, y1, x2, y2, c, d=false) => { ctx.beginPath(); ctx.moveTo(X(x1), Y(y1)); ctx.lineTo(X(x2), Y(y2)); ctx.strokeStyle=c; ctx.lineWidth=1.5; if(d){ctx.setLineDash([4,4]); ctx.globalAlpha=0.5;} ctx.stroke(); ctx.setLineDash([]); ctx.globalAlpha=1; };

        // Ray 1: Magenta
        seg(s, y, 0, y, "magenta"); let m1 = (0-y)/(fp-0); 
        seg(0, y, sp>0 ? sp+(maxDist) : sp-(maxDist), y + m1*(sp>0 ? sp+(maxDist) : sp-(maxDist)), "magenta"); 
        if (sp < 0) seg(0, y, sp-50, y + m1*(sp-50), "magenta", true);

        // Ray 2: Cyan
        let m2 = y/s; seg(s, y, sp>0 ? sp+(maxDist):0, sp>0 ? (sp+(maxDist))*m2 : 0, "cyan");
        if (sp < 0) seg(0, 0, sp-50, m2*(sp-50), "cyan", true);

        // Ray 3: Yellow
        let m3 = (0-y)/(f-s); let hitF = y - m3*s;
        seg(s, y, 0, hitF, "yellow"); seg(0, hitF, sp>0 ? sp+(maxDist) : sp-(maxDist), hitF, "yellow");
        if (sp < 0) seg(0, hitF, sp-50, hitF, "yellow", true);
    }

    // SYSTEMS OF LENSES
    function drawExactRayDiagramSystem(s, y, f1, fp1, d, f2, fp2, sp1, yp1, s2, sp2, yp2) {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        let paddingLeft = 100; // offset system back physically
        
        let maxX = Math.max(Math.abs(s), d + Math.abs(fp2)*2, isFinite(sp2) ? Math.abs(d+sp2)*1.2 : 50, isFinite(sp1) ? Math.abs(sp1)*1.2 : 50);
        let scale = (canvas.width - paddingLeft*2) / (maxX*2 || 1);
        let cy = canvas.height / 2;
        let h_scale = (cy - 30) / (Math.max(Math.abs(y), Math.abs(yp1), Math.abs(yp2)) || 1);
        
        const X = cm => paddingLeft + (cm - s) * scale; // s is at left
        const Y = cm => cy - cm * h_scale;

        ctx.strokeStyle = "rgba(255,255,255,0.2)"; ctx.beginPath(); ctx.moveTo(0, cy); ctx.lineTo(canvas.width, cy); ctx.stroke();

        let l1x = 0;
        let l2x = d;

        // Draw L1
        ctx.lineWidth = 3; ctx.strokeStyle = fp1 > 0 ? "#a29bfe" : "#ff7675";
        ctx.beginPath(); ctx.moveTo(X(l1x), cy + 120); ctx.lineTo(X(l1x), cy - 120); ctx.stroke();
        ctx.fillText("L1", X(l1x)+5, cy-125);

        // Draw L2
        ctx.strokeStyle = fp2 > 0 ? "#a29bfe" : "#ff7675";
        ctx.beginPath(); ctx.moveTo(X(l2x), cy + 120); ctx.lineTo(X(l2x), cy - 120); ctx.stroke();
        ctx.fillText("L2", X(l2x)+5, cy-125);

        // Focal points L1
        ctx.fillStyle = "red"; ctx.beginPath(); ctx.arc(X(l1x+f1), cy, 3,0,Math.PI*2); ctx.fill(); ctx.fillText("F1", X(l1x+f1)-5, cy+15);
        ctx.beginPath(); ctx.arc(X(l1x+fp1), cy, 3,0,Math.PI*2); ctx.fill(); ctx.fillText("F1'", X(l1x+fp1)-5, cy+15);
        // Focal points L2
        ctx.fillStyle = "blue"; ctx.beginPath(); ctx.arc(X(l2x+f2), cy, 3,0,Math.PI*2); ctx.fill(); ctx.fillText("F2", X(l2x+f2)-5, cy+15);
        ctx.beginPath(); ctx.arc(X(l2x+fp2), cy, 3,0,Math.PI*2); ctx.fill(); ctx.fillText("F2'", X(l2x+fp2)-5, cy+15);

        // Objects
        drawSolidArrow(ctx, X(s), Y(0), X(s), Y(y), "yellow", "O");
        drawSolidArrow(ctx, X(sp1), Y(0), X(sp1), Y(yp1), "rgba(255, 100, 100, 0.5)", "I1"); // Intermediate
        drawSolidArrow(ctx, X(l2x + sp2), Y(0), X(l2x + sp2), Y(yp2), "#00b894", "I2"); // Final

        // Rays L1 (Just principal 1 to show interaction)
        ctx.lineWidth = 1.5; ctx.strokeStyle = "magenta";
        ctx.beginPath(); ctx.moveTo(X(s), Y(y)); ctx.lineTo(X(l1x), Y(y)); ctx.stroke();
        let m1 = (0-y)/fp1; 
        ctx.lineTo(X(l1x + sp1), Y(yp1)); ctx.stroke();
        
        // Ray L2. Pick up from I1
        ctx.strokeStyle = "cyan";
        ctx.beginPath(); ctx.moveTo(X(sp1), Y(yp1)); ctx.lineTo(X(l2x), Y(yp1)); ctx.stroke();
        let m2 = (0-yp1)/fp2;
        ctx.lineTo(X(l2x + sp2), Y(yp2)); ctx.stroke();
    }
    
    } catch (e) {
        document.body.innerHTML += `<div style="background:red;color:white;padding:20px;position:fixed;bottom:0;left:0;width:100%;z-index:99999;"><b>Error fatal de JavaScript:</b> ${e.message}<br>${e.stack}</div>`;
        console.error("Error fatal:", e);
    }
}

// Ejecutar inmediatamente si ya cargó, o esperar al evento DOM
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initApp);
} else {
    initApp();
}
