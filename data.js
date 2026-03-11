const teoria = {
    espejos: `
        <h2>Teoría de Espejos Esféricos (Convenio DIN 1335)</h2>
        <p>Un espejo esférico es una porción de superficie esférica reflectante. Según el convenio DIN, la luz incidente viaja de izquierda a derecha. El vértice del espejo (punto central donde corta al eje óptico) se toma como origen de coordenadas (0,0).</p>
        
        <h3>Fórmulas Clave</h3>
        <ul>
            <li><b>Ecuación Fundamental del Espejo Esférico:</b> \\[ \\frac{1}{s'} + \\frac{1}{s} = \\frac{1}{f} = \\frac{2}{R} \\]
                <br><em>Sirve para:</em> Calcular la posición de la imagen ($s'$), la posición del objeto ($s$), la focal ($f$) o el radio de curvatura ($R$) si se conocen los demás datos. Recuerda que para espejos, el foco ($F$) y el centro de curvatura ($C$) están en un mismo lado.
            </li>
            <li><b>Aumento Lateral ($M$):</b> \\[ M = \\frac{y'}{y} = -\\frac{s'}{s} \\]
                <br><em>Sirve para:</em> Averiguar el tamaño de la imagen ($y'$), si está derecha ($M>0$) o invertida ($M<0$) y si es mayor o menor ($|M|$).
            </li>
        </ul>

        <h3>Parámetros y Signos</h3>
        <ul>
            <li><b>Centro de curvatura ($C$):</b> Centro de la esfera.</li>
            <li><b>Foco ($F$):</b> Punto medio donde convergen rayos paralelos, $f = R/2$.</li>
            <li><b>Espejo Cóncavo:</b> Superficie hundida hacia adentro. Centro a la izquierda del vértice $\\implies R < 0$ y $f < 0$. Forman imágenes reales (excepto si el objeto está muy cerca, $ |s| < |f| $).</li>
            <li><b>Espejo Convexo:</b> Superficie abombada hacia afuera (como retrovisores o espejos de garaje). Centro a la derecha del vértice $\\implies R > 0$ y $f > 0$. <b>Siempre</b> forman imágenes virtuales, derechas y más pequeñas.</li>
            <li><b>Imágenes en espejos:</b> Las imágenes Reales se forman a la <b>izquierda</b> ($s' < 0$) donde pueden ser recogidas en una pantalla. Las Virtuales se forman a la <b>derecha</b> ($s' > 0$) detrás del espejo.</li>
        </ul>
    `,
    lentes: `
        <h2>Teoría de Lentes Delgadas y El Ojo (DIN 1335)</h2>
        <p>Una lente delgada es un medio transparente (generalmente vidrio) limitado por dos superficies esféricas. Actúan refractando (desviando) la luz, no reflejándola.</p>
        
        <h3>Fórmulas Clave</h3>
        <ul>
            <li><b>Ecuación de las Lentes (Ecuación de Gauss):</b> \\[ \\frac{1}{s'} - \\frac{1}{s} = \\frac{1}{f'} \\]
                <br><em>Sirve para:</em> Relacionar la posición donde colocamos el objeto ($s$), dónde se forma su imagen ($s'$) y la distancia focal imagen de la lente ($f'$).
            </li>
            <li><b>Aumento Lateral ($M$):</b> \\[ M = \\frac{y'}{y} = \\frac{s'}{s} \\]
                <br><em>Sirve para:</em> Saber el tamaño y orientación de la imagen. *(¡Ojo! En lentes no lleva signo negativo la fracción $s'/s$)*.
            </li>
            <li><b>Fórmula del Constructor de Lentes:</b> \\[ \\frac{1}{f'} = (n-1) \\left( \\frac{1}{R_1} - \\frac{1}{R_2} \\right) \\]
                <br><em>Sirve para:</em> Calcular la focal ($f'$) de una lente a partir del índice de refracción del material ($n$) y de sus radios de curvatura ($R_1, R_2$).
            </li>
            <li><b>Potencia ($P$):</b> \\[ P = \\frac{1}{f'} \\]
                <br><em>Sirve para:</em> Medir cuánto "desvía" la lente. Se expresa en <b>Dioptrías (D)</b>, obligando a introducir $f'$ en <b>metros</b>.
            </li>
        </ul>

        <h3>Tipos de Lentes y El Ojo Humano</h3>
        <ul>
            <li><b>Lente Convergente (Positiva):</b> Más gruesa en el centro. Focal imagen a la derecha ($f' > 0$). Potencia $P > 0$. Pueden formar imágenes reales e invertidas, o virtuales, derechas y mayores (actuando como lupa).</li>
            <li><b>Lente Divergente (Negativa):</b> Más delgada en el centro. Focal imagen a la izquierda ($f' < 0$). Potencia $P < 0$. Las divergentes <b>siempre</b> arrojan una imagen Virtual, Derecha y Menor.</li>
            <li><b>Defecto de Visión: Miopía.</b> El ojo es demasiado convergente. El paciente no puede ver de lejos (su punto remoto $X_R$ está antes del infinito). Solución: Se usan <b>Lentes Divergentes</b> ($P < 0$) para crear una imagen virtual en su $X_R$ de los objetos provenientes del $-\\infty$.</li>
            <li><b>Defecto de Visión: Hipermetropía.</b> El ojo es poco convergente. No ve bien de cerca (punto próximo $X_P$ alejado de los 25cm habituales). Solución: Se usan <b>Lentes Convergentes</b> ($P > 0$) para traer los objetos desde 25cm hasta su verdadero $X_P$.</li>
        </ul>
    `
};

