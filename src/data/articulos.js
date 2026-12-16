// Artículos publicados. Cada uno lleva su texto en español, inglés y portugués.
// Reglas: cada dato sale de una fuente enlazada en `fuentes`; lo que no se pudo
// confirmar se dice en el texto. `relacionados` apunta a páginas de ubicación del sitio.
// Cuerpo en Markdown sencillo: párrafos, "## " subtítulos, "- " listas, **negritas** y [enlaces](url).

export default [
  {
    id: 'g20-mexico-eeuu-sin-acuerdo-aranceles',
    seccion: 'noticias',
    tipo: 'AnalysisNewsArticle',
    presentacion: 'explicador',
    fecha: '2026-12-15',
    temas: ['T-MEC / USMCA', 'Aranceles de la Sección 232', 'Investigación de la Sección 301 contra México', 'Industria maquiladora'],
    sabemos: {
      es: [
        'México y Estados Unidos no firmaron un acuerdo comercial provisional en la cumbre del G20 en Miami (14 y 15 de diciembre de 2026).',
        'Claudia Sheinbaum dijo que ambos gobiernos acordaron no firmar todavía y que habrá nuevas reuniones la próxima semana.',
        'México pide bajar los aranceles a autos, acero y aluminio; EE. UU. pide más freno a productos e inversión de China.',
        'El 11 de diciembre la Oficina del Representante Comercial de EE. UU. (USTR) calificó de "irrazonables" las políticas manufactureras de México.',
      ],
      en: [
        'Mexico and the United States did not sign an interim trade deal at the G20 summit in Miami (December 14 and 15, 2026).',
        'Claudia Sheinbaum said both governments agreed not to sign yet and that talks resume next week.',
        'Mexico wants lower tariffs on cars, steel and aluminum; the US wants tighter limits on Chinese goods and investment.',
        'On December 11 the Office of the US Trade Representative (USTR) found Mexico\'s manufacturing policies "unreasonable".',
      ],
      pt: [
        'México e Estados Unidos não assinaram um acordo comercial provisório na cúpula do G20 em Miami (14 e 15 de dezembro de 2026).',
        'Claudia Sheinbaum disse que os dois governos combinaram não assinar ainda e que as conversas voltam na próxima semana.',
        'O México quer tarifas menores para carros, aço e alumínio; os EUA querem mais limites a produtos e investimentos da China.',
        'Em 11 de dezembro, o Escritório do Representante Comercial dos EUA (USTR) classificou como "irrazoáveis" as políticas industriais do México.',
      ],
    },
    noSabemos: {
      es: [
        'Cuándo habrá acuerdo: un funcionario mexicano habló de semanas o meses, según Reuters.',
        'Qué castigo propondrá EE. UU. por la Sección 301: el USTR dijo que lo definirá en un procedimiento posterior.',
        'Si Sheinbaum y Trump tendrán una reunión a solas: no hay fecha.',
      ],
      en: [
        'When a deal will come: a Mexican official spoke of weeks or months, according to Reuters.',
        'What penalty the US will propose under Section 301: USTR said that will come in a later proceeding.',
        'Whether Sheinbaum and Trump will hold a one-on-one meeting: no date has been set.',
      ],
      pt: [
        'Quando sai o acordo: um funcionário mexicano falou em semanas ou meses, segundo a Reuters.',
        'Que punição os EUA vão propor pela Seção 301: o USTR disse que isso virá num procedimento posterior.',
        'Se Sheinbaum e Trump terão uma reunião bilateral: não há data.',
      ],
    },
    slug: {
      es: 'g20-mexico-y-eeuu-sin-acuerdo-de-aranceles-que-pasa-con-el-tmec',
      en: 'g20-mexico-and-us-leave-without-tariff-deal-what-it-means',
      pt: 'g20-mexico-e-eua-saem-sem-acordo-de-tarifas-o-que-muda',
    },
    titulo: {
      es: 'México sale del G20 sin acuerdo de aranceles con EE. UU.: qué se sabe, qué falta y qué significa para las maquilas de Juárez',
      en: 'Mexico leaves the G20 without a US tariff deal: what we know, what we don\'t, and what it means for border factories',
      pt: 'México sai do G20 sem acordo tarifário com os EUA: o que se sabe e o que isso significa para o Brasil e a região',
    },
    resumen: {
      es: 'México y Estados Unidos cerraron la cumbre del G20 en Miami sin el acuerdo provisional que buscaba México para bajar los aranceles a autos, acero y aluminio. Las pláticas siguen la próxima semana, mientras EE. UU. acusa a México de prácticas manufactureras "irrazonables" y la revisión del T-MEC se vuelve anual.',
      en: 'Mexico and the United States ended the G20 summit in Miami without the interim deal Mexico wanted to cut tariffs on cars, steel and aluminum. Talks resume next week, while the US accuses Mexico of "unreasonable" manufacturing practices and the USMCA moves to annual reviews.',
      pt: 'México e Estados Unidos encerraram a cúpula do G20 em Miami sem o acordo provisório que o México buscava para reduzir tarifas sobre carros, aço e alumínio. Ao mesmo tempo, México, Brasil e Canadá prometeram ampliar o comércio entre si, com foco em minerais críticos.',
    },
    cuerpo: {
      es: `Ni firma ni foto. México se fue de la cumbre del G20 en Trump National Doral, cerca de Miami, sin el acuerdo provisional que esperaba para bajar los aranceles que Estados Unidos cobra a sus exportaciones. La presidenta Claudia Sheinbaum dijo que los dos gobiernos acordaron no firmar todavía porque aún no hay condiciones aceptables para ambos, y que "la próxima semana va a haber nuevas reuniones". También descartó un encuentro a solas con Donald Trump: "más que el saludo formal y ya en su momento nos reuniremos con él". El acuerdo, dijo, "no puede ser en contra de México".

Lo que pasó en el resto de la cumbre, incluida la postura de Trump sobre la inteligencia artificial, está en nuestra [crónica del G20 en Florida](/es/noticias/g20-trump-rechaza-regulacion-global-ia/).

## Quién pide qué

| | México pide | Estados Unidos pide |
|---|---|---|
| Autos | Bajar el arancel de 25 % a 15 %, el mismo trato que tienen Japón, Corea del Sur y la Unión Europea | Más contenido estadounidense; podría subir la regla para autos de 75 % a 80 % |
| Acero y aluminio | Reducir o quitar el arancel de 50 % | No hay propuesta pública |
| China | Sin postura pública en la cumbre | Freno a piezas chinas en lo que México exporta y más límites a la inversión china |

Fuentes: Reuters y Associated Press, 15 de diciembre de 2026.

## Los aranceles que hoy pagan los envíos mexicanos

Según AP, hoy Estados Unidos cobra 50 % al acero y al aluminio de México, 25 % a los camiones medianos y pesados y 10 % a los productos que no cumplen las reglas del T-MEC. Para darse una idea: un envío de acero de 10,000 dólares paga 5,000 dólares de arancel, unos 99,000 pesos al tipo de cambio de 19.80 del 15 de diciembre (cálculo nuestro).

El comercio entre los dos países llegó a un récord de 872,000 millones de dólares el año pasado, y en octubre el déficit de EE. UU. con México fue de 30,400 millones, de acuerdo con AP.

## El otro frente: la Sección 301

El viernes 11 de diciembre, tres días antes de la cumbre, el USTR publicó que las políticas de México sobre "exceso estructural de capacidad" en la manufactura son irrazonables y pueden castigarse bajo la Sección 301 de la Ley de Comercio de 1974. Su informe de 208 páginas menciona salarios bajos, protección laboral débil, programas de diferimiento de aranceles, incentivos fiscales a la exportación y medidas insuficientes contra importaciones e inversión de economías que no son de mercado, en especial China. La investigación se abrió el 11 de marzo de 2026, junto con otras 15 economías. Todavía no hay arancel nuevo: el USTR dijo que la acción se decidirá después.

## El T-MEC ya no se renueva solo

Reuters reporta que Estados Unidos no aceptó extender en automático el T-MEC hasta 2042, así que el tratado pasará a revisiones cada año. La falta de acuerdo en Miami no cancela el T-MEC ni impone por sí misma aranceles nuevos, aclaró El Imparcial.

## Qué cambia en la frontera norte

La industria maquiladora de [Ciudad Juárez](/es/ia-en/mexico/chihuahua/juarez/) llega a esta negociación ya golpeada: pasó de unos 350,000 trabajadores en agosto de 2023 a unos 285,000 a inicios de 2026, según Index Juárez. Su vocera, Teresa Delgado Zárate, dijo entonces que las plantas entraban en un "reacomodo tecnológico" con robótica, inteligencia artificial y automatización.

Los estados con más exportación manufacturera a EE. UU. son los que más dependen de lo que salga de estas pláticas: [Chihuahua](/es/ia-en/mexico/chihuahua/), [Coahuila](/es/ia-en/mexico/coahuila/), [Nuevo León](/es/ia-en/mexico/nuevo-leon/), [Tamaulipas](/es/ia-en/mexico/tamaulipas/), [Sonora](/es/ia-en/mexico/sonora/) y [Baja California](/es/ia-en/mexico/baja-california/).

## Fuera de México

México, Brasil y Canadá dijeron en el G20 que trabajarán para ampliar el comercio entre ellos, con énfasis en minerales críticos, según Reuters. No se anunciaron cifras ni fechas.

## Calendario de lo que sigue

1. Semana del 21 de diciembre: los equipos retoman la negociación, según El Imparcial.
2. Sin fecha: el USTR propondrá la acción de la Sección 301.
3. Sin fecha: un acuerdo sobre los aranceles de la Sección 232 (autos, acero y aluminio), que un funcionario mexicano ubicó a semanas o meses.
4. Cada año: revisión del T-MEC.

## Análisis: la IA entra a la discusión por la puerta de la fábrica

La acusación del USTR descansa en buena parte en el costo de la mano de obra mexicana: salarios bajos y poca protección laboral. Al mismo tiempo, las maquilas de Juárez dicen que su salida es automatizar con robots e IA. Si eso avanza, el argumento de Washington pierde fuerza, pero también se pierden empleos: menos personas en la línea y más técnicos que programen y mantengan las máquinas.

Para las empresas de la frontera, la lección práctica es no esperar el acuerdo para decidir. Medir cuánto contenido regional tiene cada producto y cuánto viene de China ya es necesario si la regla para autos sube a 80 %. Ese trabajo de rastrear proveedores y origen de piezas es justo donde la IA aplicada a datos de compras y aduanas puede ahorrar semanas. Esta es nuestra lectura y no la de las fuentes citadas.`,
      en: `No signature, no photo op. Mexico left the G20 summit at Trump National Doral, near Miami, without the interim deal it had hoped would lower US tariffs on its exports. President Claudia Sheinbaum said both governments agreed not to sign yet because the terms are not acceptable to both sides, and that new meetings will take place next week. She also ruled out a one-on-one meeting with Donald Trump beyond the formal greeting, and said any deal "cannot be against Mexico."

For the rest of the summit, including Trump's position on artificial intelligence, see our [G20 in Florida report](/en/news/g20-trump-rejects-global-ai-regulation/).

## The asks on each side

| | Mexico wants | The US wants |
|---|---|---|
| Cars | A cut from 25% to 15%, the rate Japan, South Korea and the EU already get | More US content; the auto threshold could rise from 75% to 80% |
| Steel and aluminum | Lower or remove the 50% tariff | No public proposal |
| China | No public position at the summit | Curbs on Chinese parts in Mexican exports and on Chinese investment |

Sources: Reuters and the Associated Press, December 15, 2026.

## Tariffs in force today

According to AP, the US currently charges 50% on Mexican steel and aluminum, 25% on medium and heavy trucks, and 10% on goods that do not meet USMCA rules. Bilateral trade hit a record US$872 billion last year, and the US deficit with Mexico was US$30.4 billion in October.

## Section 301, the second front

On Friday, December 11, three days before the summit, USTR found that Mexico's policies on "structural excess capacity" in manufacturing are unreasonable and actionable under Section 301 of the Trade Act of 1974. Its 208-page report points to wage suppression, weak labor protections, duty-deferral programs, export tax incentives and insufficient measures against imports and investment from non-market economies, especially China. The probe opened on March 11, 2026, alongside 15 other economies. No new tariff has been set; USTR said action will be decided later.

## The USMCA no longer renews itself

Reuters reports that the US declined to automatically extend the USMCA through 2042, so the pact now faces annual reviews. The lack of a deal in Miami does not cancel the USMCA or impose new tariffs on its own.

## Border factories feel it first

The maquiladora industry in [Ciudad Juárez](/en/ai-in/mexico/chihuahua/juarez/), across the border from El Paso, went from about 350,000 workers in August 2023 to about 285,000 in early 2026, according to the industry group Index Juárez. Its spokesperson, Teresa Delgado Zárate, said plants were entering a "technological readjustment" built on robotics, AI and automation.

The Mexican states that ship the most manufactured goods north have the most riding on these talks: [Chihuahua](/en/ai-in/mexico/chihuahua/), [Coahuila](/en/ai-in/mexico/coahuila/), [Nuevo León](/en/ai-in/mexico/nuevo-leon/), [Tamaulipas](/en/ai-in/mexico/tamaulipas/), [Sonora](/en/ai-in/mexico/sonora/) and [Baja California](/en/ai-in/mexico/baja-california/). On the US side, the same supply chains run through [Texas](/en/ai-in/united-states/texas/) and other border states.

## A side deal without the US

Mexico, Brazil and Canada said at the G20 they will work to expand trade among themselves, with a focus on critical minerals, according to Reuters. No figures or dates were given.

## What comes next

1. Week of December 21: negotiating teams meet again.
2. No date: USTR proposes its Section 301 action.
3. No date: a deal on Section 232 tariffs (cars, steel, aluminum), which a Mexican official said could be weeks or months away.
4. Every year: USMCA review.

## Our take: AI enters the debate through the factory floor

USTR's case leans heavily on the cost of Mexican labor. Juárez manufacturers, meanwhile, say their way forward is automation with robots and AI. If that happens, Washington's wage argument weakens, but jobs disappear too: fewer line workers, more technicians to program and maintain machines.

For border companies the practical lesson is not to wait for the deal. Measuring regional content and Chinese inputs product by product is already necessary if the auto rule moves to 80%, and tracing suppliers and parts origin is exactly where AI applied to purchasing and customs data can save weeks. This is our reading, not that of the sources cited.`,
      pt: `O México deixou a cúpula do G20 em Trump National Doral, perto de Miami, sem o acordo provisório com que esperava reduzir as tarifas americanas sobre suas exportações. Para o Brasil, a notícia mais direta da cúpula veio de outro lado: México, Brasil e Canadá disseram que vão trabalhar para ampliar o comércio entre si, com ênfase em minerais críticos, segundo a Reuters. Não foram divulgados valores nem datas.

O resto da cúpula, inclusive a posição de Trump sobre inteligência artificial, está na nossa [crônica do G20 na Flórida](/pt/noticias/g20-trump-rejeita-regulacao-global-ia/).

## Por que o Brasil deve acompanhar

O impasse mexicano mostra o roteiro que Washington aplica aos parceiros: tarifas da Seção 232 sobre aço, alumínio e carros e investigações da Seção 301 por "excesso de capacidade" industrial. Segundo a análise da KPMG, a investigação contra o México foi aberta em 11 de março de 2026 junto com outras 15 economias. Esta matéria não verificou a lista completa, então não afirmamos se o Brasil está nela. Confira a página do [Brasil](/pt/ia-em/brasil/).

## O que cada lado pede

| | O México pede | Os EUA pedem |
|---|---|---|
| Carros | Reduzir a tarifa de 25% para 15%, como Japão, Coreia do Sul e União Europeia | Mais conteúdo americano; a regra para carros pode subir de 75% para 80% |
| Aço e alumínio | Reduzir ou eliminar a tarifa de 50% | Sem proposta pública |
| China | Sem posição pública na cúpula | Limites a peças chinesas nas exportações mexicanas e ao investimento chinês |

Fontes: Reuters e Associated Press, 15 de dezembro de 2026.

## Tarifas em vigor e números do comércio

Segundo a AP, os EUA cobram hoje 50% sobre aço e alumínio do México, 25% sobre caminhões médios e pesados e 10% sobre produtos que não cumprem as regras do USMCA (T-MEC). O comércio bilateral bateu recorde de US$ 872 bilhões no ano passado, e o déficit americano com o México foi de US$ 30,4 bilhões em outubro.

Em 11 de dezembro, o USTR concluiu que as políticas mexicanas de "excesso estrutural de capacidade" na indústria são irrazoáveis e passíveis de ação pela Seção 301. O relatório de 208 páginas cita salários baixos, pouca proteção trabalhista, incentivos fiscais à exportação e medidas insuficientes contra importações e investimentos de economias que não são de mercado, sobretudo a China. Ainda não há tarifa nova.

## O USMCA vira revisão anual

A Reuters informa que os EUA não aceitaram prorrogar automaticamente o USMCA até 2042; o tratado passa a ter revisões anuais. A presidente Claudia Sheinbaum disse que as conversas continuam na próxima semana e que o acordo "não pode ser contra o México".

## A fronteira mexicana sente primeiro

As maquiladoras de [Ciudad Juárez](/pt/ia-em/mexico/chihuahua/juarez/) passaram de cerca de 350 mil trabalhadores em agosto de 2023 para cerca de 285 mil no início de 2026, segundo a associação Index Juárez, que fala de um "reajuste tecnológico" com robótica, IA e automação. Os estados de [Chihuahua](/pt/ia-em/mexico/chihuahua/), [Coahuila](/pt/ia-em/mexico/coahuila/), [Nuevo León](/pt/ia-em/mexico/nuevo-leon/) e [Baja California](/pt/ia-em/mexico/baja-california/) são os mais expostos.

## Próximas datas

1. Semana de 21 de dezembro: as equipes voltam a negociar.
2. Sem data: o USTR propõe a ação da Seção 301.
3. Sem data: acordo sobre as tarifas da Seção 232, que pode levar semanas ou meses.
4. Todo ano: revisão do USMCA.

## Nossa análise: a IA entra pela porta da fábrica

O argumento do USTR se apoia no custo da mão de obra mexicana. As fábricas de Juárez respondem com automação, robôs e IA, o que enfraquece o argumento salarial, mas também corta vagas. Para o Brasil, que negocia com os mesmos EUA, a lição é parecida: rastrear a origem de cada peça e o conteúdo chinês de cada produto vai pesar em qualquer acordo, e é exatamente o tipo de tarefa em que IA aplicada a dados de compras e alfândega economiza semanas. Esta é a nossa leitura, não a das fontes citadas.`,
    },
    fuentes: [
      { nombre: 'Reuters: Mexico leaves G20 without US trade deal as tariffs weigh on manufacturers (15 dic 2026)', url: 'https://www.reuters.com/business/autos-transportation/mexico-leaves-g20-without-us-trade-deal-tariffs-weigh-manufacturers-2026-12-15/' },
      { nombre: 'Reuters, reproducido por WTAQ (texto completo)', url: 'https://wtaq.com/2026/12/15/mexico-leaves-g20-without-us-trade-deal-as-tariffs-weigh-on-manufacturers/' },
      { nombre: 'Associated Press: México y EE. UU. no logran acuerdo comercial en el G20', url: 'https://apnews.com/article/896ea076bb6f0ff76894c01bfdeeb520' },
      { nombre: 'AP en español, reproducido por Telemundo 52', url: 'https://www.telemundo52.com/noticias/eeuu/mexico-eeuu-no-logran-acuerdo-comercial-g20/2927449/' },
      { nombre: 'El Imparcial: Sheinbaum descarta firmar un acuerdo comercial en el G20 (14 dic 2026)', url: 'https://www.elimparcial.com/mexico/2026/12/14/claudia-sheinbaum-descarta-firmar-un-acuerdo-comercial-con-estados-unidos-en-el-g20-y-aplaza-las-negociaciones-sobre-aranceles-hasta-la-proxima-semana/' },
      { nombre: 'USTR: aviso de determinación de la Sección 301 sobre México (11 dic 2026, PDF)', url: 'https://ustr.gov/sites/default/files/files/Press/Releases/2026/Structural%20Excess%20Capacity%20and%20Production%20301%20Mexico%20FRN%20(121126).pdf' },
      { nombre: 'USTR: informe de la Sección 301 sobre México, 208 páginas (PDF)', url: 'https://ustr.gov/sites/default/files/files/Press/Releases/2026/Structural%20Excess%20Capacity%20and%20Production%20301%20Report%20on%20Mexico%20(121126).pdf' },
      { nombre: 'KPMG: resumen de la determinación del USTR', url: 'https://kpmg.com/us/en/taxnewsflash/news/2026/12/ustr-section-301-mexico-manufacturing.html' },
      { nombre: 'N+: EE. UU. califica de irrazonables las políticas manufactureras de México', url: 'https://www.nmas.com.mx/internacional/estados-unidos-califica-de-irrazonables-a-politicas-manufactureras-de-mexico-y-preve-medidas/' },
      { nombre: 'El Imparcial: Juárez pierde más de 65,000 empleos en maquiladoras (31 ene 2026)', url: 'https://www.elimparcial.com/mexico/2026/01/31/mientras-en-ciudad-juarez-hay-crisis-laboral-por-mas-de-65000-empleos-perdidos-en-maquiladoras-lideres-aseguran-que-la-industria-se-mantendra-y-se-transformara-con-robotica-e-inteligencia-artificial/' },
    ],
    relacionados: [{ mx: true }, { mx: true, estado: 'chihuahua' }, { mx: true, estado: 'coahuila' }, { mx: true, estado: 'nuevo-leon' }, { mx: true, estado: 'tamaulipas' }, { mx: true, estado: 'sonora' }, { mx: true, estado: 'baja-california' }, { pais: 'us', region: 'texas' }, { pais: 'br' }, { pais: 'ca' }],
  },

  {
    id: 'openai-lanza-skydive',
    seccion: 'noticias',
    tipo: 'NewsArticle',
    presentacion: 'comparativa',
    fecha: '2026-12-15',
    oferta: {
      nombre: 'ChatGPT Skydive',
      sistema: 'macOS',
      planes: [['ChatGPT Pro 100', 100], ['ChatGPT Pro 200', 200], ['ChatGPT Pro 500', 500], ['ChatGPT Business Premium (mensual)', 125]],
    },
    slug: {
      es: 'openai-lanza-skydive-precio-en-pesos-y-disponibilidad',
      en: 'openai-launches-skydive-price-and-availability',
      pt: 'openai-lanca-skydive-preco-em-reais-e-disponibilidade',
    },
    titulo: {
      es: 'OpenAI lanza Skydive: cuánto cuesta en pesos y reales y qué tan rápido maneja tu Mac',
      en: 'OpenAI launches Skydive: what it costs, who gets it and how fast it really is',
      pt: 'OpenAI lança Skydive: quanto custa em reais e quão rápido ele controla seu Mac',
    },
    resumen: {
      es: 'Skydive, presentado por OpenAI el 14 de diciembre de 2026, controla la Mac por voz o texto y termina tareas en unos 2 minutos frente a 11 del sistema anterior. Ya está disponible para usuarios Pro en México y casi toda América Latina (no en Cuba ni Venezuela), desde US$100 al mes (unos 1,980 pesos).',
      en: 'Skydive, unveiled by OpenAI on December 14, 2026, controls a Mac by voice or text and finishes tasks in about 2 minutes versus 11 for the previous system. It is available to Pro users in almost every country in the Americas (not Cuba or Venezuela), starting at US$100 a month.',
      pt: 'O Skydive, apresentado pela OpenAI em 14 de dezembro de 2026, controla o Mac por voz ou texto e conclui tarefas em cerca de 2 minutos, contra 11 do sistema anterior. Já está disponível no Brasil para usuários Pro, a partir de US$ 100 por mês (cerca de R$ 578).',
    },
    cuerpo: {
      es: `OpenAI empezó a liberar **Skydive** el 14 de diciembre de 2026 en la app de ChatGPT para Mac. Es un asistente que ve tu pantalla en tiempo real y mueve el cursor y el teclado mientras le hablas o le escribes. Según OpenAI, responde 17 veces más rápido en velocidad Predeterminada y 26 veces más en Máxima (solo Pro 500), comparado con su uso de computadora anterior con GPT-6.1 Terra en velocidad Rápida. En la prueba OSWorld 2.1 terminó cada tarea en unos 2 minutos en vez de 11, más de 5 veces más rápido; a una persona le toma en promedio 1.6 horas. TechCrunch reportó que en ese modo puede hacer unos 300 clics por minuto. Si quieres activarlo, sigue nuestra [guía paso a paso de Skydive](/es/tutoriales/como-usar-openai-skydive-en-mac/).

## Cuánto cuesta en tu moneda

Skydive viene incluido en los planes de ChatGPT, sin cargo aparte. OpenAI cobra en dólares; las conversiones son nuestras, con el tipo de cambio del 15 de diciembre de 2026 (19.80 pesos mexicanos, 5.78 reales y 3,502.50 pesos colombianos por dólar). No incluyen IVA ni comisiones del banco.

| Plan | Horas de Skydive por semana | US$ al mes | MXN | BRL | COP |
|---|---|---|---|---|---|
| Pro 100 | 5 | 100 | 1,980 | 578 | 350,250 |
| Pro 200 | 10 | 200 | 3,960 | 1,156 | 700,500 |
| Pro 500 (velocidad normal) | 25 | 500 | 9,900 | 2,891 | 1,751,250 |
| Pro 500 (velocidad máxima) | 2.7 | 500 | 9,900 | 2,891 | 1,751,250 |
| Business Premium (pago mensual) | 5 | 125 | 2,475 | 723 | 437,813 |

Las horas son el máximo si usas todo tu límite del plan solo en Skydive.

## Skydive contra el agente de Gemini

Google lanzó su propio agente el mismo día. Son productos distintos:

| | OpenAI Skydive | Agente de Gemini |
|---|---|---|
| Qué controla | Tu Mac: cualquier app de escritorio | Gmail, Calendar, Drive y la web, en la nube |
| Dónde funciona | Solo macOS (Windows "pronto") | Android, iOS, web, macOS y Windows |
| Precio | Desde US$100 al mes | Gratis para usuarios elegibles |
| ¿Disponible en América Latina? | Sí, para usuarios Pro (salvo Cuba y Venezuela) | No todavía: solo EE. UU., Canadá, Australia y Corea del Sur |

Más detalles en nuestra nota sobre el [agente de Gemini](/es/herramientas/google-lanza-gemini-agent-gratis/).

## ¿Cuándo llega a tu país?

Ya llegó. OpenAI lo abrió a todos los usuarios Pro **fuera** del Espacio Económico Europeo, Reino Unido y Suiza, y a los de Business Premium en todo el mundo. Eso incluye a México, Brasil, Colombia, Argentina y casi todo el continente. La excepción son Cuba y Venezuela, que no están en la lista de países donde OpenAI ofrece ChatGPT. Esta vez, América Latina la recibe antes que Europa.

## ¿Entiende español y portugués?

OpenAI no lo dice. Su anuncio solo habla de instrucciones "escritas o por voz" y no publica una lista de idiomas. Lo probaremos y actualizaremos esta nota.

## Qué necesitas para usarlo

- Una Mac. No hay versión para Windows ni para teléfono.
- Una tarjeta que acepte cobros en dólares. En México, a los servicios digitales extranjeros se les suele sumar IVA, así que el cargo final puede ser mayor que la tabla.
- No hace falta VPN.

## Qué cuidar con tus datos

Skydive ve todo lo que hay en tu pantalla. OpenAI dice que no guarda las imágenes, el video ni el audio, salvo una transcripción y un registro de acciones cuando sus filtros detectan un problema. Si en tu pantalla hay datos de clientes, en México aplica la Ley Federal de Protección de Datos Personales en Posesión de los Particulares y en Brasil la LGPD: quien comparte la pantalla sigue siendo responsable de esos datos.

## Un dato que no cuadra: ¿qué modelo usa?

Varios textos dicen que Skydive "funciona con GPT-6.1 Terra". OpenAI no lo afirma así: dice que usa avances de la familia GPT-6 y compara sus resultados contra el uso de computadora anterior con GPT-6.1 Terra. TechCrunch menciona otro modelo, "Astra". Hasta que OpenAI lo aclare, no lo damos por hecho.

## Nuestra lectura

Para una empresa de la región, US$100 al mes por 5 horas semanales es caro como asistente personal, pero puede pagarse solo en trabajo de oficina repetitivo: capturas en sistemas viejos sin API, conciliaciones o reportes que pasan de un programa a otro. Ese tipo de tarea abunda en las áreas administrativas de las maquiladoras de Ciudad Juárez y del norte de México. El límite real hoy es otro: casi todas esas oficinas usan Windows, y Skydive solo corre en Mac.`,
      en: `OpenAI began rolling out **Skydive** on December 14, 2026, in the ChatGPT app for Mac. It watches your screen in real time and drives the cursor and keyboard while you talk or type. OpenAI says it responds 17 times faster at Default speed and 26 times faster at Max speed (Pro 500 only), compared with its previous computer use with GPT-6.1 Terra at Fast speed. On OSWorld 2.1 it finished each task in about 2 minutes instead of 11, more than 5 times faster; a person takes 1.6 hours on average. TechCrunch reported it can make around 300 clicks per minute in that mode. To set it up, see our [step-by-step Skydive guide](/en/tutorials/how-to-use-openai-skydive-on-mac/).

## Plans and limits

Skydive is included in ChatGPT plans at no extra charge.

| Plan | Skydive hours per week | US$ per month |
|---|---|---|
| Pro 100 | 5 | 100 |
| Pro 200 | 10 | 200 |
| Pro 500 (Default speed) | 25 | 500 |
| Pro 500 (Fastest speed) | 2.7 | 500 |
| Business Premium (monthly billing) | 5 | 125 |

Hours are the maximum if you spend your whole plan allowance on Skydive. Taxes are not included.

## Skydive versus the Gemini agent

Google launched its own agent the same day. They are different products:

| | OpenAI Skydive | Gemini agent |
|---|---|---|
| What it controls | Your Mac: any desktop app | Gmail, Calendar, Drive and the web, in the cloud |
| Where it runs | macOS only (Windows "soon") | Android, iOS, web, macOS and Windows |
| Price | From US$100 a month | Free for eligible users |
| Available in Latin America? | Yes, for Pro users (except Cuba and Venezuela) | Not yet: US, Canada, Australia and South Korea only |

More in our article on the [Gemini agent](/en/tools/google-launches-free-gemini-agent/).

## Where it is available

Almost everywhere in the Americas. OpenAI opened it to all Pro users **outside** the European Economic Area, the UK and Switzerland, and to Business Premium users worldwide. That covers the United States, Canada and nearly all of Latin America. The exceptions are Cuba and Venezuela, which are not on OpenAI’s list of countries where ChatGPT is offered. This time, Latin America gets it before Europe.

## Languages

OpenAI does not say. Its announcement only mentions "typed or voice instructions" and publishes no language list. We will test Spanish and Portuguese and update this article.

## Privacy

Skydive sees everything on your screen. OpenAI says screen images, video and audio are not saved, except for a transcript and an action record when its safety checks flag a concern. If customer data is on screen, whoever shares the screen remains responsible for it under local privacy law.

## A disputed detail: which model?

Several write-ups say Skydive "runs on GPT-6.1 Terra." OpenAI does not say that outright: it credits advances in the GPT-6 family and benchmarks Skydive against previous computer use with GPT-6.1 Terra. TechCrunch mentions a different model, "Astra." Until OpenAI clarifies, we are not treating it as settled.

## Our take

The speed claim is the story: going from 11 minutes to about 2 on the same benchmark turns computer use from a demo into something you can work alongside. The catch is reach. At US$100 a month and Mac only, it is a tool for professionals and small teams, not for the Windows-based back offices where repetitive data entry is most common.`,
      pt: `A OpenAI começou a liberar o **Skydive** em 14 de dezembro de 2026 no app do ChatGPT para Mac. Ele vê sua tela em tempo real e controla cursor e teclado enquanto você fala ou digita. Segundo a OpenAI, responde 17 vezes mais rápido na velocidade Padrão e 26 vezes na Máxima (só no Pro 500), comparado ao uso de computador anterior com o GPT-6.1 Terra na velocidade Rápida. No teste OSWorld 2.1, concluiu cada tarefa em cerca de 2 minutos em vez de 11, mais de 5 vezes mais rápido; uma pessoa leva em média 1,6 hora. O TechCrunch informou que nesse modo ele faz cerca de 300 cliques por minuto. Para ativar, veja nosso [guia passo a passo do Skydive](/pt/tutoriais/como-usar-openai-skydive-no-mac/).

## Quanto custa em reais

O Skydive vem incluído nos planos do ChatGPT, sem cobrança extra. A OpenAI cobra em dólar; as conversões são nossas, com o dólar comercial de fechamento de 15 de dezembro de 2026 (R$ 5,78), e não incluem IOF nem impostos.

| Plano | Horas de Skydive por semana | US$ por mês | R$ por mês |
|---|---|---|---|
| Pro 100 | 5 | 100 | 578 |
| Pro 200 | 10 | 200 | 1.156 |
| Pro 500 (velocidade padrão) | 25 | 500 | 2.891 |
| Pro 500 (velocidade máxima) | 2,7 | 500 | 2.891 |
| Business Premium (cobrança mensal) | 5 | 125 | 723 |

As horas são o máximo se você usar todo o limite do plano só no Skydive. Em pesos mexicanos (19,80 por dólar), o Pro 100 sai por cerca de MXN 1.980.

## Skydive contra o agente do Gemini

O Google lançou seu próprio agente no mesmo dia. São produtos diferentes:

| | OpenAI Skydive | Agente do Gemini |
|---|---|---|
| O que controla | Seu Mac: qualquer app de desktop | Gmail, Agenda, Drive e a web, na nuvem |
| Onde funciona | Só macOS (Windows "em breve") | Android, iOS, web, macOS e Windows |
| Preço | A partir de US$ 100 por mês | Grátis para usuários elegíveis |
| Disponível no Brasil? | Sim, para usuários Pro | Ainda não: só EUA, Canadá, Austrália e Coreia do Sul |

Mais detalhes na nossa matéria sobre o [agente do Gemini](/pt/ferramentas/google-lanca-gemini-agent-gratis/).

## Quando chega ao Brasil?

Já chegou. A OpenAI liberou para todos os usuários Pro **fora** do Espaço Econômico Europeu, Reino Unido e Suíça, e para o Business Premium no mundo todo. Isso inclui Brasil, México e quase toda a América Latina. As exceções são Cuba e Venezuela, que não estão na lista de países onde a OpenAI oferece o ChatGPT. Desta vez, a América Latina recebe antes da Europa.

## Entende português?

A OpenAI não diz. O anúncio fala apenas em instruções "digitadas ou por voz" e não publica lista de idiomas. Vamos testar e atualizar esta matéria.

## O que você precisa para usar

- Um Mac. Não há versão para Windows nem para celular.
- Um cartão internacional que aceite cobrança em dólar; o IOF entra na fatura.
- Não precisa de VPN.

## LGPD e seus dados

O Skydive vê tudo o que está na tela. A OpenAI diz que não guarda imagens, vídeo nem áudio, exceto uma transcrição e um registro de ações quando os filtros de segurança detectam um problema. Se houver dados de clientes na tela, a LGPD continua valendo: a empresa que compartilha a tela segue responsável por eles.

## Um dado que não fecha: qual modelo?

Vários textos dizem que o Skydive "roda no GPT-6.1 Terra". A OpenAI não afirma isso: fala em avanços da família GPT-6 e compara o Skydive com o uso de computador anterior, feito com o GPT-6.1 Terra. O TechCrunch cita outro modelo, "Astra". Até a OpenAI esclarecer, não damos como certo.

## Nossa leitura

Para uma empresa brasileira, quase R$ 600 por mês por 5 horas semanais é caro como assistente pessoal, mas pode se pagar em trabalho de escritório repetitivo: lançamentos em sistemas antigos sem API, conciliações, relatórios que passam de um programa para outro. O limite hoje é outro: a maioria desses escritórios usa Windows, e o Skydive só roda no Mac.`,
    },
    fuentes: [
      { nombre: 'OpenAI: Meet Skydive (14/12/2026), anuncio oficial', url: 'https://openai.com/index/meet-skydive/' },
      { nombre: 'OpenAI: Conoce Skydive (anuncio oficial en español)', url: 'https://openai.com/es-419/index/meet-skydive/' },
      { nombre: 'OpenAI Help Center: About ChatGPT Pro tiers (precios de Pro 100, 200 y 500)', url: 'https://help.openai.com/articles/9793128-about-chatgpt-pro-tiers' },
      { nombre: 'OpenAI Help Center: ChatGPT and OpenAI API supported countries and territories', url: 'https://help.openai.com/en/articles/7947663-supported-countries' },
      { nombre: 'TechCrunch (Tim Fernholz): OpenAI’s Skydive offers high-speed voice-controlled computer use (14/12/2026)', url: 'https://techcrunch.com/2026/12/14/openais-skydive-offers-high-speed-voice-controlled-computer-use/' },
      { nombre: 'Data Studios: ChatGPT Skydive for Mac, plans from $100 (precio de Business Premium) (15/12/2026)', url: 'https://www.datastudios.org/post/chatgpt-skydive-mac-control-pro-business-premium' },
      { nombre: 'Infobae México: precio del dólar, apertura del 15/12/2026 (19.80 MXN)', url: 'https://www.infobae.com/mexico/2026/12/15/precio-del-dolar-hoy-en-mexico-cotizacion-de-apertura-del-15-de-diciembre/' },
      { nombre: 'Jovem Pan: Dólar fecha a R$ 5,7823 em 15/12/2026', url: 'https://jovempan.com.br/economia/dolar-fecha-15-12-2026/' },
      { nombre: 'Dólar Colombia: TRM del 15/12/2026 (3.502,50 COP)', url: 'https://www.dolar-colombia.com/2026-12-14' },
    ],
    relacionados: [{ mx: true }, { mx: true, estado: 'chihuahua' }, { pais: 'br' }, { pais: 'co' }, { pais: 'us' }, { pais: 'ca' }, { pais: 'cu' }, { pais: 've' }],
  },

  {
    id: 'g20-trump-rechaza-regulacion-global-ia',
    seccion: 'noticias',
    tipo: 'NewsArticle',
    presentacion: 'cronica',
    fecha: '2026-12-15',
    slug: {
      es: 'g20-trump-rechaza-regulacion-global-ia',
      en: 'g20-trump-rejects-global-ai-regulation',
      pt: 'g20-trump-rejeita-regulacao-global-ia',
    },
    titulo: {
      es: 'G20 en Florida: Trump rechaza una regulación global de la IA y abre la puerta a reglas con China',
      en: 'G20 in Florida: Trump rejects global AI regulation but is open to guardrail talks with China',
      pt: 'G20 na Flórida: Trump rejeita regulação global da IA, mas admite conversar com a China sobre limites',
    },
    resumen: {
      es: 'En la cumbre del G20 en Doral, con cena en Mar-a-Lago, Trump dijo que EE. UU. "rechaza totalmente" un régimen global para regular la IA, mientras Sheinbaum, Carney, Meloni y otros líderes pidieron salvaguardas.',
      en: 'At the G20 summit in Doral, with a dinner at Mar-a-Lago, Trump said the US "totally rejects" a global regime to regulate AI, while Sheinbaum, Carney, Meloni and other leaders called for safeguards.',
      pt: 'Na cúpula do G20 em Doral, com jantar em Mar-a-Lago, Trump disse que os EUA "rejeitam totalmente" um regime global para regular a IA, enquanto Sheinbaum, Carney, Meloni e outros líderes pediram salvaguardas.',
    },
    cuerpo: {
      es: `La cumbre de líderes del G20 de 2026 se celebró el 14 y 15 de diciembre en Trump National Doral, el club de golf del presidente Donald Trump cerca de Miami, Florida. La noche del 14 de diciembre los líderes cenaron en Mar-a-Lago, la residencia de Trump en Palm Beach, junto a directivos de empresas de IA como Sam Altman (OpenAI), Elon Musk (SpaceX y Tesla) y Dario Amodei (Anthropic), según Associated Press y Hürriyet Daily News.

## Lo que dijo Trump sobre la IA

El 15 de diciembre, segundo y último día, Trump fijó la postura de Estados Unidos: "Estados Unidos rechaza totalmente cualquier intento de construir un régimen globalista para restringir o regular en exceso la superinteligencia", citó Associated Press. Trump usa "superinteligencia" como su término preferido para la IA.

Al mismo tiempo, dijo estar abierto a conversar con China, y quizá con unos pocos países más, sobre algunos límites internacionales, reglas y controles de seguridad, con Estados Unidos y China al frente de esas pláticas.

## Lo que pidieron otros líderes

- **Claudia Sheinbaum (México):** dijo que la IA debe servir a las personas, y no que las personas sirvan a las exigencias de la economía.
- **Mark Carney (Canadá):** el 14 de diciembre pidió acción colectiva ante la capacidad creciente de la IA para ayudar a atacantes cibernéticos, a lo que llamó una "crisis inminente".
- **Giorgia Meloni (Italia):** pidió "compromisos compartidos y verificables" entre gobiernos y empresas de IA.
- **Alexander Stubb (Finlandia):** advirtió de "una catástrofe de IA de una forma u otra".
- **Andy Burnham (Reino Unido):** dijo que la IA encabezará la agenda británica cuando el Reino Unido presida el G20 el próximo año.
- **Vladimir Putin (Rusia):** por videoconferencia, pidió "control riguroso" de la IA y evitar su uso "descontrolado o caótico" por los ejércitos.
- **Xi Jinping (China):** dijo que es responsabilidad de todos orientar la innovación en beneficio de la humanidad.

## Cronología

- **27 de noviembre de 2025:** Trump anuncia que Sudáfrica no será invitada a la cumbre.
- **14 de diciembre de 2026:** primer día en Doral. Carney habla de ciberataques con IA, Stubb advierte de una "catástrofe" y Putin participa solo por video. Por la noche, cena en Mar-a-Lago con directivos de OpenAI, SpaceX y Anthropic.
- **15 de diciembre de 2026:** segundo día. Trump rechaza un régimen global para regular la IA y se abre a pactar límites con China. Al final está prevista una cena privada Trump-Xi.

## Lectura para América Latina

Para la región, el G20 de Doral dejó tres mensajes. Primero, Estados Unidos no va a firmar reglas multilaterales de IA, así que cualquier marco que adopten México, Brasil o Canadá convivirá con un vecino que prefiere la autorregulación. Segundo, si hay límites, Trump quiere negociarlos primero con China: los países latinoamericanos no están en esa mesa. Tercero, la próxima oportunidad real será la presidencia británica del G20 en 2027, que ya anunció que pondrá la IA en primer lugar. Para México y Canadá, socios comerciales directos de EE. UU., la discusión sobre IA llega además mezclada con la de comercio y chips.

## Lo que aún no está confirmado

Al cierre de esta nota (15 de diciembre de 2026) no encontramos en fuentes confiables el texto de una declaración final conjunta sobre IA, ni el resultado de la cena privada entre Trump y Xi, que funcionarios de EE. UU. describieron como social pero en la que se esperaba hablar de IA. La Casa Blanca había rebajado las expectativas de una declaración de consenso. Actualizaremos esta nota si se publica.`,
      en: `The 2026 G20 leaders' summit took place on December 14 and 15 at Trump National Doral, President Donald Trump's golf club near Miami, Florida. On the evening of December 14 the leaders had dinner at Mar-a-Lago, Trump's Palm Beach residence, with AI executives such as Sam Altman (OpenAI), Elon Musk (SpaceX and Tesla) and Dario Amodei (Anthropic), according to the Associated Press and Hürriyet Daily News.

## What Trump said about AI

On December 15, the second and final day, Trump set out the US position: "The United States totally rejects any attempt to construct a globalist regime to restrict or over-regulate super intelligence," the Associated Press reported. Trump uses "super intelligence" as his preferred term for AI.

At the same time, he said he was open to talks with China, and perhaps a few other countries, on some international guardrails, rules and safety checks, with the US and China leading those talks.

## What other leaders asked for

- **Claudia Sheinbaum (Mexico):** said AI should serve people, rather than people serving the economy's demands.
- **Mark Carney (Canada):** on December 14 urged collective action on AI's growing capacity to help cyber attackers, which he called a "looming crisis."
- **Giorgia Meloni (Italy):** called for "shared and verifiable commitments" between governments and AI companies.
- **Alexander Stubb (Finland):** warned of "an AI catastrophe in one form or another."
- **Andy Burnham (United Kingdom):** said AI will top the UK agenda when Britain holds the G20 presidency next year.
- **Vladimir Putin (Russia):** speaking by video link, urged "rigorous control" over AI and preventing its "uncontrolled or chaotic use" by militaries.
- **Xi Jinping (China):** said it is everyone's responsibility to steer innovation toward benefiting humanity.

## Timeline

- **November 27, 2025:** Trump announces South Africa will not be invited to the summit.
- **December 14, 2026:** day one at Doral. Carney speaks about AI-enabled cyberattacks, Stubb warns of a "catastrophe" and Putin joins only by video. In the evening, dinner at Mar-a-Lago with executives from OpenAI, SpaceX and Anthropic.
- **December 15, 2026:** day two. Trump rejects a global regime to regulate AI and is open to agreeing limits with China. A private Trump–Xi dinner is scheduled at the close.

## What it means for Latin America

For the region, the Doral G20 left three messages. First, the United States will not sign multilateral AI rules, so any framework adopted by Mexico, Brazil or Canada will coexist with a neighbor that prefers self-regulation. Second, if there are limits, Trump wants to negotiate them first with China: Latin American countries are not at that table. Third, the next real opportunity will be the UK’s 2027 G20 presidency, which has already said AI will come first. For Mexico and Canada, direct US trading partners, the AI debate also arrives entangled with trade and chips.

## Not yet confirmed

As of publication (December 15, 2026) we found no reliable source with the text of a joint final declaration on AI, nor the outcome of the private Trump–Xi dinner, which US officials described as social but where AI was expected to come up. The White House had set low expectations for a consensus declaration. We will update this article if one is published.`,
      pt: `A cúpula de líderes do G20 de 2026 aconteceu nos dias 14 e 15 de dezembro no Trump National Doral, o clube de golfe do presidente Donald Trump perto de Miami, na Flórida. Na noite de 14 de dezembro, os líderes jantaram em Mar-a-Lago, a residência de Trump em Palm Beach, com executivos de IA como Sam Altman (OpenAI), Elon Musk (SpaceX e Tesla) e Dario Amodei (Anthropic), segundo a Associated Press e o Hürriyet Daily News.

## O que Trump disse sobre IA

Em 15 de dezembro, segundo e último dia, Trump definiu a posição dos EUA: "Os Estados Unidos rejeitam totalmente qualquer tentativa de construir um regime globalista para restringir ou regular em excesso a superinteligência", informou a Associated Press. Trump usa "superinteligência" como seu termo preferido para IA.

Ao mesmo tempo, disse estar aberto a conversar com a China, e talvez com alguns outros países, sobre limites internacionais, regras e verificações de segurança, com EUA e China à frente dessas conversas.

## O que outros líderes pediram

- **Claudia Sheinbaum (México):** disse que a IA deve servir às pessoas, e não as pessoas às exigências da economia.
- **Mark Carney (Canadá):** em 14 de dezembro pediu ação coletiva diante da capacidade crescente da IA de ajudar atacantes cibernéticos, que chamou de "crise iminente".
- **Giorgia Meloni (Itália):** pediu "compromissos compartilhados e verificáveis" entre governos e empresas de IA.
- **Alexander Stubb (Finlândia):** alertou para "uma catástrofe de IA de uma forma ou de outra".
- **Andy Burnham (Reino Unido):** disse que a IA liderará a agenda britânica quando o Reino Unido presidir o G20 no próximo ano.
- **Vladimir Putin (Rússia):** por vídeo, pediu "controle rigoroso" da IA e evitar seu uso "descontrolado ou caótico" por forças armadas.
- **Xi Jinping (China):** disse que é responsabilidade de todos orientar a inovação em benefício da humanidade.

## Linha do tempo

- **27 de novembro de 2025:** Trump anuncia que a África do Sul não será convidada para a cúpula.
- **14 de dezembro de 2026:** primeiro dia em Doral. Carney fala de ciberataques com IA, Stubb alerta para uma "catástrofe" e Putin participa só por vídeo. À noite, jantar em Mar-a-Lago com executivos da OpenAI, SpaceX e Anthropic.
- **15 de dezembro de 2026:** segundo dia. Trump rejeita um regime global para regular a IA e se abre a combinar limites com a China. Um jantar privado Trump-Xi está previsto no encerramento.

## Leitura para a América Latina

Para a região, o G20 de Doral deixou três recados. Primeiro, os Estados Unidos não vão assinar regras multilaterais de IA, então qualquer marco adotado por México, Brasil ou Canadá vai conviver com um vizinho que prefere a autorregulação. Segundo, se houver limites, Trump quer negociá-los primeiro com a China: os países latino-americanos não estão nessa mesa. Terceiro, a próxima oportunidade real será a presidência britânica do G20 em 2027, que já anunciou que colocará a IA em primeiro lugar. Para México e Canadá, parceiros comerciais diretos dos EUA, o debate sobre IA chega ainda misturado ao de comércio e chips.

## O que ainda não está confirmado

Até a publicação (15 de dezembro de 2026) não encontramos em fontes confiáveis o texto de uma declaração final conjunta sobre IA, nem o resultado do jantar privado entre Trump e Xi, que autoridades dos EUA descreveram como social, mas no qual se esperava falar de IA. A Casa Branca havia reduzido as expectativas de uma declaração de consenso. Atualizaremos esta matéria se ela for publicada.`,
    },
    fuentes: [
      { nombre: 'Associated Press vía BNN Bloomberg: Trump says he’s open to AI guardrail talks but rejects establishing broad global regulation (15/12/2026)', url: 'https://www.bnnbloomberg.ca/business/artificial-intelligence/2026/12/15/trump-says-hes-open-to-ai-guardrail-talks-but-rejects-establishing-broad-global-regulation/' },
      { nombre: 'Associated Press vía ABC News: G20 summit opens with leaders split on AI governance, trade and Ukraine', url: 'https://abcnews.com/US/wireStory/trumps-florida-g20-summit-mar-lago-dinner-party-138897403' },
      { nombre: 'Hürriyet Daily News: G20 leaders to wrestle over AI ahead of Trump-Xi dinner (15/12/2026)', url: 'https://www.hurriyetdailynews.com/g20-leaders-to-wrestle-over-ai-ahead-of-trump-xi-dinner-230570' },
      { nombre: 'BNN Bloomberg: Carney meets Lula and Sheinbaum on sidelines of Trump-led leaders’ summit (15/12/2026)', url: 'https://www.bnnbloomberg.ca/tariffs/2026/12/15/carney-to-meet-with-lula-and-sheinbaum-trump-says-he-doesnt-respect-some-leaders-live-g20-updates/' },
      { nombre: 'PBS NewsHour: China’s Xi calls for “unfettered trade” as G20 summit opens in Florida (14/12/2026)', url: 'https://www.pbs.org/newshour/world/mar-a-lago-g20-summit-talks-expected-to-touch-on-ai-and-war-in-ukraine' },
      { nombre: 'Wikipedia: 2026 G20 Miami summit', url: 'https://en.wikipedia.org/wiki/2026_G20_Miami_summit' },
    ],
    relacionados: [
      { pais: 'us', region: 'florida', ciudad: 'miami' },
      { pais: 'us', region: 'florida' },
      { mx: true },
      { pais: 'ca' },
      { pais: 'br' },
    ],
  },

  {
    id: 'jumpad-ronda-semilla',
    seccion: 'startups',
    tipo: 'NewsArticle',
    presentacion: 'ficha',
    ficha: {
      titulo: { es: 'Ficha de la empresa', en: 'Company profile', pt: 'Ficha da empresa' },
      filas: {
        es: [['Empresa', 'Jumpad (Brasil)'], ['Creada', '2025; opera de forma oficial desde septiembre de 2026'], ['Fundadores', 'Maurício Chamati, cofundador de Mercado Bitcoin y su CTO hasta 2022; Danilo Barsotti, exCTO de Mercado Bitcoin y de idwall'], ['Ronda', 'Semilla de US$2,6 millones; la anterior fue de US$1 millón'], ['Lidera', 'Citrino, fondo cuyo principal aportante es Totvs'], ['Coinversionistas', 'Headline Ventures (gestora de Romero Rodrigues) y Linx Ventures'], ['Clientes', '10, entre ellos la papelera Irani y Pacific Sec (ciberseguridad ofensiva)'], ['Meta a fines de 2027', '30 clientes y facturación mensual de US$500 mil a US$1 millón (dato de la empresa)'], ['Expansión', 'Socios locales a comisión: ya en África y Dubái; busca distribuidor en EE. UU.'], ['Competidor de referencia', 'Glean (EE. UU.), valuada en más de US$7.000 millones en junio de 2025']],
        en: [['Company', 'Jumpad (Brazil)'], ['Founded', '2025; officially operating since September 2026'], ['Founders', 'Maurício Chamati, Mercado Bitcoin co-founder and its CTO until 2022; Danilo Barsotti, former CTO of Mercado Bitcoin and idwall'], ['Round', 'US$2.6 million seed; the previous round was US$1 million'], ['Lead', 'Citrino, a fund whose main backer is Totvs'], ['Co-investors', 'Headline Ventures (Romero Rodrigues’s firm) and Linx Ventures'], ['Customers', '10, including paper maker Irani and Pacific Sec (offensive cybersecurity)'], ['Goal by end of 2027', '30 customers and US$500,000 to US$1 million in monthly revenue (company figure)'], ['Expansion', 'Local partners on commission: already in Africa and Dubai; seeking a US distributor'], ['Benchmark competitor', 'Glean (US), valued at more than US$7 billion in June 2025']],
        pt: [['Empresa', 'Jumpad (Brasil)'], ['Criada', '2025; em operação oficial desde setembro de 2026'], ['Fundadores', 'Maurício Chamati, cofundador do Mercado Bitcoin e seu CTO até 2022; Danilo Barsotti, ex-CTO do Mercado Bitcoin e da idwall'], ['Rodada', 'Seed de US$ 2,6 milhões; a anterior foi de US$ 1 milhão'], ['Liderança', 'Citrino, fundo cujo principal cotista é a Totvs'], ['Coinvestidores', 'Headline Ventures (gestora de Romero Rodrigues) e Linx Ventures'], ['Clientes', '10, entre eles a Irani (papel e celulose) e a Pacific Sec (cibersegurança ofensiva)'], ['Meta para o fim de 2027', '30 clientes e faturamento mensal de US$ 500 mil a US$ 1 milhão (dado da empresa)'], ['Expansão', 'Canais locais por comissão: já na África e em Dubai; busca distribuidor nos EUA'], ['Concorrente de referência', 'Glean (EUA), avaliada em mais de US$ 7 bilhões em junho de 2025']],
      },
    },
    fecha: '2026-12-15',
    slug: {
      es: 'jumpad-levanta-2-6-millones-ia-empresarial-brasil',
      en: 'jumpad-raises-2-6-million-enterprise-ai-brazil',
      pt: 'jumpad-capta-2-6-milhoes-ia-empresarial-brasil',
    },
    titulo: {
      es: 'La brasileña Jumpad levanta US$2,6 millones para que las empresas usen IA sin entregar sus datos',
      en: 'Brazil’s Jumpad raises US$2.6 million so companies can use AI without handing over their data',
      pt: 'A brasileira Jumpad capta US$ 2,6 milhões para empresas usarem IA sem entregar seus dados',
    },
    resumen: {
      es: 'La startup de Maurício Chamati, cofundador de Mercado Bitcoin, cerró una ronda semilla de US$2,6 millones liderada por Citrino, con Headline y Linx Ventures. Vende una capa de IA que se instala en la nube del propio cliente y controla qué modelo usa cada empleado y cuánto gasta.',
      en: 'The startup of Maurício Chamati, co-founder of Mercado Bitcoin, closed a US$2.6 million seed round led by Citrino, with Headline and Linx Ventures. It sells an AI layer that installs in the customer’s own cloud and controls which model each employee uses and how much they spend.',
      pt: 'A startup de Maurício Chamati, cofundador do Mercado Bitcoin, fechou uma rodada seed de US$ 2,6 milhões liderada pela Citrino, com Headline e Linx Ventures. Vende uma camada de IA instalada na nuvem do próprio cliente que controla qual modelo cada funcionário usa e quanto gasta.',
    },
    cuerpo: {
      es: `Jumpad, startup brasileña de IA para empresas, cerró una ronda semilla de **US$2,6 millones**. La lideró Citrino, el fondo cuyo principal aportante es la empresa brasileña de software de gestión Totvs, y participaron Headline Ventures y Linx Ventures. La primicia la dio Brazil Journal el 14 de diciembre de 2026; SpaceMoney, Startups.com.br y otros medios la retomaron después. Es su segunda ronda: antes había levantado US$1 millón.

"La IA trae un potencial enorme, pero vemos un gran desgobierno en su adopción", dijo Maurício Chamati a Brazil Journal.

## Cómo funciona el producto

Jumpad es una capa intermedia entre la empresa y los modelos de IA. Se instala en la nube del propio cliente, en una nube privada o en sus servidores, y desde ahí:

- Ofrece a los empleados un chat parecido a ChatGPT o Claude. El usuario elige el modelo o deja que la plataforma elija el más adecuado para cada pedido.
- Responde con información de la propia empresa: se conecta a ERP y CRM y puede indexar reuniones grabadas, documentos, hojas de cálculo y presentaciones.
- Permite limitar los modelos más caros a pocos empleados y fijar presupuestos de IA por empresa, área y persona, con límites y alertas.
- Da permisos por acción: un agente puede leer un correo libremente, pero necesita aprobación de una persona para enviarlo.

Según la empresa, Jumpad no recibe los datos de sus clientes.

## Su modelo de negocio

Los fundadores se comparan con dos referencias de EE. UU. La principal es Glean, que hace algo parecido y fue valuada en más de US$7.000 millones en su ronda de junio de 2025. La otra es Palantir: Jumpad dice que, a diferencia de Palantir, que trabaja como consultora, ella vende una plataforma, lo que requiere menos inversión. Para los clientes que sí quieren consultoría, negocia alianzas con McKinsey y KPMG.

Para crecer fuera de Brasil no abre oficinas: trabaja con socios locales que cobran comisión. Ya tiene socios en África y Dubái y busca un distribuidor en Estados Unidos. El dinero de la ronda irá a ventas, a entrar en nuevos países y a tecnología.

## Análisis de Noticias IA

Tres cosas nos parecen relevantes para quien sigue la IA en América Latina:

1. **El problema que ataca es real y es de gobierno, no de tecnología.** Las empresas ya tienen acceso a buenos modelos; lo que les falta es control: quién usa qué, cuánto cuesta y qué datos salen. Jumpad vende ese control, no un modelo propio.
2. **El inversionista dice mucho.** Que lidere un fondo ligado a Totvs, cuyo software de gestión ya está en muchas empresas brasileñas, sugiere un camino natural de distribución hacia esa base de clientes. Ni Jumpad ni Totvs han anunciado un acuerdo comercial; es nuestra lectura.
3. **La meta es ambiciosa.** Pasar de 10 a 30 clientes en un año es posible, pero facturar entre US$500 mil y US$1 millón al mes implicaría contratos promedio de US$17 mil a US$33 mil mensuales por cliente. Es un dato de la propia empresa y conviene seguirlo.

## Lo que no pudimos confirmar

Otros sitios atribuyen la nota a Descubre.vc y LatamList; no encontramos esas publicaciones, así que no las citamos. También aparece el nombre "Lynx" o "Link" Ventures en algunos medios; usamos **Linx Ventures**, como lo escriben Brazil Journal, la fuente original, y SpaceMoney.`,
      en: `Jumpad, a Brazilian enterprise AI startup, closed a **US$2.6 million** seed round. It was led by Citrino, the fund whose main backer is Brazilian business-management software company Totvs, with participation from Headline Ventures and Linx Ventures. Brazil Journal broke the story on December 14, 2026; SpaceMoney, Startups.com.br and other outlets followed. It is the company’s second round, after an earlier US$1 million raise.

"AI brings enormous potential, but we see a lot of ungoverned adoption," Maurício Chamati told Brazil Journal.

## How the product works

Jumpad is a layer between the company and AI models. It installs in the customer’s own cloud, a private cloud or its own servers, and from there:

- Gives employees a chat similar to ChatGPT or Claude. Users pick a model or let the platform pick the best one for each request.
- Answers with the company’s own information: it connects to ERP and CRM systems and can index recorded meetings, documents, spreadsheets and presentations.
- Lets companies restrict the most expensive models to a few employees and set AI budgets by company, department and person, with limits and alerts.
- Grants permissions per action: an agent can read an email freely but needs a person’s approval to send one.

The company says Jumpad does not receive its customers’ data.

## The business model

The founders compare themselves with two US references. The main one is Glean, which does something similar and was valued at more than US$7 billion in its June 2025 round. The other is Palantir: Jumpad says that unlike Palantir, which works as a consultancy, it sells a platform, which requires less investment. For customers who do want consulting, it is negotiating partnerships with McKinsey and KPMG.

To grow outside Brazil it does not open offices: it works with local partners paid on commission. It already has partners in Africa and Dubai and is looking for a US distributor. The money will go to sales, entering new countries and technology.

## Noticias IA analysis

Three things stand out for anyone following AI in Latin America:

1. **The problem it tackles is real, and it is about governance, not technology.** Companies already have access to good models; what they lack is control over who uses what, what it costs and what data leaves the building. Jumpad sells that control, not its own model.
2. **The investor says a lot.** A lead fund tied to Totvs, whose management software is already in many Brazilian companies, suggests a natural distribution path into that customer base. Neither Jumpad nor Totvs has announced a commercial deal; this is our reading.
3. **The goal is ambitious.** Growing from 10 to 30 customers in a year is plausible, but US$500,000 to US$1 million in monthly revenue would mean average contracts of US$17,000 to US$33,000 a month per customer. It is a company figure worth tracking.

## What we could not confirm

Other sites attribute the story to Descubre.vc and LatamList; we could not find those articles, so we do not cite them. Some outlets also spell the co-investor "Lynx" or "Link" Ventures; we use **Linx Ventures**, as written by Brazil Journal, the original source, and SpaceMoney.`,
      pt: `A Jumpad, startup brasileira de IA para empresas, fechou uma rodada seed de **US$ 2,6 milhões**. A liderança foi da Citrino, fundo cujo principal cotista é a empresa brasileira de software de gestão Totvs, com participação da Headline Ventures e da Linx Ventures. O Brazil Journal deu a notícia em primeira mão em 14 de dezembro de 2026; a SpaceMoney, o Startups.com.br e outros veículos repercutiram depois. É a segunda captação da empresa, depois de uma rodada anterior de US$ 1 milhão.

"A AI traz um potencial enorme, mas vemos uma desgovernança grande na adoção", disse Maurício Chamati ao Brazil Journal.

## Como o produto funciona

A Jumpad é uma camada intermediária entre a empresa e os modelos de IA. É instalada na nuvem do próprio cliente, em nuvem privada ou em servidores próprios, e a partir daí:

- Oferece aos funcionários um chat parecido com o ChatGPT ou o Claude. O usuário escolhe o modelo ou deixa a plataforma escolher o melhor para cada pedido.
- Responde com informações da própria empresa: conecta ERPs e CRMs e pode indexar reuniões gravadas, documentos, planilhas e apresentações.
- Permite restringir os modelos mais caros a poucos funcionários e definir orçamentos de IA por empresa, área e pessoa, com limites e alertas.
- Dá permissões por ação: um agente pode ler um e-mail livremente, mas precisa de aprovação humana para enviá-lo.

Segundo a empresa, a Jumpad não recebe os dados dos clientes.

## O modelo de negócio

Os fundadores se comparam a duas referências dos EUA. A principal é a Glean, que faz algo parecido e foi avaliada em mais de US$ 7 bilhões na rodada de junho de 2025. A outra é a Palantir: a Jumpad diz que, ao contrário da Palantir, que atua como consultoria, vende uma plataforma, o que exige menos investimento. Para clientes que querem consultoria, negocia parcerias com McKinsey e KPMG.

Para crescer fora do Brasil, não abre escritórios: trabalha com canais locais remunerados por comissão. Já tem parceiros na África e em Dubai e busca um distribuidor nos Estados Unidos. Os recursos vão para vendas, entrada em novos países e tecnologia.

## Análise do Noticias IA

Três pontos chamam a atenção para quem acompanha IA na América Latina:

1. **O problema é real e é de governança, não de tecnologia.** As empresas já têm acesso a bons modelos; falta controle sobre quem usa o quê, quanto custa e quais dados saem. A Jumpad vende esse controle, não um modelo próprio.
2. **O investidor diz muito.** Um fundo ligado à Totvs, cujo software de gestão já está em muitas empresas brasileiras, na liderança sugere um caminho natural de distribuição para essa base. Nem a Jumpad nem a Totvs anunciaram acordo comercial; é a nossa leitura.
3. **A meta é ambiciosa.** Ir de 10 para 30 clientes em um ano é viável, mas faturar de US$ 500 mil a US$ 1 milhão por mês significaria contratos médios de US$ 17 mil a US$ 33 mil mensais por cliente. É um dado da própria empresa, que vale acompanhar.

## O que não conseguimos confirmar

Outros sites atribuem a notícia ao Descubre.vc e à LatamList; não encontramos essas publicações, por isso não as citamos. Alguns veículos também escrevem "Lynx" ou "Link" Ventures; usamos **Linx Ventures**, como escrevem o Brazil Journal, fonte original, e a SpaceMoney.`,
    },
    fuentes: [
      { nombre: 'Brazil Journal (Pedro Arbex): Jumpad, do fundador do Mercado Bitcoin, aposta em AI com soberania dos dados (14/12/2026), fuente original', url: 'https://braziljournal.com/jumpad-do-fundador-do-mercado-bitcoin-aposta-em-ai-com-soberania-dos-dados' },
      { nombre: 'Startups.com.br (Gabriela Del Carmen): Jumpad, de cofundador do Mercado Bitcoin, capta US$ 2,6M (15/12/2026)', url: 'https://startups.com.br/negocios/rodada-de-investimento/jumpad-de-cofundador-do-mercado-bitcoin-capta-us-26m/' },
      { nombre: 'SpaceMoney: Jumpad capta US$ 2,6 milhões em rodada seed (14/12/2026)', url: 'https://www.spacemoney.com.br/tecnologia/jumpad-capta-us-26-milhoes-ia-corporativa' },
      { nombre: 'Startups Latam: Startup brasileña que permite usar IA sin perder el control de los datos levanta US$2,6 millones (15/12/2026)', url: 'https://startupslatam.com/startup-brasilena-que-permite-usar-ia-sin-perder-el-control-de-los-datos-levanta-us26-millones-en-una-ronda-seed-liderada-por-citrino/' },
    ],
    relacionados: [{ pais: 'br' }, { pais: 'br', region: 'sao-paulo' }],
  },

  {
    id: 'google-gemini-agent',
    seccion: 'herramientas',
    tipo: 'NewsArticle',
    presentacion: 'preguntas',
    fecha: '2026-12-15',
    slug: {
      es: 'google-lanza-gemini-agent-gratis',
      en: 'google-launches-free-gemini-agent',
      pt: 'google-lanca-gemini-agent-gratis',
    },
    titulo: {
      es: 'Google lanza el agente de Gemini: hace tareas en segundo plano con Gmail, Calendar y Drive',
      en: 'Google launches the Gemini agent: background tasks across Gmail, Calendar and Drive',
      pt: 'Google lança o agente do Gemini: tarefas em segundo plano com Gmail, Agenda e Drive',
    },
    resumen: {
      es: 'El 14 de diciembre de 2026 Google lanzó un agente gratuito dentro de la app de Gemini, disponible primero en EE. UU., Canadá, Australia y Corea del Sur, y actualizó Gemini Live en más de 70 idiomas.',
      en: 'On December 14, 2026, Google launched a free agent inside the Gemini app, first available in the US, Canada, Australia and South Korea, and upgraded Gemini Live in more than 70 languages.',
      pt: 'Em 14 de dezembro de 2026, o Google lançou um agente gratuito no app do Gemini, primeiro nos EUA, Canadá, Austrália e Coreia do Sul, e atualizou o Gemini Live em mais de 70 idiomas.',
    },
    cuerpo: {
      es: `Google presentó el 14 de diciembre de 2026 un nuevo **agente de Gemini**, una pestaña dentro de la app de Gemini que reúne preguntas rápidas, planes y tareas en segundo plano en una sola conversación que recuerda dónde te quedaste.

## ¿Qué puede hacer el agente?

- Preparar un resumen matutino con tu correo y tu calendario, y avisarte de facturas sin pagar, citas encimadas o correos urgentes.
- Trabajar con Gmail, Calendar, Drive y la web: comparar precios, redactar respuestas y buscar información.
- Iniciar sesión en sitios con el Administrador de contraseñas de Google, vigilar ofertas y pagar con Google Pay (este último, solo en EE. UU.).
- Llamar a negocios para pedir cotizaciones o reservas (solo en EE. UU., Canadá, Australia y Nueva Zelanda).

## ¿Dónde y cuándo se puede usar?

- Gratis para usuarios elegibles en **Estados Unidos, Canadá, Australia y Corea del Sur** desde el 14 de diciembre. Google dice que llegará a más países a inicios del próximo año.
- Funciona en Android, iOS, web, macOS y Windows.
- Para usarlo: abre la app de Gemini y elige la pestaña "Agent" en el menú izquierdo.

## ¿Puede comprar o enviar mensajes sin permiso?

Las acciones importantes, como enviar mensajes o completar compras, piden tu aprobación con voz o un toque. Puedes ver el avance en la sección "Activity" y tomar el control. Las tareas web corren en máquinas virtuales aisladas por hardware en la nube de Google.

## ¿Qué cambió en Gemini Live?

Google también actualizó Gemini Live, gratis en Android e iOS en más de 70 idiomas (por ahora sin Reino Unido ni el Espacio Económico Europeo). Puede usar la cámara o compartir pantalla y sigue trabajando en tareas aunque cuelgues.

## ¿Llega a México y América Latina?

Todavía no: el agente no está disponible en la región por ahora; la nueva versión de Gemini Live sí.

## ¿Vale la pena? Nuestra evaluación

Para quien vive en EE. UU. o Canadá y ya usa Gmail y Calendar, el agente puede ahorrar tiempo en tareas repetitivas, como revisar correos pendientes o comparar precios. El costo es la privacidad: para que funcione hay que darle acceso a tu bandeja y a tus contraseñas guardadas. Nuestra recomendación es activarlo solo con las apps que de verdad necesitas y revisar la sección "Activity" las primeras semanas. En América Latina, por ahora, lo útil es la nueva versión de Gemini Live.`,
      en: `On December 14, 2026, Google introduced a new **Gemini agent**, a tab inside the Gemini app that brings quick questions, plans and background tasks into a single conversation that remembers where you left off.

## What can the agent do?

- Prepare a morning rundown from your email and calendar, and flag unpaid invoices, double bookings or urgent emails.
- Work across Gmail, Calendar, Drive and the web: compare prices, draft replies and look things up.
- Sign in to sites with Google Password Manager, monitor deals and check out with Google Pay (US only).
- Call businesses for quotes or bookings (US, Canada, Australia and New Zealand only).

## Where and when can I use it?

- Free for eligible users in the **United States, Canada, Australia and South Korea** from December 14. Google says more countries will follow early next year.
- Works on Android, iOS, web, macOS and Windows.
- To use it: open the Gemini app and pick the "Agent" tab in the left menu.

## Can it buy things or send messages without permission?

Important actions such as sending messages or completing purchases require approval by voice or a single tap. You can follow progress in the "Activity" section and take over. Web tasks run in hardware-isolated virtual machines in Google’s cloud.

## What changed in Gemini Live?

Google also upgraded Gemini Live, free on Android and iOS in more than 70 languages (for now excluding the UK and the European Economic Area). It can use your camera or screen and keeps working on tasks after you hang up.

## Is it coming to Latin America?

Not yet: the agent is not available in the region; the new Gemini Live is.

## Is it worth it? Our assessment

If you live in the US or Canada and already use Gmail and Calendar, the agent can save time on repetitive tasks such as checking pending emails or comparing prices. The cost is privacy: to work, it needs access to your inbox and saved passwords. We recommend connecting only the apps you really need and checking the "Activity" section during the first weeks. In Latin America, for now, the useful part is the new Gemini Live.`,
      pt: `Em 14 de dezembro de 2026, o Google apresentou um novo **agente do Gemini**, uma aba no app do Gemini que reúne perguntas rápidas, planos e tarefas em segundo plano em uma única conversa que lembra onde você parou.

## O que o agente faz?

- Prepara um resumo matinal com seu e-mail e agenda, e avisa sobre faturas em aberto, compromissos sobrepostos ou e-mails urgentes.
- Trabalha com Gmail, Agenda, Drive e a web: compara preços, redige respostas e pesquisa informações.
- Faz login em sites com o Gerenciador de Senhas do Google, monitora ofertas e paga com Google Pay (somente nos EUA).
- Liga para empresas para pedir orçamentos ou reservas (somente EUA, Canadá, Austrália e Nova Zelândia).

## Onde e quando dá para usar?

- Gratuito para usuários elegíveis nos **Estados Unidos, Canadá, Austrália e Coreia do Sul** desde 14 de dezembro. O Google diz que chegará a mais países no início do próximo ano.
- Funciona em Android, iOS, web, macOS e Windows.
- Para usar: abra o app do Gemini e escolha a aba "Agent" no menu à esquerda.

## Ele pode comprar ou enviar mensagens sem permissão?

Ações importantes, como enviar mensagens ou concluir compras, exigem aprovação por voz ou um toque. Você acompanha o progresso na seção "Activity" e pode assumir o controle. As tarefas na web rodam em máquinas virtuais isoladas por hardware na nuvem do Google.

## O que mudou no Gemini Live?

O Google também atualizou o Gemini Live, gratuito no Android e no iOS em mais de 70 idiomas (por enquanto sem Reino Unido e Espaço Econômico Europeu). Ele pode usar a câmera ou compartilhar a tela e continua as tarefas mesmo depois que você desliga.

## Chega ao Brasil e à América Latina?

Ainda não: o agente não está disponível na região por enquanto; o novo Gemini Live, sim.

## Vale a pena? Nossa avaliação

Para quem mora nos EUA ou no Canadá e já usa Gmail e Agenda, o agente pode economizar tempo em tarefas repetitivas, como checar e-mails pendentes ou comparar preços. O custo é a privacidade: para funcionar, ele precisa de acesso à sua caixa de entrada e às senhas salvas. Recomendamos conectar só os apps realmente necessários e acompanhar a seção "Activity" nas primeiras semanas. Na América Latina, por enquanto, o que vale é o novo Gemini Live.`,
    },
    fuentes: [
      { nombre: 'Google (blog oficial): New Gemini agent (14/12/2026)', url: 'https://blog.google/innovation-and-ai/products/gemini-app/new-gemini-agent/' },
      { nombre: 'The Decoder: Google’s new Gemini agent and Gemini 4 Live turn AI into an autonomous assistant (14/12/2026)', url: 'https://the-decoder.com/googles-new-gemini-agent-and-gemini-4-live-turn-ai-into-an-autonomous-assistant/' },
    ],
    relacionados: [{ pais: 'us' }, { pais: 'ca' }],
  },

  {
    id: 'deepseek-v4-1-flash-1214',
    seccion: 'investigacion',
    tipo: 'NewsArticle',
    presentacion: 'tecnica',
    ficha: {
      titulo: { es: 'Ficha técnica', en: 'Spec sheet', pt: 'Ficha técnica' },
      filas: {
        es: [['Modelo', 'DeepSeek-V4.1-Flash-1214'], ['Laboratorio', 'DeepSeek (China)'], ['Parámetros totales', '763.000 millones (activos por token: no publicado)'], ['Licencia', 'MIT (pesos y código)'], ['Contexto recomendado', '1 millón de tokens; salida de al menos 256.000'], ['Formatos de pesos', 'BF16, F32, F8_E4M3, I8'], ['Cómo servirlo', 'Transformers, vLLM, SGLang, Docker Model Runner'], ['Versión anterior', 'V4.1-Flash-1017']],
        en: [['Model', 'DeepSeek-V4.1-Flash-1214'], ['Lab', 'DeepSeek (China)'], ['Total parameters', '763 billion (active per token: not published)'], ['License', 'MIT (weights and code)'], ['Recommended context', '1 million tokens; at least 256,000 output'], ['Weight formats', 'BF16, F32, F8_E4M3, I8'], ['Serving', 'Transformers, vLLM, SGLang, Docker Model Runner'], ['Previous version', 'V4.1-Flash-1017']],
        pt: [['Modelo', 'DeepSeek-V4.1-Flash-1214'], ['Laboratório', 'DeepSeek (China)'], ['Parâmetros totais', '763 bilhões (ativos por token: não publicado)'], ['Licença', 'MIT (pesos e código)'], ['Contexto recomendado', '1 milhão de tokens; saída de pelo menos 256 mil'], ['Formatos dos pesos', 'BF16, F32, F8_E4M3, I8'], ['Como servir', 'Transformers, vLLM, SGLang, Docker Model Runner'], ['Versão anterior', 'V4.1-Flash-1017']],
      },
    },
    fecha: '2026-12-15',
    slug: {
      es: 'deepseek-v4-1-flash-1214-modelo-abierto',
      en: 'deepseek-v4-1-flash-1214-open-model',
      pt: 'deepseek-v4-1-flash-1214-modelo-aberto',
    },
    titulo: {
      es: 'DeepSeek publica V4.1-Flash-1214: modelo abierto de 763.000 millones de parámetros con licencia MIT',
      en: 'DeepSeek releases V4.1-Flash-1214: a 763-billion-parameter open model under the MIT license',
      pt: 'DeepSeek publica V4.1-Flash-1214: modelo aberto de 763 bilhões de parâmetros com licença MIT',
    },
    resumen: {
      es: 'La nueva versión del modelo de DeepSeek sube de 39,2 a 61,1 puntos en Terminal-Bench 4.1 frente a la versión de octubre, admite contexto de 1 millón de tokens y sus pesos se pueden descargar en Hugging Face.',
      en: 'The new DeepSeek model version rises from 39.2 to 61.1 on Terminal-Bench 4.1 versus the October release, supports a 1-million-token context and its weights can be downloaded from Hugging Face.',
      pt: 'A nova versão do modelo da DeepSeek sobe de 39,2 para 61,1 pontos no Terminal-Bench 4.1 em relação à versão de outubro, aceita contexto de 1 milhão de tokens e os pesos podem ser baixados no Hugging Face.',
    },
    cuerpo: {
      es: `El laboratorio chino DeepSeek publicó en Hugging Face **DeepSeek-V4.1-Flash-1214**, una actualización de su modelo V4.1-Flash enfocada en programación y control de computadoras. Los pesos y el código están bajo licencia **MIT**, que permite uso comercial.

## Lo que mejoró, según sus propias pruebas

| Prueba | V4.1-Flash-1017 | V4.1-Flash-1214 |
|---|---|---|
| Terminal-Bench 4.1 | 39,2 | 61,1 |
| THU-ResearchMath | 42,7 | 65,7 |

También reporta 83,3 en OSWorld V2.1 (en un subconjunto de 82 tareas sin conexión) y 46,5 en Terminal-Bench Science 0.1. Las pruebas de agentes de código se corrieron con Claude Code como entorno. THU-ResearchMath es una prueba privada de la Universidad Tsinghua de 65 problemas.

Según la ficha, el modelo iguala aproximadamente a modelos abiertos varias veces más grandes, pero sigue detrás de los mejores modelos propietarios. La mejora principal está en las llamadas a herramientas en paralelo, que reducen idas y vueltas y acortan el tiempo total de cada tarea. El precio de la API no cambió, según The Neuron.

Estas cifras las publica DeepSeek; no las hemos verificado de forma independiente.

## Qué significa para quien desarrolla en la región

Un modelo con licencia MIT y pesos descargables permite a una empresa o una universidad de la región correrlo en su propia infraestructura, sin enviar datos a otro país y sin pagar por cada consulta. Es el mismo argumento de soberanía de datos que hoy venden startups como la brasileña Jumpad. Pero 763.000 millones de parámetros no caben en una laptop: hace falta un servidor con varias GPU o rentar nube. Para la mayoría, la vía práctica seguirá siendo la API de DeepSeek o versiones más pequeñas.`,
      en: `Chinese lab DeepSeek released **DeepSeek-V4.1-Flash-1214** on Hugging Face, an update to its V4.1-Flash model focused on coding and computer control. Weights and code are under the **MIT** license, which allows commercial use.

## What improved, by its own benchmarks

| Benchmark | V4.1-Flash-1017 | V4.1-Flash-1214 |
|---|---|---|
| Terminal-Bench 4.1 | 39.2 | 61.1 |
| THU-ResearchMath | 42.7 | 65.7 |

It also reports 83.3 on OSWorld V2.1 (on an 82-task offline subset) and 46.5 on Terminal-Bench Science 0.1. Coding-agent benchmarks were run with Claude Code as the harness. THU-ResearchMath is a private 65-problem Tsinghua University benchmark.

According to the model card, the model roughly matches open models several times its size but still trails the leading proprietary models. The main improvement is parallel tool calling, which cuts round trips and shortens end-to-end task time. API pricing is unchanged, according to The Neuron.

These figures are published by DeepSeek; we have not verified them independently.

## What it means for developers in the region

An MIT-licensed model with downloadable weights lets a company or university in the region run it on its own infrastructure, without sending data abroad and without paying per query. It is the same data-sovereignty argument that startups such as Brazil’s Jumpad are selling today. But 763 billion parameters do not fit on a laptop: you need a multi-GPU server or rented cloud capacity. For most people, the practical route will remain DeepSeek’s API or smaller versions.`,
      pt: `O laboratório chinês DeepSeek publicou no Hugging Face o **DeepSeek-V4.1-Flash-1214**, uma atualização do modelo V4.1-Flash focada em programação e controle de computadores. Pesos e código estão sob licença **MIT**, que permite uso comercial.

## O que melhorou, segundo os próprios testes

| Teste | V4.1-Flash-1017 | V4.1-Flash-1214 |
|---|---|---|
| Terminal-Bench 4.1 | 39,2 | 61,1 |
| THU-ResearchMath | 42,7 | 65,7 |

A empresa também informa 83,3 no OSWorld V2.1 (em um subconjunto offline de 82 tarefas) e 46,5 no Terminal-Bench Science 0.1. Os testes de agentes de código usaram o Claude Code como ambiente. O THU-ResearchMath é um teste privado da Universidade Tsinghua com 65 problemas.

Segundo a ficha, o modelo equivale aproximadamente a modelos abertos várias vezes maiores, mas ainda fica atrás dos melhores modelos proprietários. A principal melhoria são as chamadas de ferramentas em paralelo, que reduzem idas e vindas e encurtam o tempo total de cada tarefa. O preço da API não mudou, segundo o The Neuron.

Esses números são publicados pela DeepSeek; não os verificamos de forma independente.

## O que significa para quem desenvolve na região

Um modelo com licença MIT e pesos para download permite que uma empresa ou universidade da região o rode na própria infraestrutura, sem enviar dados ao exterior e sem pagar por consulta. É o mesmo argumento de soberania de dados que startups como a brasileira Jumpad vendem hoje. Mas 763 bilhões de parâmetros não cabem em um notebook: é preciso um servidor com várias GPUs ou nuvem alugada. Para a maioria, o caminho prático continuará sendo a API da DeepSeek ou versões menores.`,
    },
    fuentes: [
      { nombre: 'Hugging Face: deepseek-ai/DeepSeek-V4.1-Flash-1214 (ficha del modelo)', url: 'https://huggingface.co/deepseek-ai/DeepSeek-V4.1-Flash-1214' },
      { nombre: 'The Neuron: Everything that happened in AI today, December 15, 2026', url: 'https://www.theneuron.ai/digest/everything-that-happened-in-ai-today-december-15-2026/' },
    ],
    relacionados: [],
  },

  {
    id: 'tutorial-openai-skydive',
    seccion: 'tutoriales',
    tipo: 'TechArticle',
    presentacion: 'guia',
    ficha: {
      titulo: { es: 'Antes de empezar', en: 'Before you start', pt: 'Antes de começar' },
      filas: {
        es: [['Necesitas', 'Mac con la app de escritorio de ChatGPT actualizada'], ['Planes', 'Pro (fuera de EEE, Reino Unido y Suiza) o Business Premium'], ['Tiempo', 'Unos 2 minutos para activarlo'], ['Para detenerlo', 'Botón de detener o Escape dos veces']],
        en: [['You need', 'A Mac with the latest ChatGPT desktop app'], ['Plans', 'Pro (outside the EEA, UK and Switzerland) or Business Premium'], ['Time', 'About 2 minutes to turn on'], ['To stop it', 'Stop button or press Escape twice']],
        pt: [['Você precisa', 'Mac com o app de desktop do ChatGPT atualizado'], ['Planos', 'Pro (fora do EEE, Reino Unido e Suíça) ou Business Premium'], ['Tempo', 'Cerca de 2 minutos para ativar'], ['Para parar', 'Botão de parar ou Escape duas vezes']],
      },
    },
    fecha: '2026-12-15',
    slug: {
      es: 'como-usar-openai-skydive-en-mac',
      en: 'how-to-use-openai-skydive-on-mac',
      pt: 'como-usar-openai-skydive-no-mac',
    },
    titulo: {
      es: 'Cómo empezar a usar Skydive, el nuevo asistente de OpenAI que maneja tu Mac',
      en: 'How to get started with Skydive, OpenAI’s new assistant that operates your Mac',
      pt: 'Como começar a usar o Skydive, o novo assistente da OpenAI que opera seu Mac',
    },
    resumen: {
      es: 'Guía paso a paso para activar Skydive en la app de ChatGPT para macOS: quién puede usarlo, cómo iniciarlo, cómo detenerlo y cuántas horas por semana incluye cada plan, según OpenAI.',
      en: 'Step-by-step guide to turning on Skydive in the ChatGPT app for macOS: who can use it, how to start and stop it, and how many hours per week each plan includes, according to OpenAI.',
      pt: 'Guia passo a passo para ativar o Skydive no app do ChatGPT para macOS: quem pode usar, como iniciar e parar, e quantas horas por semana cada plano inclui, segundo a OpenAI.',
    },
    cuerpo: {
      es: `OpenAI presentó el 14 de diciembre de 2026 **Skydive**, una función de la app de ChatGPT para Mac que ve tu pantalla en tiempo real y hace clics, escribe y navega entre aplicaciones mientras tú miras. Se le dan instrucciones escribiendo o hablando.

## Antes de empezar: ¿lo puedes usar?

- Solo funciona en la **app de escritorio de ChatGPT para macOS**. OpenAI dice que la versión para Windows llegará "pronto".
- Está disponible para todos los usuarios **Pro** fuera del Espacio Económico Europeo, Reino Unido y Suiza, y para todos los usuarios **Business Premium** en el mundo. Eso incluye a usuarios Pro de México y el resto de América.

## Paso a paso

1. Actualiza la app de escritorio de ChatGPT a la versión más reciente.
2. Haz clic en el nuevo ícono de Skydive, abajo a la izquierda de la app, a la derecha de tu foto de perfil.
3. Las siguientes veces puedes abrir una sesión desde ese ícono, desde el Dock o con un atajo de teclado.
4. Dile qué hacer escribiendo o hablando. Puedes cambiar entre voz y texto en la misma sesión.
5. Mira lo que hace y corrígelo sobre la marcha. Si mueves el mouse, recuperas el control.

## Cómo detenerlo

Usa el botón de detener en pantalla o presiona **Escape dos veces**. Antes de acciones delicadas, como enviar un mensaje o borrar archivos para siempre, Skydive hace una pausa de unos segundos y te pide revisar.

## Cuánto tiempo incluye cada plan

Horas por semana si usas todo tu límite solo en Skydive:

| Plan | Horas por semana |
|---|---|
| Pro 100 | 5 |
| Pro 200 | 10 |
| Pro 500 (velocidad normal) | 25 |
| Pro 500 (velocidad máxima) | 2,7 |
| Business Premium | 5 |

## Privacidad

Según OpenAI, las imágenes de pantalla, el video y el audio del micrófono no se guardan durante el uso. Si los controles de seguridad detectan algo, pueden conservar una transcripción, un resumen en texto de la pantalla y un registro de acciones.

## Qué tan rápido es

OpenAI dice que responde 17 veces más rápido (26 en el nivel más veloz) que el uso de computadora anterior de ChatGPT, y que en la prueba OSWorld 2.1 tuvo una precisión parecida pero terminó las tareas en unos 2 minutos en vez de 11. La velocidad real depende de qué tan rápido respondan tus apps y sitios web.

## Consejos de la redacción

- Empieza con tareas de bajo riesgo, como ordenar archivos o llenar una hoja de cálculo, antes de pedirle algo que envíe mensajes.
- No le pidas que entre a tu banca en línea ni a sistemas de impuestos: si se equivoca, el error es tuyo.
- Las horas semanales se acaban rápido en la velocidad máxima del plan Pro 500: úsala solo cuando el tiempo importe.`,
      en: `On December 14, 2026, OpenAI introduced **Skydive**, a feature of the ChatGPT app for Mac that sees your screen in real time and clicks, types and moves between apps while you watch. You give it instructions by typing or speaking.

## Before you start: can you use it?

- It only works in the **ChatGPT desktop app for macOS**. OpenAI says Windows is coming "soon."
- It is available to all **Pro** users outside the European Economic Area, the UK and Switzerland, and to all **Business Premium** users worldwide. That includes Pro users in the US, Canada, Mexico and the rest of the Americas.

## Step by step

1. Update the ChatGPT desktop app to the latest version.
2. Click the new Skydive icon at the bottom left of the app, to the right of your profile picture.
3. Next time you can start a session from that icon, from the Dock or with a keyboard shortcut.
4. Tell it what to do by typing or speaking. You can switch between voice and text in the same session.
5. Watch what it does and correct it as it goes. Moving the mouse gives you control back.

## How to stop it

Use the on-screen stop button or press **Escape twice**. Before sensitive actions, such as sending a message or permanently deleting files, Skydive pauses for a few seconds and asks you to review.

## How much time each plan includes

Hours per week if you spend your whole allowance on Skydive:

| Plan | Hours per week |
|---|---|
| Pro 100 | 5 |
| Pro 200 | 10 |
| Pro 500 (Default speed) | 25 |
| Pro 500 (Fastest speed) | 2.7 |
| Business Premium | 5 |

## Privacy

According to OpenAI, screen images, video and microphone audio are not saved during use. If safety checks flag a concern, a transcript, a text summary of the screen and an action record may be kept.

## How fast it is

OpenAI says it responds 17 times faster (26 on the fastest tier) than ChatGPT’s previous computer use, and that on the OSWorld 2.1 benchmark it had similar accuracy but finished tasks in about 2 minutes instead of 11. Real speed depends on how fast your apps and websites respond.

## Newsroom tips

- Start with low-risk tasks, such as sorting files or filling in a spreadsheet, before asking it to send messages.
- Do not ask it to log in to online banking or tax systems: if it makes a mistake, the mistake is yours.
- Weekly hours run out fast at the Pro 500 Fastest speed: use it only when time matters.`,
      pt: `Em 14 de dezembro de 2026, a OpenAI apresentou o **Skydive**, um recurso do app do ChatGPT para Mac que vê sua tela em tempo real e clica, digita e navega entre aplicativos enquanto você observa. As instruções são dadas por texto ou voz.

## Antes de começar: você pode usar?

- Funciona apenas no **app de desktop do ChatGPT para macOS**. A OpenAI diz que a versão para Windows chegará "em breve".
- Está disponível para todos os usuários **Pro** fora do Espaço Econômico Europeu, Reino Unido e Suíça, e para todos os usuários **Business Premium** no mundo. Isso inclui usuários Pro no Brasil e no resto das Américas.

## Passo a passo

1. Atualize o app de desktop do ChatGPT para a versão mais recente.
2. Clique no novo ícone do Skydive, no canto inferior esquerdo do app, à direita da sua foto de perfil.
3. Nas próximas vezes, inicie uma sessão por esse ícone, pelo Dock ou por um atalho de teclado.
4. Diga o que fazer por texto ou voz. Dá para alternar entre os dois na mesma sessão.
5. Acompanhe o que ele faz e corrija no caminho. Se você mexer o mouse, retoma o controle.

## Como parar

Use o botão de parar na tela ou aperte **Escape duas vezes**. Antes de ações delicadas, como enviar uma mensagem ou apagar arquivos definitivamente, o Skydive pausa alguns segundos e pede sua revisão.

## Quanto tempo cada plano inclui

Horas por semana se você usar todo o seu limite só no Skydive:

| Plano | Horas por semana |
|---|---|
| Pro 100 | 5 |
| Pro 200 | 10 |
| Pro 500 (velocidade padrão) | 25 |
| Pro 500 (velocidade máxima) | 2,7 |
| Business Premium | 5 |

## Privacidade

Segundo a OpenAI, imagens da tela, vídeo e áudio do microfone não são salvos durante o uso. Se as verificações de segurança detectarem algo, podem ser mantidos uma transcrição, um resumo em texto da tela e um registro das ações.

## Qual a velocidade

A OpenAI diz que ele responde 17 vezes mais rápido (26 no nível mais veloz) que o uso de computador anterior do ChatGPT, e que no teste OSWorld 2.1 teve precisão parecida, mas concluiu as tarefas em cerca de 2 minutos em vez de 11. A velocidade real depende de quão rápido seus apps e sites respondem.

## Dicas da redação

- Comece com tarefas de baixo risco, como organizar arquivos ou preencher uma planilha, antes de pedir que envie mensagens.
- Não peça que ele entre no internet banking nem em sistemas de impostos: se errar, o erro é seu.
- As horas semanais acabam rápido na velocidade máxima do Pro 500: use só quando o tempo importar.`,
    },
    fuentes: [
      { nombre: 'OpenAI: Meet Skydive (14/12/2026)', url: 'https://openai.com/index/meet-skydive/' },
    ],
    relacionados: [],
  },

  {
    id: 'opinion-regular-ia-g20-microsoft',
    seccion: 'opinion',
    tipo: 'OpinionNewsArticle',
    presentacion: 'columna',
    cita: {
      es: 'Si Washington y Pekín acuerdan límites entre ellos, el resto del continente recibirá reglas escritas por otros.',
      en: 'If Washington and Beijing agree limits between themselves, the rest of the hemisphere will receive rules written by others.',
      pt: 'Se Washington e Pequim combinarem limites entre si, o resto do continente receberá regras escritas por outros.',
    },
    fecha: '2026-12-15',
    slug: {
      es: 'regular-la-ia-trump-contra-microsoft-y-america-latina',
      en: 'regulating-ai-trump-versus-microsoft-and-latin-america',
      pt: 'regular-a-ia-trump-contra-microsoft-e-america-latina',
    },
    titulo: {
      es: 'Opinión: Trump dice no a las reglas globales de IA, pero hasta Microsoft pide leyes. América Latina no debe esperar',
      en: 'Opinion: Trump says no to global AI rules, but even Microsoft wants laws. Latin America should not wait',
      pt: 'Opinião: Trump diz não a regras globais de IA, mas até a Microsoft pede leis. A América Latina não deve esperar',
    },
    resumen: {
      es: 'Análisis de la redacción: mientras Trump rechaza en el G20 un régimen global de IA, el presidente de Microsoft, Brad Smith, pide al Congreso de EE. UU. una ley de seguridad de IA en 2027. Qué significa para la región.',
      en: 'Editorial analysis: while Trump rejects a global AI regime at the G20, Microsoft president Brad Smith asks the US Congress for an AI safety law in 2027. What it means for the region.',
      pt: 'Análise da redação: enquanto Trump rejeita no G20 um regime global de IA, o presidente da Microsoft, Brad Smith, pede ao Congresso dos EUA uma lei de segurança de IA em 2027. O que isso significa para a região.',
    },
    cuerpo: {
      es: `*Este texto es una opinión de la redacción de Noticias IA. Los hechos citados están enlazados al final.*

En la misma semana, dos voces muy cercanas al centro de la industria estadounidense de IA dijeron cosas opuestas.

El 15 de diciembre, en la cumbre del G20 en Doral, Florida, Donald Trump dijo que Estados Unidos "rechaza totalmente" cualquier intento de construir un régimen globalista para restringir o regular en exceso la IA, aunque se mostró abierto a pactar algunos límites con China.

Una semana antes, el 8 de diciembre, Brad Smith, presidente de Microsoft, publicó un documento con cinco prioridades: límites a las capacidades más peligrosas de la IA, reglas de seguridad para los modelos de frontera, esfuerzos de la industria contra el mal uso, resiliencia y respuesta a incidentes, y cooperación internacional. Pidió al próximo Congreso una ley amplia y bipartidista en los primeros seis meses de 2027. "No deberíamos esperar", dijo.

## El fondo del asunto

Cuando una de las empresas que más gana con la IA pide reglas, la discusión ya no es si regular, sino quién pone las reglas y con qué alcance. Si Washington y Pekín acuerdan límites entre ellos, como sugirió Trump, el resto del continente recibirá reglas escritas por otros.

En el G20, Claudia Sheinbaum dijo que la IA debe servir a las personas, y Mark Carney advirtió sobre la IA como herramienta de ataques cibernéticos. Son posiciones razonables, pero aún no hay una voz latinoamericana común sobre la IA.

## Nuestra propuesta

1. Que México, Brasil, Canadá y Argentina, los países de América en el G20 además de EE. UU., lleven una postura conjunta mínima a la presidencia británica del G20 en 2027, que pondrá la IA en primer lugar.
2. Que cada país publique qué modelos de IA usa su gobierno y para qué.
3. Que las reglas de seguridad no frenen a las startups locales que, como la brasileña Jumpad, construyen IA que se queda dentro de la empresa y no entrega los datos.

La IA no va a esperar a que la región se ponga de acuerdo. Las reglas tampoco.`,
      en: `*This is an opinion piece by the Noticias IA editorial team. The facts cited are linked at the end.*

In the same week, two voices close to the center of the US AI industry said opposite things.

On December 15, at the G20 summit in Doral, Florida, Donald Trump said the United States "totally rejects" any attempt to build a globalist regime to restrict or over-regulate AI, although he was open to agreeing some limits with China.

A week earlier, on December 8, Microsoft president Brad Smith published a paper with five priorities: limits on the most dangerous AI capabilities, safety rules for frontier models, industry efforts against misuse, resilience and incident response, and international cooperation. He asked the next Congress for a broad bipartisan law within the first six months of 2027. "We should not wait," he said.

## What is really at stake

When one of the companies that earns most from AI asks for rules, the debate is no longer whether to regulate, but who writes the rules and how far they reach. If Washington and Beijing agree limits between themselves, as Trump suggested, the rest of the hemisphere will receive rules written by others.

At the G20, Claudia Sheinbaum said AI should serve people, and Mark Carney warned about AI as a tool for cyberattacks. These are reasonable positions, but there is still no common Latin American voice on AI.

## Our proposal

1. Mexico, Brazil, Canada and Argentina, the G20 members in the Americas besides the US, should bring a minimal joint position to the UK’s 2027 G20 presidency, which will put AI first.
2. Each country should publish which AI models its government uses and for what.
3. Safety rules should not hold back local startups that, like Brazil’s Jumpad, build AI that stays inside the company and does not hand over data.

AI will not wait for the region to agree. Neither will the rules.`,
      pt: `*Este texto é uma opinião da redação do Noticias IA. Os fatos citados estão com links no final.*

Na mesma semana, duas vozes muito próximas do centro da indústria de IA dos EUA disseram coisas opostas.

Em 15 de dezembro, na cúpula do G20 em Doral, na Flórida, Donald Trump disse que os Estados Unidos "rejeitam totalmente" qualquer tentativa de construir um regime globalista para restringir ou regular em excesso a IA, embora tenha se mostrado aberto a combinar alguns limites com a China.

Uma semana antes, em 8 de dezembro, Brad Smith, presidente da Microsoft, publicou um documento com cinco prioridades: limites às capacidades mais perigosas da IA, regras de segurança para modelos de fronteira, esforços da indústria contra o mau uso, resiliência e resposta a incidentes, e cooperação internacional. Ele pediu ao próximo Congresso uma lei ampla e bipartidária nos primeiros seis meses de 2027. "Não deveríamos esperar", disse.

## O que está em jogo

Quando uma das empresas que mais ganham com a IA pede regras, o debate já não é se regular, e sim quem escreve as regras e com que alcance. Se Washington e Pequim combinarem limites entre si, como sugeriu Trump, o resto do continente receberá regras escritas por outros.

No G20, Claudia Sheinbaum disse que a IA deve servir às pessoas, e Mark Carney alertou sobre a IA como ferramenta de ataques cibernéticos. São posições razoáveis, mas ainda não existe uma voz latino-americana comum sobre IA.

## Nossa proposta

1. Que México, Brasil, Canadá e Argentina, os países das Américas no G20 além dos EUA, levem uma posição conjunta mínima à presidência britânica do G20 em 2027, que colocará a IA em primeiro lugar.
2. Que cada país publique quais modelos de IA seu governo usa e para quê.
3. Que as regras de segurança não freiem startups locais que, como a brasileira Jumpad, constroem IA que fica dentro da empresa e não entrega os dados.

A IA não vai esperar a região entrar em acordo. As regras também não.`,
    },
    fuentes: [
      { nombre: 'Nextgov/FCW: Microsoft president calls for AI regulation: ‘We should not wait’ (08/12/2026)', url: 'https://www.nextgov.com/artificial-intelligence/2026/12/microsoft-president-calls-ai-regulation-we-should-not-wait/417634/' },
      { nombre: 'Associated Press vía BNN Bloomberg: Trump says he’s open to AI guardrail talks but rejects establishing broad global regulation (15/12/2026)', url: 'https://www.bnnbloomberg.ca/business/artificial-intelligence/2026/12/15/trump-says-hes-open-to-ai-guardrail-talks-but-rejects-establishing-broad-global-regulation/' },
      { nombre: 'BNN Bloomberg: Carney meets Lula and Sheinbaum on sidelines of Trump-led leaders’ summit (15/12/2026)', url: 'https://www.bnnbloomberg.ca/tariffs/2026/12/15/carney-to-meet-with-lula-and-sheinbaum-trump-says-he-doesnt-respect-some-leaders-live-g20-updates/' },
    ],
    relacionados: [{ pais: 'us' }, { mx: true }, { pais: 'br' }, { pais: 'ca' }, { pais: 'ar' }],
  },

  {
    id: 'gitex-ai-latam-2027',
    seccion: 'eventos',
    tipo: 'NewsArticle',
    presentacion: 'evento',
    evento: { inicio: '2027-03-16T09:00-03:00', fin: '2027-03-17T19:00-03:00', lugar: 'Anhembi Convention Center', ciudad: 'São Paulo', pais: 'BR', web: 'https://www.gitexlatam.com/' },
    ficha: {
      titulo: { es: 'El evento en breve', en: 'Event at a glance', pt: 'O evento em resumo' },
      filas: {
        es: [['Qué', 'GITEX AI LATAM 2027'], ['Cuándo', '16 y 17 de marzo de 2027, 9:00 a 19:00'], ['Dónde', 'Anhembi Convention Center, São Paulo, Brasil'], ['Organiza', 'KAOUN International (inD, DWTC e Informa); anfitrión: Ayuntamiento de São Paulo'], ['Temas de IA', 'Agentic AI & Enterprise Frontier; Sovereign AI & National Capability'], ['Startups', 'STARTUPS NORTH STAR LATAM: LATAM 100, AI 100, Supernova'], ['Acceso', 'Solo profesionales, mayores de 18; preregistro en gitexlatam.com']],
        en: [['What', 'GITEX AI LATAM 2027'], ['When', 'March 16–17, 2027, 9 AM to 7 PM'], ['Where', 'Anhembi Convention Center, São Paulo, Brazil'], ['Organizer', 'KAOUN International (inD, DWTC and Informa); host: São Paulo City Hall'], ['AI themes', 'Agentic AI & Enterprise Frontier; Sovereign AI & National Capability'], ['Startups', 'STARTUPS NORTH STAR LATAM: LATAM 100, AI 100, Supernova'], ['Admission', 'Professionals only, 18+; pre-register at gitexlatam.com']],
        pt: [['O quê', 'GITEX AI LATAM 2027'], ['Quando', '16 e 17 de março de 2027, das 9h às 19h'], ['Onde', 'Anhembi Convention Center, São Paulo, Brasil'], ['Organização', 'KAOUN International (inD, DWTC e Informa); anfitriã: Prefeitura de São Paulo'], ['Temas de IA', 'Agentic AI & Enterprise Frontier; Sovereign AI & National Capability'], ['Startups', 'STARTUPS NORTH STAR LATAM: LATAM 100, AI 100, Supernova'], ['Acesso', 'Só profissionais, maiores de 18; pré-cadastro em gitexlatam.com']],
      },
    },
    fecha: '2026-12-15',
    slug: {
      es: 'gitex-ai-latam-2027-sao-paulo',
      en: 'gitex-ai-latam-2027-sao-paulo',
      pt: 'gitex-ai-latam-2027-sao-paulo',
    },
    titulo: {
      es: 'GITEX AI LATAM 2027: la feria de IA será el 16 y 17 de marzo en São Paulo',
      en: 'GITEX AI LATAM 2027: the AI fair will be held March 16–17 in São Paulo',
      pt: 'GITEX AI LATAM 2027: a feira de IA será em 16 e 17 de março em São Paulo',
    },
    resumen: {
      es: 'La edición latinoamericana de GITEX, con la IA como tema central, se celebrará en el Anhembi Convention Center de São Paulo, Brasil, con concursos de startups como AI 100 y LATAM 100.',
      en: 'The Latin American edition of GITEX, with AI as its central theme, will take place at the Anhembi Convention Center in São Paulo, Brazil, with startup competitions such as AI 100 and LATAM 100.',
      pt: 'A edição latino-americana do GITEX, com IA como tema central, acontecerá no Anhembi Convention Center, em São Paulo, com competições de startups como AI 100 e LATAM 100.',
    },
    cuerpo: {
      es: `**GITEX AI LATAM** (también llamada GITEX LATAM) tendrá su edición 2027 el **16 y 17 de marzo de 2027**, de 9:00 a 19:00, en el **Anhembi Convention Center** (Distrito Anhembi) de **São Paulo, Brasil**, según el sitio oficial del evento.

## Qué no sabemos todavía

El sitio oficial aún no publica cifras de asistentes, expositores ni precios de entradas. Las agregaremos cuando estén disponibles.

## Para quién es

Para startups, inversionistas y equipos de tecnología de empresas de la región. Es una de las ferias de tecnología más grandes del mundo con edición propia en América Latina, y pone la IA en el centro justo cuando los fondos de la región, como Kaszek, apuestan por startups de IA con Brasil y México como mercados principales.`,
      en: `**GITEX AI LATAM** (also called GITEX LATAM) will hold its 2027 edition on **March 16–17, 2027**, from 9 AM to 7 PM, at the **Anhembi Convention Center** (Distrito Anhembi) in **São Paulo, Brazil**, according to the event’s official website.

## What we don’t know yet

The official site does not yet publish attendance, exhibitor numbers or ticket prices. We will add them when available.

## Who it is for

Startups, investors and corporate tech teams in the region. It is one of the world’s largest tech fairs with its own Latin American edition, and it puts AI at the center just as regional funds such as Kaszek bet on AI startups with Brazil and Mexico as their main markets.`,
      pt: `O **GITEX AI LATAM** (também chamado GITEX LATAM) terá sua edição 2027 em **16 e 17 de março de 2027**, das 9h às 19h, no **Anhembi Convention Center** (Distrito Anhembi), em **São Paulo**, segundo o site oficial do evento.

## O que ainda não sabemos

O site oficial ainda não publica números de público, expositores nem preços de ingressos. Vamos incluí-los quando estiverem disponíveis.

## Para quem é

Startups, investidores e equipes de tecnologia de empresas da região. É uma das maiores feiras de tecnologia do mundo com edição própria na América Latina, e coloca a IA no centro justamente quando fundos da região, como a Kaszek, apostam em startups de IA com Brasil e México como principais mercados.`,
    },
    fuentes: [
      { nombre: 'GITEX LATAM (sitio oficial)', url: 'https://www.gitexlatam.com/' },
      { nombre: 'Wikipedia: GITEX AI LATAM', url: 'https://en.wikipedia.org/wiki/GITEX_AI_LATAM' },
      { nombre: 'Bloomberg Línea: Kaszek recauda US$650 millones para invertir en startups de IA en América Latina (24/11/2026)', url: 'https://www.bloomberglinea.com/latinoamerica/kaszek-recauda-us650-millones-para-invertir-en-startups-de-ia-en-america-latina/' },
    ],
    relacionados: [{ pais: 'br', region: 'sao-paulo' }, { pais: 'br' }],
  },

  {
    id: 'mitic-paraguay-cursos-ia-gratis',
    seccion: 'empleos',
    tipo: 'NewsArticle',
    presentacion: 'catalogo',
    cursos: [
      { nombre: 'IA Práctica para Principiantes: productividad, calidad y seguridad', horas: 20, area: 'IA' },
      { nombre: 'IA para Equipos: documentación, procesos y automatización inicial', horas: 20, area: 'IA' },
      { nombre: 'IA para Productos y Servicios: diseño, seguridad y gobernanza', horas: 20, area: 'IA' },
      { nombre: 'Ciberseguridad en Aplicaciones Web – OWASP Top 10 (Web)', horas: 30, area: 'Ciberseguridad' },
      { nombre: 'Ciberseguridad en Aplicaciones Web – OWASP Top 10 (API)', horas: 30, area: 'Ciberseguridad' },
      { nombre: 'Análisis de Datos con Python II: Marketing Digital para Emprendedores', horas: 20, area: 'Python' },
    ],
    fecha: '2026-12-15',
    slug: {
      es: 'paraguay-mitic-cursos-gratis-ia-python-ciberseguridad',
      en: 'paraguay-mitic-free-courses-ai-python-cybersecurity',
      pt: 'paraguai-mitic-cursos-gratis-ia-python-ciberseguranca',
    },
    titulo: {
      es: 'Paraguay abre siete cursos virtuales gratis de IA, ciberseguridad y Python',
      en: 'Paraguay opens seven free online courses in AI, cybersecurity and Python',
      pt: 'Paraguai abre sete cursos on-line gratuitos de IA, cibersegurança e Python',
    },
    resumen: {
      es: 'El Ministerio de Tecnologías de la Información y Comunicación (MITIC) de Paraguay ofrece tres cursos de IA de 20 horas, dos de ciberseguridad y dos de análisis de datos con Python, gratis y a tu ritmo en cursos.gov.py.',
      en: 'Paraguay’s Ministry of Information and Communication Technologies (MITIC) offers three 20-hour AI courses, two in cybersecurity and two in data analysis with Python, free and self-paced at cursos.gov.py.',
      pt: 'O Ministério de Tecnologias da Informação e Comunicação (MITIC) do Paraguai oferece três cursos de IA de 20 horas, dois de cibersegurança e dois de análise de dados com Python, grátis e no seu ritmo em cursos.gov.py.',
    },
    cuerpo: {
      es: `El **Ministerio de Tecnologías de la Información y Comunicación (MITIC)** de Paraguay anunció siete nuevos cursos virtuales y gratuitos, según publicó el diario La Nación de Paraguay el 10 de diciembre de 2026.

## Los cursos

**Inteligencia artificial (20 horas cada uno):**

- IA Práctica para Principiantes: productividad, calidad y seguridad (para personas sin formación técnica).
- IA para Equipos: documentación, procesos y automatización inicial.
- IA para Productos y Servicios: diseño, seguridad y gobernanza.

**Ciberseguridad (30 horas cada uno, sobre todo para profesionales de tecnología):**

- Ciberseguridad en Aplicaciones Web: OWASP Top 10 (Web).
- Ciberseguridad en Aplicaciones Web: OWASP Top 10 (API).

**Análisis de datos con Python (20 horas cada uno):**

- Un curso inicial sobre manejo de archivos Excel y CSV, organización de datos, indicadores y visualizaciones.
- Análisis de Datos con Python II: Marketing Digital para Emprendedores.

## Cómo inscribirse

1. Entra a cursos.gov.py y regístrate gratis.
2. Con tu usuario accedes al Campus Virtual del MITIC, donde está el catálogo completo.
3. Los cursos son virtuales y autogestionados: avanzas a tu ritmo.

## Por dónde empezar, según tu perfil

- **Si nunca has usado IA en el trabajo:** IA Práctica para Principiantes.
- **Si coordinas un equipo o un área:** IA para Equipos, que cubre documentación y automatización.
- **Si diseñas productos o servicios digitales:** IA para Productos y Servicios, por su parte de gobernanza.
- **Si programas:** los dos de OWASP Top 10; la seguridad de aplicaciones web y API es una habilidad que las empresas piden cada vez más al integrar IA.

## Lo que no está confirmado

La nota de La Nación no indica fechas de cierre de inscripción, si se entrega certificado, ni si pueden inscribirse personas fuera de Paraguay. Conviene revisarlo en el propio sitio antes de registrarse.`,
      en: `Paraguay’s **Ministry of Information and Communication Technologies (MITIC)** announced seven new free online courses, the Paraguayan newspaper La Nación reported on December 10, 2026. Courses are taught in Spanish.

## The courses

**Artificial intelligence (20 hours each):**

- Practical AI for Beginners: productivity, quality and safety (for people with no technical background).
- AI for Teams: documentation, processes and introductory automation.
- AI for Products and Services: design, safety and governance.

**Cybersecurity (30 hours each, mainly for tech professionals):**

- Web Application Cybersecurity: OWASP Top 10 (Web).
- Web Application Cybersecurity: OWASP Top 10 (API).

**Data analysis with Python (20 hours each):**

- An introductory course on working with Excel and CSV files, organizing data, indicators and visualizations.
- Data Analysis with Python II: Digital Marketing for Entrepreneurs.

## How to sign up

1. Go to cursos.gov.py and register for free.
2. Your account gives you access to MITIC’s Virtual Campus, where the full catalog is listed.
3. Courses are online and self-paced.

## Where to start, by profile

- **If you have never used AI at work:** Practical AI for Beginners.
- **If you lead a team or department:** AI for Teams, which covers documentation and automation.
- **If you design digital products or services:** AI for Products and Services, for its governance part.
- **If you code:** both OWASP Top 10 courses; web and API security is a skill companies increasingly ask for when integrating AI.

## Not confirmed

La Nación’s report does not state enrollment deadlines, whether a certificate is issued, or whether people outside Paraguay can enroll. Check the site itself before registering.`,
      pt: `O **Ministério de Tecnologias da Informação e Comunicação (MITIC)** do Paraguai anunciou sete novos cursos on-line e gratuitos, segundo o jornal paraguaio La Nación em 10 de dezembro de 2026. Os cursos são em espanhol.

## Os cursos

**Inteligência artificial (20 horas cada):**

- IA Prática para Iniciantes: produtividade, qualidade e segurança (para quem não tem formação técnica).
- IA para Equipes: documentação, processos e automação inicial.
- IA para Produtos e Serviços: design, segurança e governança.

**Cibersegurança (30 horas cada, principalmente para profissionais de tecnologia):**

- Cibersegurança em Aplicações Web: OWASP Top 10 (Web).
- Cibersegurança em Aplicações Web: OWASP Top 10 (API).

**Análise de dados com Python (20 horas cada):**

- Um curso inicial sobre arquivos Excel e CSV, organização de dados, indicadores e visualizações.
- Análise de Dados com Python II: Marketing Digital para Empreendedores.

## Como se inscrever

1. Acesse cursos.gov.py e cadastre-se gratuitamente.
2. Com seu usuário você entra no Campus Virtual do MITIC, onde está o catálogo completo.
3. Os cursos são on-line e autogeridos: você avança no seu ritmo.

## Por onde começar, conforme seu perfil

- **Se você nunca usou IA no trabalho:** IA Prática para Iniciantes.
- **Se coordena uma equipe ou área:** IA para Equipes, que cobre documentação e automação.
- **Se projeta produtos ou serviços digitais:** IA para Produtos e Serviços, pela parte de governança.
- **Se programa:** os dois de OWASP Top 10; segurança de aplicações web e APIs é uma habilidade cada vez mais pedida pelas empresas ao integrar IA.

## O que não está confirmado

A matéria do La Nación não informa prazos de inscrição, se há certificado, nem se pessoas fora do Paraguai podem se inscrever. Vale conferir no próprio site antes de se cadastrar.`,
    },
    fuentes: [
      { nombre: 'La Nación (Paraguay): Anuncian siete nuevos cursos gratuitos virtuales con foco en inteligencia artificial (10/12/2026)', url: 'https://www.lanacion.com.py/negocios/2026/12/10/anuncian-siete-nuevos-cursos-gratuitos-virtuales-con-foco-en-inteligencia-artificial/' },
    ],
    relacionados: [{ pais: 'py' }, { pais: 'py', region: 'asuncion' }],
  },

  {
    id: 'blog-cloudflare-8600-millones-ia',
    seccion: 'blog',
    tipo: 'BlogPosting',
    presentacion: 'bitacora',
    fecha: '2026-12-15',
    slug: {
      es: 'cloudflare-contrato-8600-millones-empresa-ia',
      en: 'cloudflare-8-6-billion-ai-company-contract',
      pt: 'cloudflare-contrato-8-6-bilhoes-empresa-ia',
    },
    titulo: {
      es: 'Cloudflare firma un contrato de US$8.600 millones con una empresa de IA: por qué los agentes necesitan CPU',
      en: 'Cloudflare signs an US$8.6 billion contract with an AI company: why agents need CPUs',
      pt: 'Cloudflare fecha contrato de US$ 8,6 bilhões com uma empresa de IA: por que os agentes precisam de CPU',
    },
    resumen: {
      es: 'Cloudflare informó a la SEC un acuerdo de siete años por más de US$8.600 millones con una empresa estadounidense de IA que no nombró, para dar cómputo de CPU a flujos de trabajo de agentes de IA.',
      en: 'Cloudflare told the SEC about a seven-year deal worth more than US$8.6 billion with an unnamed US AI company, to provide CPU compute for AI agent workflows.',
      pt: 'A Cloudflare informou à SEC um acordo de sete anos de mais de US$ 8,6 bilhões com uma empresa de IA dos EUA não identificada, para fornecer computação em CPU para fluxos de agentes de IA.',
    },
    cuerpo: {
      es: `Cuando se habla de infraestructura de IA casi siempre se piensa en GPU. Por eso llama la atención el anuncio que Cloudflare presentó a la SEC el 14 de diciembre de 2026: un contrato de **más de US$8.600 millones a siete años** con una "empresa líder de IA con sede en EE. UU.", cuyo nombre no reveló, para dar **cómputo de CPU** a flujos de trabajo de agentes de IA.

## Los números

- US$7.900 millones por infraestructura de cómputo de CPU.
- Más de US$750 millones adicionales en servicios en la nube.
- Valor anual promedio: más de US$1.200 millones.
- Cloudflare espera entregar cerca del 45% de la capacidad al cierre del segundo trimestre fiscal de 2027 y el total a fines de 2027.
- Inversión extra estimada: unos US$2.300 millones, que la empresa dice poder pagar con los US$5.100 millones en efectivo y valores que tenía al cierre del tercer trimestre de 2026.

Matthew Prince, director general de Cloudflare, dijo que su plataforma Workers es "perfecta para entregar también parte del cómputo más denso y de mayor rendimiento del mundo".

## Por qué CPU y no solo GPU

Las GPU entrenan y ejecutan los modelos. Pero un agente de IA hace mucho más que generar texto: abre páginas, llama a herramientas, ejecuta código y espera respuestas. Ese trabajo alrededor del modelo corre en CPU. Lo vimos esta misma semana: Google dice que su nuevo agente de Gemini ejecuta las tareas web en máquinas virtuales aisladas en su nube. Mientras más agentes haya, más CPU se necesita.

## Nota de transparencia (aparte)

Noticias IA está alojado en Cloudflare Pages, en el plan gratuito. No tenemos relación comercial con Cloudflare más allá de eso.`,
      en: `When people talk about AI infrastructure they almost always mean GPUs. That is why Cloudflare’s filing with the SEC on December 14, 2026 stands out: a contract worth **more than US$8.6 billion over seven years** with a "leading U.S.-based AI company," which it did not name, to provide **CPU compute** for AI agent workflows.

## The numbers

- US$7.9 billion for CPU compute infrastructure.
- More than US$750 million more in cloud services.
- Average annual value: more than US$1.2 billion.
- Cloudflare expects to deliver about 45% of the capacity by the end of fiscal Q2 2027 and all of it by the end of 2027.
- Estimated extra capital spending: about US$2.3 billion, which the company says it can fund from the US$5.1 billion in cash and securities it held at the end of Q3 2026.

Cloudflare CEO Matthew Prince said its Workers platform is "perfect to also deliver some of the densest, high performance compute in the world."

## Why CPUs and not just GPUs

GPUs train and run the models. But an AI agent does much more than generate text: it opens pages, calls tools, runs code and waits for responses. That work around the model runs on CPUs. We saw it this very week: Google says its new Gemini agent runs web tasks in isolated virtual machines in its cloud. The more agents there are, the more CPU is needed.

## Disclosure

Noticias IA is hosted on Cloudflare Pages, on the free plan. We have no other business relationship with Cloudflare.`,
      pt: `Quando se fala de infraestrutura de IA, quase sempre se pensa em GPU. Por isso chama a atenção o comunicado que a Cloudflare apresentou à SEC em 14 de dezembro de 2026: um contrato de **mais de US$ 8,6 bilhões em sete anos** com uma "empresa líder de IA com sede nos EUA", cujo nome não revelou, para fornecer **computação em CPU** a fluxos de trabalho de agentes de IA.

## Os números

- US$ 7,9 bilhões em infraestrutura de computação em CPU.
- Mais de US$ 750 milhões adicionais em serviços de nuvem.
- Valor anual médio: mais de US$ 1,2 bilhão.
- A Cloudflare espera entregar cerca de 45% da capacidade até o fim do segundo trimestre fiscal de 2027 e o total até o fim de 2027.
- Investimento extra estimado: cerca de US$ 2,3 bilhões, que a empresa diz poder pagar com os US$ 5,1 bilhões em caixa e títulos que tinha no fim do terceiro trimestre de 2026.

Matthew Prince, CEO da Cloudflare, disse que a plataforma Workers é "perfeita para entregar também parte da computação mais densa e de maior desempenho do mundo".

## Por que CPU e não só GPU

As GPUs treinam e executam os modelos. Mas um agente de IA faz muito mais do que gerar texto: abre páginas, chama ferramentas, executa código e espera respostas. Esse trabalho em volta do modelo roda em CPU. Vimos isso nesta mesma semana: o Google diz que seu novo agente do Gemini executa tarefas na web em máquinas virtuais isoladas na nuvem. Quanto mais agentes, mais CPU é necessária.

## Nota de transparência

O Noticias IA está hospedado no Cloudflare Pages, no plano gratuito. Não temos outra relação comercial com a Cloudflare.`,
    },
    fuentes: [
      { nombre: 'Cloudflare, Inc. Formulario 8-K, anexo 99.1 ante la SEC (14/12/2026)', url: 'https://www.sec.gov/Archives/edgar/data/0001477333/000147733326000063/net8k12142026exhibit991.htm' },
      { nombre: 'Google (blog oficial): New Gemini agent (14/12/2026)', url: 'https://blog.google/innovation-and-ai/products/gemini-app/new-gemini-agent/' },
    ],
    relacionados: [{ pais: 'us' }],
  },
];