const exercises = [
    // --- ESPEJOS CONCAVOS ---
    {
        id: "ec1",
        category: "espejos_concavos",
        year: "EBAU Madrid - Junio 2021, Opción A, P4",
        statement: "Un objeto de 2 cm de altura se sitúa a 30 cm de un espejo cóncavo cuyo radio de curvatura es 40 cm. Calcule la posición y el tamaño de la imagen formada, e indique su naturaleza.",
        solution: `
            <p><b>Datos (DIN 1335):</b> $y = +2 \\text{ cm}$, $s = -30 \\text{ cm}$, cóncavo $\\implies R = -40 \\text{ cm}$ y  $f = R/2 = -20 \\text{ cm}$.</p>
            <p><b>1. Posición de la imagen ($s'$):</b></p>
            <p>\\[ \\frac{1}{s'} + \\frac{1}{s} = \\frac{1}{f} \\implies \\frac{1}{s'} + \\frac{1}{-30} = \\frac{1}{-20} \\]</p>
            <p>\\[ \\frac{1}{s'} = -\\frac{1}{20} + \\frac{1}{30} = \\frac{-3 + 2}{60} = -\\frac{1}{60} \\implies s' = -60 \\text{ cm} \\]</p>
            <p><b>2. Aumento y Tamaño:</b></p>
            <p>\\[ M = -\\frac{s'}{s} = -\\frac{-60}{-30} = -2 \\]</p>
            <p>\\[ y' = M \\cdot y = -2 \\cdot (+2) = -4 \\text{ cm} \\]</p>
            <p><b>Naturaleza:</b> Al ser $s' < 0$ se forma delante del espejo, luego es <b>Real</b>. Como $y' < 0$, está <b>Invertida</b>. Su valor absoluto es mayor que el objeto ($4 > 2$), es de <b>Mayor Tamaño</b>.</p>
        `
    },
    {
        id: "ec2",
        category: "espejos_concavos",
        year: "EBAU Madrid - Modelo 2019, Opción B, P4",
        statement: "Determine a qué distancia debe colocarse un objeto delante de un espejo cóncavo de 60 cm de radio para obtener una imagen virtual, derecha y tres veces mayor que el objeto.",
        solution: `
            <p><b>Datos:</b> Cóncavo $\\implies R = -60 \\text{ cm}$, por tanto $f = -30 \\text{ cm}$. Imagen virtual y derecha $\\implies$ Aumento $M = +3$.</p>
            <p><b>1. Planteamiento de Ecuaciones:</b></p>
            <p>\\[ M = -\\frac{s'}{s} = +3 \\implies s' = -3s \\]</p>
            <p><b>2. Cálculo de la posición del objeto ($s$):</b></p>
            <p>\\[ \\frac{1}{s'} + \\frac{1}{s} = \\frac{1}{f} \\implies \\frac{1}{-3s} + \\frac{1}{s} = \\frac{1}{-30} \\]</p>
            <p>Multiplicamos toda la ecuación por $3s$ para quitar denominadores (o hacemos el mcm que es $3s$):</p>
            <p>\\[ \\frac{-1 + 3}{3s} = -\\frac{1}{30} \\implies \\frac{2}{3s} = -\\frac{1}{30} \\]</p>
            <p>\\[ 3s = -60 \\implies s = -20 \\text{ cm} \\]</p>
            <p><b>Conclusión:</b> El objeto debe situarse a 20 cm a la izquierda del espejo. Para que la imagen de un espejo cóncavo sea virtual, el objeto debe estar entre el foco ($|f|=30\\text{cm}$) y el vértice.</p>
        `
    },
    {
        id: "ec3",
        category: "espejos_concavos",
        year: "EBAU Madrid - Septiembre 2017, Opción A, P4",
        statement: "Un espejo esférico cóncavo forma, de un objeto de 5 cm, una imagen real e invertida de 10 cm situada a 40 cm del espejo. Calcule la posición del objeto y el radio de curvatura del espejo.",
        solution: `
            <p><b>Datos:</b> $y = +5 \\text{ cm}$. Es una imagen real e invertida, lo que implica (DIN 1335) que el tamaño es negativo $y' = -10 \\text{ cm}$, y que la distancia de la imagen es negativa (a la izquierda) $s' = -40 \\text{ cm}$.</p>
            <p><b>1. Posición del objeto ($s$):</b></p>
            <p>Utilizamos el concepto de aumento lateral $M$ para ambas fórmulas:</p>
            <p>\\[ M = \\frac{y'}{y} = \\frac{-10}{5} = -2 \\]</p>
            <p>\\[ M = -\\frac{s'}{s} \\implies -2 = -\\frac{-40}{s} \\implies -2s = 40 \\implies s = -20 \\text{ cm} \\]</p>
            <p><b>2. Radio de Curvatura ($R$):</b></p>
            <p>Sabiendo $s$ y $s'$ aplicamos la ecuación fundamental:</p>
            <p>\\[ \\frac{1}{s'} + \\frac{1}{s} = \\frac{2}{R} \\implies \\frac{1}{-40} + \\frac{1}{-20} = \\frac{2}{R} \\]</p>
            <p>\\[ -\\frac{1}{40} - \\frac{2}{40} = -\\frac{3}{40} \\implies \\frac{2}{R} = -\\frac{3}{40} \\]</p>
            <p>\\[ -3R = 80 \\implies R = -26.67 \\text{ cm} \\]</p>
        `
    },

    // --- ESPEJOS CONVEXOS ---
    {
        id: "ex1",
        category: "espejos_convexos",
        year: "EBAU Madrid - Julio 2022, Opción B, P4",
        statement: "Un espejo retrovisor convexo tiene un radio de curvatura de 2 m. Un coche (objeto) de 1.5 m de altura se encuentra a 5 m del espejo. Determine la posición y el tamaño de la imagen formada.",
        solution: `
            <p><b>Datos de Espejo Convexo:</b> El centro está a la derecha $\\implies R = +200 \\text{ cm}$. Foco $f = +100 \\text{ cm}$. Objeto situado delante $\\implies s = -500 \\text{ cm}$. Tamaño $y = +150 \\text{ cm}$.</p>
            <p><b>1. Posición ($s'$):</b></p>
            <p>\\[ \\frac{1}{s'} + \\frac{1}{-500} = \\frac{1}{100} \\implies \\frac{1}{s'} = \\frac{1}{100} + \\frac{1}{500} \\]</p>
            <p>\\[ \\frac{1}{s'} = \\frac{5}{500} + \\frac{1}{500} = \\frac{6}{500} \\implies s' = +\\frac{500}{6} \\approx +83.33 \\text{ cm} \\]</p>
            <p><b>2. Tamaño ($y'$):</b></p>
            <p>\\[ M = -\\frac{s'}{s} = -\\frac{(500/6)}{-500} = +\\frac{1}{6} \\]</p>
            <p>\\[ y' = M \\cdot y = \\frac{1}{6} \\cdot 150 = +25 \\text{ cm} \\]</p>
            <p><b>Naturaleza:</b> $s'>0$ (Detrás del espejo $\\implies$ Virtual), $M>0$ (Derecha), de menor tamaño. Caso siempre típico de retrovisores y convexos.</p>
        `
    },
    {
        id: "ex2",
        category: "espejos_convexos",
        year: "EBAU Madrid - Junio 2018, Opción A, P4",
        statement: "A 10 cm de un espejo convexo de distancia focal en módulo 20 cm se sitúa un objeto. Calcule la posición de la imagen y construya el diagrama de rayos (aquí numéricamente).",
        solution: `
            <p><b>Datos:</b> Nos dicen MÓDULO 20cm, pero como nos dicen que es un espejo convexo, la convención obliga a que $f > 0$. Por tanto $f = +20 \\text{ cm}$. El objeto $\\implies s = -10 \\text{ cm}$.</p>
            <p><b>Procedimiento:</b></p>
            <p>\\[ \\frac{1}{s'} + \\frac{1}{-10} = \\frac{1}{20} \\implies \\frac{1}{s'} = \\frac{1}{20} + \\frac{1}{10} \\]</p>
            <p>\\[ \\frac{1}{s'} = \\frac{1}{20} + \\frac{2}{20} = \\frac{3}{20} \\implies s' = +\\frac{20}{3} \\approx +6.67 \\text{ cm} \\]</p>
            <p><b>Aumento:</b></p>
            <p>\\[ M = -\\frac{s'}{s} = -\\frac{(20/3)}{-10} = +\\frac{20}{30} = +0.67 \\]</p>
            <p>Imagen virtual en $+6.67$ cm y derecha, a dos tercios del tamaño original.</p>
        `
    },
    {
        id: "ex3",
        category: "espejos_convexos",
        year: "EBAU Madrid - Modelo 2016, Opción B, P4",
        statement: "Un objeto se sitúa delante de un espejo esférico y se observa que su imagen, virtual y derecha, es de un cuarto del tamaño del objeto. Si la distancia entre objeto e imagen es 50 cm, halle el radio del espejo.",
        solution: `
            <p><b>Análisis y Sistema de Ecuaciones:</b> Imagen derecha e un cuarto menor implica $M = +1/4$. Al ser virtual, $s' > 0$, mientras que el objeto real está a $s < 0$.</p>
            <p>\\[ M = -\\frac{s'}{s} = \\frac{1}{4} \\implies s' = -\\frac{s}{4} \\]</p>
            <p>La distancia total física objeto-imagen viene dada por $s' - s$ (la parte positiva menos la negativa aporta magnitud neta sumando ambos segmentos físicamente).</p>
            <p>\\[ s' - s = 50 \\text{ cm} \\]</p>
            <p><b>1. Despejando $s$:</b></p>
            <p>\\[ \\left(-\\frac{s}{4}\\right) - s = 50 \\implies -s - 4s = 200 \\implies -5s = 200 \\implies s = -40 \\text{ cm} \\]</p>
            <p>\\[ s' = -\\frac{-40}{4} = +10 \\text{ cm} \\]</p>
            <p><b>2. Conociendo posiciones calculamos R:</b></p>
            <p>\\[ \\frac{1}{s'} + \\frac{1}{s} = \\frac{2}{R} \\implies \\frac{1}{10} + \\frac{1}{-40} = \\frac{2}{R} \\]</p>
            <p>\\[ \\frac{4}{40} - \\frac{1}{40} = \\frac{3}{40} \\implies \\frac{2}{R} = \\frac{3}{40} \\implies 3R = 80 \\implies R = +\\frac{80}{3} \\approx +26.67 \\text{ cm} \\]</p>
            <p>Al ser $R > 0$ se justifica matemáticamente que el espejo es de tipo convexo.</p>
        `
    },

    // --- LENTES CONVERGENTES ---
    {
        id: "lc1",
        category: "lentes_convergentes",
        year: "EBAU Madrid - Junio 2023, Opción B, P4",
        statement: "Una lente convergente tiene una distancia focal de 15 cm. Se coloca un objeto luminosos a 45 cm de la lente. Determine la posición de la imagen y el aumento lateral.",
        solution: `
            <p><b>Datos (Lentes):</b> Para una lente convergente, la focal imagen cae al lado derecho: $f' = +15 \\text{ cm}$. Posición de objeto $s = -45 \\text{ cm}$. Ecuación: Gauss.</p>
            <p><b>1. Cálculo Posición ($s'$):</b></p>
            <p>\\[ \\frac{1}{s'} - \\frac{1}{s} = \\frac{1}{f'} \\implies \\frac{1}{s'} - \\frac{1}{-45} = \\frac{1}{15} \\]</p>
            <p>\\[ \\frac{1}{s'} + \\frac{1}{45} = \\frac{1}{15} \\implies \\frac{1}{s'} = \\frac{1}{15} - \\frac{1}{45} \\]</p>
            <p>\\[ \\frac{1}{s'} = \\frac{3}{45} - \\frac{1}{45} = \\frac{2}{45} \\implies s' = +\\frac{45}{2} = +22.5 \\text{ cm} \\]</p>
            <p><b>2. Aumento Lateral ($M$):</b></p>
            <p>(En lentes NO hay menos en el aumento)</p>
            <p>\\[ M = \\frac{s'}{s} = \\frac{22.5}{-45} = -0.5 \\]</p>
            <p><b>Conclusión:</b> Real, invertida, menor tamaño.</p>
        `
    },
    {
        id: "lc2",
        category: "lentes_convergentes",
        year: "EBAU Madrid - Septiembre 2020, Opción A, P4",
        statement: "Utilizamos una lente convergente como lupa (potencia +10 dioptrías). Si observamos un sello situado a 8 cm de ella, determine dónde se forma la imagen y si es real o virtual.",
        solution: `
            <p><b>Conversión de sistema y Datos:</b> Potencia Dióptrica $P = \\frac{1}{f'}$ en metros. $P = +10 \\text{ D} \\implies f' = \\frac{1}{10} = +0.1 \\text{ m} = +10 \\text{ cm}$. El objeto-sello $s = -8 \\text{ cm}$. Está dentro de la focal (actuación de lupa).</p>
            <p><b>Cálculos:</b></p>
            <p>\\[ \\frac{1}{s'} - \\frac{1}{s} = \\frac{1}{f'} \\implies \\frac{1}{s'} - \\frac{1}{-8} = \\frac{1}{10} \\]</p>
            <p>\\[ \\frac{1}{s'} = \\frac{1}{10} - \\frac{1}{8} = \\frac{4}{40} - \\frac{5}{40} = -\\frac{1}{40} \\implies s' = -40 \\text{ cm} \\]</p>
            <p>\\[ M = \\frac{s'}{s} = \\frac{-40}{-8} = +5 \\]</p>
            <p><b>Propiedades:</b> Al tener focal negativa $s' < 0$ para lentes, la luz no llega verdaderamente a ese punto, lo que significa imagen <b>Virtual</b> y al ser M>0 <b>Derecha</b> cinco veces mayor.</p>
        `
    },
    {
        id: "lc3",
        category: "lentes_convergentes",
        year: "EBAU Madrid - Junio 2016, Opción B, P4",
        statement: "Se forma una imagen real en una pantalla situada a 60 cm de una lente convergente, siendo el tamaño de la imagen el doble que el del objeto. Calcule la potencia de la lente.",
        solution: `
            <p><b>Entendiendo las propiedades de Reales en Lentes:</b> Una imagen sobre una pantalla obligatoriamente es REAL, por tanto en la lente recae a su derecha: $s' = +60 \\text{ cm}$. Las imágenes reales puras siempre son invertidas en sistemas simples $\\implies M = -2$.</p>
            <p><b>1. Determinación de s:</b></p>
            <p>\\[ M = \\frac{s'}{s} \\implies -2 = \\frac{60}{s} \\implies s = -30 \\text{ cm} \\]</p>
            <p><b>2. Cálculo de f' y P:</b></p>
            <p>\\[ \\frac{1}{f'} = \\frac{1}{s'} - \\frac{1}{s} = \\frac{1}{60} - \\frac{1}{-30} \\]</p>
            <p>\\[ \\frac{1}{f'} = \\frac{1}{60} + \\frac{2}{60} = \\frac{3}{60} \\implies f' = +20 \\text{ cm} = +0.2 \\text{ m} \\]</p>
            <p>La Potencia Dióptrica es la inversa expresada en metros.</p>
            <p>\\[ P = \\frac{1}{f'_{m}} = \\frac{1}{0.2} = +5 \\text{ Dioptrías} \\]</p>
        `
    },

    // --- LENTES DIVERGENTES ---
    {
        id: "ld1",
        category: "lentes_divergentes",
        year: "EBAU Madrid - Julio 2021, Opción A, P4",
        statement: "Dada una lente divergente de potencia -5 D. A 40 cm de la lente se coloca un objeto luminoso. Halle la posición de la imagen resultante.",
        solution: `
            <p><b>Datos:</b> Divergente $\\implies P = -5 \\text{ D} \\implies f' = \\frac{1}{-5} = -0.2 \\text{ m} = -20 \\text{ cm}$. Objeto en $s = -40 \\text{ cm}$.</p>
            <p><b>Resolución (Gauss):</b></p>
            <p>\\[ \\frac{1}{s'} - \\frac{1}{s} = \\frac{1}{f'} \\implies \\frac{1}{s'} - \\frac{1}{-40} = \\frac{1}{-20} \\]</p>
            <p>\\[ \\frac{1}{s'} + \\frac{1}{40} = -\\frac{1}{20} \\implies \\frac{1}{s'} = -\\frac{1}{20} - \\frac{1}{40} \\]</p>
            <p>\\[ \\frac{1}{s'} = -\\frac{2}{40} - \\frac{1}{40} = -\\frac{3}{40} \\implies s' = -\\frac{40}{3} \\approx -13.33 \\text{ cm} \\]</p>
            <p>Queda una imagen virtual en el mismo plano que el objeto a -13.33cm del eje óptico de la lente.</p>
        `
    },
    {
        id: "ld2",
        category: "lentes_divergentes",
        year: "EBAU Madrid - Modelo 2018, Opción B, P4",
        statement: "Un objeto tiene una altura de 5 cm y se coloca a 15 cm de una lente divergente. Si la imagen que se forma mide 2 cm de altura, calcule la distancia focal de la lente.",
        solution: `
            <p><b>Convenciones Lentes Divergentes:</b> Estas lentes nunca invierten imágenes reales. Por lo que producen siempre resultados Virtuales, Derechas y Menores $\\implies y' = +2 \\text{ cm}$ (porque $y = +5 \\text{ cm}$). Además $s = -15 \\text{ cm}$.</p>
            <p><b>1. Aumento ($M$):</b></p>
            <p>\\[ M = \\frac{y'}{y} = \\frac{2}{5} = +0.4 \\]</p>
            <p>\\[ M = \\frac{s'}{s} \\implies 0.4 = \\frac{s'}{-15} \\implies s' = 0.4 \\cdot (-15) = -6 \\text{ cm} \\]</p>
            <p><b>2. Cálculo Focal ($f'$):</b></p>
            <p>\\[ \\frac{1}{f'} = \\frac{1}{s'} - \\frac{1}{s} \\implies \\frac{1}{f'} = \\frac{1}{-6} - \\frac{1}{-15} \\]</p>
            <p>MCM de 6 y 15 = 30.</p>
            <p>\\[ \\frac{1}{f'} = -\\frac{5}{30} + \\frac{2}{30} = -\\frac{3}{30} = -\\frac{1}{10} \\implies f' = -10 \\text{ cm} \\]</p>
        `
    },
    {
        id: "ld3",
        category: "lentes_divergentes",
        year: "EBAU Madrid - Junio 2015, Opción A, P3",
        statement: "Ante una lente divergente de focal f' = -30 cm se obtiene una imagen cuyo tamaño es la tercera parte que el objeto original. Determine a qué distancia se ha colocado el objeto.",
        solution: `
            <p><b>Deducción Deductiva Div:</b> Focal imagen de divergente $f' = -30 \\text{ cm}$. M es un tercio y derecha: $M = +\\frac{1}{3}$.</p>
            <p><b>1. Despeje paramétrico ($s'$ vs $s$):</b></p>
            <p>\\[ M = \\frac{s'}{s} = \\frac{1}{3} \\implies s' = \\frac{s}{3} \\]</p>
            <p><b>2. Función de Gauss general de Lentes:</b></p>
            <p>\\[ \\frac{1}{s'} - \\frac{1}{s} = \\frac{1}{f'} \\implies \\frac{1}{s/3} - \\frac{1}{s} = \\frac{1}{-30} \\]</p>
            <p>\\[ \\frac{3}{s} - \\frac{1}{s} = -\\frac{1}{30} \\implies \\frac{2}{s} = -\\frac{1}{30} \\]</p>
            <p>\\[ s = 2 \\cdot (-30) = -60 \\text{ cm} \\]</p>
            <p>Situaremos entonces el objeto a 60 centímetros del ente óptico.</p>
        `
    },

    // --- SISTEMAS DE LENTES (Y Ojo humano que rige la misma mecánica) ---
    {
        id: "sl1",
        category: "sistemas_lentes",
        year: "EBAU Madrid - Junio 2022, Opción A, P4",
        statement: "Dos lentes convergentes iguales de potencia 4 D están separadas 50 cm. Un objeto luminoso se sitúa a 50 cm delante de la primera lente. Calcule la posición de la imagen final del sistema.",
        solution: `
            <p><b>Desgloce de un Sistema Dióptrico Separado:</b> Focales $f'_1 = f'_2 = \\frac{1}{4} = +0.25 \\text{ m} = +25 \\text{ cm}$. Distancia $d = +50 \\text{ cm}$.</p>
            <p><b>Etapa A: Formación Imagen $I_1$ (Lente 1)</b></p>
            <p>\\[ \\frac{1}{s'_1} - \\frac{1}{-50} = \\frac{1}{25} \\implies \\frac{1}{s'_1} = \\frac{1}{25} - \\frac{1}{50} = \\frac{1}{50} \\implies s'_1 = +50 \\text{ cm} \\]</p>
            <p><b>Etapa B: Formación Imagen $I_2$ (Lente 2)</b></p>
            <p>El objeto virtual/real de L2 consiste en la posición final de la fase A desplazado por $d$. Ecuación: $s_2 = s'_1 - d$.</p>
            <p>\\[ s_2 = 50 - 50 = 0 \\text{ cm} \\]</p>
            <p>El primer objeto de luz llega e intercede la segunda lente en su exacto centro óptico. Como los rayos por el centro no sufren desviaciones netas para esta formula, se deduce $s'_2 = 0$. Es decir, coincide focalmente con el plano de la segunda lente.</p>
        `
    },
    {
        id: "sl2",
        category: "sistemas_lentes",
        year: "EBAU Madrid - Julio 2020, Opción B, P4",
        statement: "Una lente divergente de $f'_1 = -20$ cm se coloca 30 cm delante de una lente convergente de $f'_2 = +30$ cm. Si un objeto está a 40 cm delante de la primera lente, localiza la imagen final.",
        solution: `
            <p><b>Lente 1 (Divergente, $s_1 = -40 \\text{ cm}$):</b></p>
            <p>\\[ \\frac{1}{s'_1} - \\frac{1}{-40} = \\frac{1}{-20} \\implies \\frac{1}{s'_1} = -\\frac{1}{20} - \\frac{1}{40} = -\\frac{3}{40} \\implies s'_1 = -13.33 \\text{ cm} \\]</p>
            <p><b>Lente 2 (Lente convergente separada a $d = 30$):</b></p>
            <p>\\[ s_2 = s'_1 - d = -13.33 - 30 = -43.33 \\text{ cm} \\implies s_2 = -\\frac{130}{3} \\text{ cm} \\]</p>
            <p>\\[ \\frac{1}{s'_2} - \\frac{1}{-130/3} = \\frac{1}{f'_2} \\implies \\frac{1}{s'_2} + \\frac{3}{130} = \\frac{1}{30} \\]</p>
            <p>\\[ \\frac{1}{s'_2} = \\frac{1}{30} - \\frac{3}{130} = \\frac{13 - 9}{390} = \\frac{4}{390} \\]</p>
            <p>\\[ s'_2 = \\frac{390}{4} = +97.5 \\text{ cm} \\]</p>
            <p>La conjunción del sistema creará una imagen final Real a 97.5 cm después de la cara de la Lente 2.</p>
        `
    },
    {
        id: "sl3",
        category: "sistemas_lentes",
        year: "EBAU Madrid - Septiembre 2018, Opción A, P4",
        statement: "Un joven padece miopía y su punto remoto se halla a 1 m del ojo. ¿Cuál debe ser la potencia de sus lentes para ver un objeto en el infinito? (Tratamiento del ojo como sistema).",
        solution: `
            <p><b>Miopía en el ojo (Óptica fisiológica):</b> El ojo forma en su superficie retineada imágenes perfectas de cerca, pero las de infinito "caen cortas" al ser muy convergente. Su límite absoluto funcional humano es su Punto Remoto $X_R$ (donde ve nítido sin esfuerzo ocular). Aquñi $X_R = -1 \\text{ m}$.</p>
            <p>Necesitamos colocarle gafas ($d \approx 0$ con el ojo simplificado). Queremos que miremos un objeto en la lejanía ($s = -\\infty$) y que a través de las gafas el rayo aparente venir del punto real remoto que sí lee en alta definición el globo oftálmico ($s' = X_R = -1 \\text{ m}$).</p>
            <p><b>Cálculo Gafas:</b></p>
            <p>\\[ \\frac{1}{s'} - \\frac{1}{s} = \\frac{1}{f'} = P \\]</p>
            <p>\\[ \\frac{1}{-1} - \\frac{1}{-\\infty} = P \\implies -1 - 0 = P \\implies P = -1 \\text{ Dioptrías} \\]</p>
            <p>Tienen que recetarle gafas con lentes DIVERGENTES de -1D.</p>
        `
    }
];
