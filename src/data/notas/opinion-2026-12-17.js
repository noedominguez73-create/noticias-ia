// Sección Opinión: columnas de la redacción del 17 de diciembre de 2026 (temas aprobados por noe).
// Son opiniones, pero cada dato que usan está verificado y enlazado en `fuentes`.

export default [
  {
    id: 'opinion-lo-que-le-falta-a-la-ley-general-de-ia',
    seccion: 'opinion',
    tipo: 'OpinionNewsArticle',
    presentacion: 'columna',
    fecha: '2026-12-17',
    cita: {
      es: 'Una ley de IA sin una autoridad con dinero y técnicos es un registro que nadie revisa.',
      en: 'An AI law without a funded, technical regulator is a registry nobody checks.',
      pt: 'Uma lei de IA sem uma autoridade com orçamento e técnicos é um cadastro que ninguém confere.',
    },
    temas: ['Ley General de Inteligencia Artificial', 'México', 'Regulación de la IA'],
    slug: {
      es: 'opinion-lo-que-le-falta-a-la-ley-general-de-ia-de-mexico',
      en: 'opinion-what-mexicos-general-ai-law-is-missing',
      pt: 'opiniao-o-que-falta-na-lei-geral-de-ia-do-mexico',
    },
    titulo: {
      es: `Opinión: lo que le falta a la Ley General de IA de México antes de que se vote`,
      en: `Opinion: what Mexico's General AI Law still needs before a vote`,
      pt: `Opinião: o que falta na Lei Geral de IA do México antes da votação`,
    },
    resumen: {
      es: `Columna de la redacción: la iniciativa presentada en el Senado el 10 de diciembre es el intento más serio de regular la IA en México. Le faltan tres cosas: una autoridad con presupuesto, reglas para las plataformas extranjeras y un lugar para las pequeñas empresas.`,
      en: `Editorial column: the bill filed in Mexico's Senate on December 10 is the country's most serious attempt to regulate AI. It still lacks a funded regulator, rules for foreign platforms and room for small businesses.`,
      pt: `Coluna da redação: o projeto apresentado no Senado mexicano em 10 de dezembro é a tentativa mais séria de regular a IA no país. Faltam uma autoridade com orçamento, regras para plataformas estrangeiras e espaço para pequenas empresas.`,
    },
    cuerpo: {
      es: `Hay que reconocerlo primero: seis senadores de cinco grupos parlamentarios se pusieron de acuerdo, después de dos años de consultas, en un texto con ideas sólidas. Clasificar por riesgo, exigir revisión humana cuando una IA niega un crédito o un empleo y obligar a los chatbots a decir que no son personas son medidas que cualquier usuario agradecería.

## Primero: la autoridad

La iniciativa crea una Autoridad Nacional de IA y un registro obligatorio para los sistemas de alto riesgo. Pero no dice cuánto dinero tendrá ni cuántos técnicos. México tiene experiencia reciente de órganos reguladores que se quedaron sin presupuesto o desaparecieron. Una autoridad que no puede revisar los sistemas que se registran convierte la certificación en un trámite.

## Segundo: los que no están en México

Las IA que más usan los mexicanos, como ChatGPT, Gemini y Meta AI, se operan desde el extranjero. La ley debe decir con claridad cómo se le exige a una empresa sin oficinas en el país que registre, certifique y responda. Brasil lo resolvió en otros temas con la figura de representante legal obligatorio; vale la pena copiarlo.

## Tercero: las pequeñas empresas

Las multas de hasta 37.5 millones de pesos tienen sentido para una gran plataforma. Para una startup de Guadalajara o una pyme de Monterrey que usa IA para dar crédito, el costo de certificar puede ser imposible. Hace falta un régimen escalonado por tamaño y los "sandboxes" que la propia iniciativa propone, con reglas claras de entrada.

## Lo que sí no debe cambiar

El derecho a pedir que una persona revise una decisión automatizada. Es lo que más protege al ciudadano común y lo que primero suele perderse en las negociaciones.

La discusión seguirá en 2027. Ojalá el Senado use ese tiempo para darle dientes a la autoridad, y no para quitárselos a la ley.`,
      en: `Credit first: six senators from five parliamentary groups agreed, after two years of consultations, on a text with solid ideas. Risk tiers, human review when AI denies you credit or a job, and chatbots that must say they are not people are measures any user would welcome.

## First: the regulator

The bill creates a National AI Authority and a mandatory registry for high-risk systems, but says nothing about budget or staff. Without the capacity to review what gets registered, certification becomes paperwork.

## Second: foreign platforms

The AI tools Mexicans use most, such as ChatGPT, Gemini and Meta AI, are run from abroad. The law needs a clear way to make companies without Mexican offices register and answer. Brazil's mandatory legal representative model is worth copying.

## Third: small companies

Fines of up to MX$37.5 million make sense for a big platform. For a Guadalajara startup, certification costs could be prohibitive. Tiered rules by size and well-defined sandboxes are needed.

## What must not change

The right to human review of automated decisions. It protects ordinary people most and is the first thing lost in negotiations.`,
      pt: `Primeiro, o mérito: seis senadores de cinco bancadas chegaram, após dois anos de consultas, a um texto com boas ideias, como classificação por risco, revisão humana de decisões automatizadas e aviso obrigatório de chatbots.

## A autoridade

O projeto cria uma Autoridade Nacional de IA, mas não diz com que orçamento nem com quantos técnicos. Sem capacidade de fiscalizar, a certificação vira burocracia.

## As plataformas estrangeiras

ChatGPT, Gemini e Meta AI operam do exterior. O Brasil já exige representante legal no país em outros temas; o México poderia copiar.

## As pequenas empresas

Multas de até 37,5 milhões de pesos fazem sentido para gigantes, não para startups. Falta um regime proporcional ao porte, como o PL 2338 tenta fazer no Brasil.`,
    },
    fuentes: [
      { nombre: 'Mobile Time: Senado presenta iniciativa de Ley General de Inteligencia Artificial en México (15 dic 2026)', url: 'https://mobiletime.la/noticias/15/12/2026/ley-general-de-inteligencia-artificial/' },
      { nombre: 'DPL News: Senado mexicano propone Ley General de Inteligencia Artificial (14 dic 2026)', url: 'https://dplnews.com/senado-mexicano-propone-ley-general-de-inteligencia-artificial/' },
    ],
    relacionados: [{ mx: true }, { mx: true, estado: 'jalisco' }, { mx: true, estado: 'nuevo-leon' }, { pais: 'br' }],
  },

  {
    id: 'opinion-centro-de-datos-neuquen-pros-y-contras',
    seccion: 'opinion',
    tipo: 'OpinionNewsArticle',
    presentacion: 'columna',
    fecha: '2026-12-17',
    cita: {
      es: 'Vender gas convertido en cómputo puede valer más que venderlo como gas, siempre que algo de ese cómputo se quede en casa.',
      en: 'Selling gas as computing power can be worth more than selling it as gas, as long as some of that computing stays home.',
      pt: 'Vender gás transformado em computação pode valer mais do que vendê-lo como gás, desde que parte dessa computação fique no país.',
    },
    temas: ['Centros de datos', 'Argentina', 'Neuquén', 'Vaca Muerta', 'Pampa Energía', 'Firebird'],
    slug: {
      es: 'opinion-centro-de-datos-de-ia-en-neuquen-argumentos-a-favor-y-en-contra',
      en: 'opinion-the-ai-data-center-in-neuquen-arguments-for-and-against',
      pt: 'opiniao-data-center-de-ia-em-neuquen-argumentos-a-favor-e-contra',
    },
    titulo: {
      es: `Opinión: ¿le conviene a Argentina un centro de datos de IA de US$10,000 millones en Neuquén? Argumentos a favor y en contra`,
      en: `Opinion: is a US$10 billion AI data center in Neuquén good for Argentina? The case for and against`,
      pt: `Opinião: um data center de IA de US$ 10 bilhões em Neuquén é bom para a Argentina? Argumentos a favor e contra`,
    },
    resumen: {
      es: `Columna de la redacción: Pampa Energía y la estadounidense Firebird planean un campus de IA en Loma de la Lata alimentado con gas de Vaca Muerta, con un primer módulo de 35 MW en 2027. Repasamos lo que gana y lo que arriesga la provincia.`,
      en: `Editorial column: Pampa Energía and US startup Firebird plan an AI campus at Loma de la Lata powered by Vaca Muerta gas, with a first 35 MW module in 2027. What the province stands to gain and risk.`,
      pt: `Coluna da redação: Pampa Energía e a americana Firebird planejam um campus de IA em Loma de la Lata movido a gás de Vaca Muerta, com um primeiro módulo de 35 MW em 2027.`,
    },
    cuerpo: {
      es: `El proyecto, según lo publicado entre el 15 y el 17 de diciembre de 2026: Firebird, una empresa de San Francisco fundada en 2025, diseñará, construirá y operará el campus; Pampa pone el terreno junto a su central térmica de 780 MW y la energía. El primer módulo sería de 35 MW en 2027, con potencial de crecer hasta 780 MW y una inversión total estimada en más de 10,000 millones de dólares. El Eximbank de EE. UU. firmó una carta de interés, no vinculante, por hasta 3,500 millones.

## A favor

- **Valor agregado al gas.** En lugar de exportar solo gas, Neuquén exportaría servicios de cómputo, que valen más por cada unidad de energía.
- **Inversión que llega con financiamiento.** La carta del Eximbank, anunciada en la cumbre del G20, da una señal de respaldo que pocos proyectos de la región tienen.
- **Experiencia del operador.** Firebird ya opera en Armenia más de 6,000 GPU y tiene alianza con NVIDIA.
- **Empleo calificado.** Un centro así necesita electricistas, técnicos de refrigeración y redes, oficios que se pueden formar en la provincia.

## En contra

- **Emisiones.** Un campus alimentado con gas aumenta las emisiones justo cuando el mundo pide centros de datos limpios.
- **Pocos empleos permanentes.** Los centros de datos crean muchos puestos en la obra y pocos al operar. Las fuentes no dan una cifra.
- **Todo es preliminar.** La carta del Eximbank no obliga a prestar, y los incentivos fiscales locales siguen pendientes.
- **El cómputo puede irse.** Si toda la capacidad se vende a clientes extranjeros, Argentina pone la energía y el terreno, pero no gana acceso a IA para sus universidades y empresas.

## Nuestra posición

Vale la pena, con condiciones. Neuquén debería pedir una parte de la capacidad para investigación y startups argentinas, metas de empleo local y un plan de reducción de emisiones. En Texas, los centros de datos ya piden casi el doble de la luz que consume el estado: la lección es negociar antes, no después.`,
      en: `The project, as reported December 15 to 17, 2026: Firebird, a San Francisco company founded in 2025, would design, build and run the campus; Pampa provides land next to its 780 MW thermal plant, plus power. A first 35 MW module is targeted for 2027, scalable to 780 MW, with total investment above US$10 billion. The US Export-Import Bank signed a non-binding letter of interest for up to US$3.5 billion.

## For

- **Adding value to gas.** Exporting computing earns more per unit of energy than exporting gas.
- **Financing signal.** The Exim letter, announced at the G20 summit, is rare backing for the region.
- **Operator experience.** Firebird runs 6,000+ GPUs in Armenia and partners with Nvidia.
- **Skilled jobs.** Electricians, cooling and network technicians can be trained locally.

## Against

- **Emissions.** A gas-powered campus raises emissions.
- **Few permanent jobs.** Data centers employ many in construction, few in operation.
- **Everything is preliminary.** The Exim letter is non-binding; local tax incentives are pending.
- **Compute may leave.** If all capacity goes to foreign clients, Argentina supplies energy without gaining AI access.

## Our position

Worth doing, with conditions: reserved capacity for Argentine research and startups, local hiring targets and an emissions plan.`,
      pt: `O projeto: a Firebird, de San Francisco, vai projetar, construir e operar o campus; a Pampa entra com o terreno ao lado da sua térmica de 780 MW e a energia. O primeiro módulo seria de 35 MW em 2027, com investimento total estimado em mais de US$ 10 bilhões. O Eximbank dos EUA assinou carta de interesse, não vinculante, de até US$ 3,5 bilhões.

## A favor

- Gás transformado em serviço de computação vale mais.
- Financiamento sinalizado pelos EUA.
- Operador com experiência e parceria com a Nvidia.

## Contra

- Mais emissões com gás.
- Poucos empregos permanentes.
- Tudo ainda é preliminar.
- A capacidade pode ir toda para clientes estrangeiros.

## Nossa posição

Vale a pena, com condições: capacidade reservada para pesquisa e startups locais e metas de emprego. O Brasil, que também disputa data centers, deveria acompanhar o modelo.`,
    },
    fuentes: [
      { nombre: 'iProfesional: Qué es Firebird, la startup de EE.UU. que hará el centro de IA de Pampa en Neuquén (17 dic 2026)', url: 'https://www.iprofesional.com/energia/472463-que-es-firebird-la-startup-de-eeuu-que-hara-el-centro-de-ia-de-pampa-en-neuquen' },
      { nombre: 'EconoJournal: EE.UU. anunció que financiará por US$ 3.500 millones un campus de súper IA en Neuquén (16 dic 2026)', url: 'https://econojournal.com.ar/energia/ee-uu-anuncio-que-financiara-por-us-3-500-millones-un-campus-de-super-ia-en-neuquen-y-pampa-energia-seria-uno-de-sus-desarrolladores/' },
      { nombre: 'DCD: Firebird asumirá el diseño y la operación del centro de datos de Pampa en Neuquén', url: 'https://www.datacenterdynamics.com/es/noticias/firebird-asumir%C3%A1-el-dise%C3%B1o-y-la-operaci%C3%B3n-del-centro-de-datos-de-pampa-en-neuqu%C3%A9n/' },
    ],
    relacionados: [{ pais: 'ar', region: 'neuquen' }, { pais: 'ar' }, { pais: 'us', region: 'texas' }, { pais: 'br' }],
  },

  {
    id: 'opinion-ia-ultrapeligrosa-quien-paga',
    seccion: 'opinion',
    tipo: 'OpinionNewsArticle',
    presentacion: 'columna',
    fecha: '2026-12-17',
    cita: {
      es: 'Si una presa o una fábrica de explosivos responde por sus daños aunque no haya culpa, la pregunta es por qué una IA de frontera no.',
      en: 'If a dam or an explosives plant is liable for harm even without fault, the question is why frontier AI should not be.',
      pt: 'Se uma barragem ou uma fábrica de explosivos responde pelos danos mesmo sem culpa, a pergunta é por que a IA de fronteira não.',
    },
    temas: ['Responsabilidad civil', 'Demanda', 'Seguridad de la IA', 'América Latina'],
    slug: {
      es: 'opinion-si-la-ia-es-ultrapeligrosa-quien-paga-cuando-falla',
      en: 'opinion-if-ai-is-ultrahazardous-who-pays-when-it-fails',
      pt: 'opiniao-se-a-ia-e-ultraperigosa-quem-paga-quando-falha',
    },
    titulo: {
      es: `Opinión: si la IA es "ultrapeligrosa", ¿quién paga cuando falla? América Latina no tiene respuesta`,
      en: `Opinion: if AI is "ultrahazardous," who pays when it fails? Latin America has no answer`,
      pt: `Opinião: se a IA é "ultraperigosa", quem paga quando ela falha? A América Latina não tem resposta`,
    },
    resumen: {
      es: `Columna de la redacción: cuatro estados de EE. UU. demandaron a los grandes laboratorios de IA con una figura antigua, la "actividad ultrapeligrosa". En América Latina, nadie ha decidido quién responde cuando una IA causa un daño.`,
      en: `Editorial column: four US states sued the big AI labs using an old legal idea, "ultrahazardous activity." In Latin America, nobody has decided who is liable when AI causes harm.`,
      pt: `Coluna da redação: quatro estados americanos processaram os grandes laboratórios de IA usando a figura da "atividade ultraperigosa". Na América Latina, ninguém decidiu quem responde quando uma IA causa dano.`,
    },
    cuerpo: {
      es: `El 16 de diciembre, los fiscales de Rhode Island, Nuevo México, Kentucky y Nuevo Hampshire demandaron a OpenAI, Anthropic, Google, Meta y SpaceX. No piden dinero. Piden un supervisor independiente y pausas para el trabajo más riesgoso. Su argumento jurídico es viejo: hay actividades tan peligrosas, como usar explosivos, que quien las realiza responde por los daños aunque haya tomado precauciones.

## El hueco latinoamericano

En México, Colombia o Argentina, si un chatbot de un banco te da información falsa que te hace perder dinero, o si un sistema automatizado te niega un servicio de forma injusta, ¿a quién reclamas? Hoy la respuesta depende de leyes de consumo y de responsabilidad civil escritas antes de la IA. La iniciativa mexicana de Ley General de IA da derecho a una revisión humana, pero no dice quién paga el daño. El proyecto brasileño PL 2338 sí incluye reglas de responsabilidad, y es el más avanzado de la región.

## Por qué no basta copiar a EE. UU.

Los estados que demandan tienen fiscales con presupuesto y tribunales que tardan meses, no décadas. Y las empresas demandadas están en su territorio. Un fiscal de Jalisco o de Antioquia no tiene esa palanca sobre una empresa de San Francisco.

## Lo que proponemos

- Que las leyes de IA de la región digan con claridad que quien pone un sistema de IA frente al público responde por sus daños, aunque el modelo lo haya hecho otra empresa.
- Que los gobiernos latinoamericanos negocien juntos, como bloque, las reglas con las grandes plataformas, igual que hizo la CEPAL con la agenda digital eLAC2028.
- Que haya un seguro o fondo para daños causados por IA en servicios públicos.

La demanda de EE. UU. puede durar años. Mientras tanto, los latinoamericanos ya usan estas herramientas todos los días sin saber a quién reclamar.`,
      en: `On December 16, the attorneys general of Rhode Island, New Mexico, Kentucky and New Hampshire sued OpenAI, Anthropic, Google, Meta and SpaceX. They seek no money, but an independent monitor and pauses on the riskiest work. The legal theory is old: some activities are so dangerous that whoever performs them is liable for harm even after taking precautions.

## The Latin American gap

In Mexico, Colombia or Argentina, if a bank chatbot gives you false information that costs you money, whom do you hold responsible? Consumer and civil liability laws predate AI. Mexico's General AI Law bill grants human review but does not say who pays for harm. Brazil's PL 2338 does include liability rules and is the region's most advanced.

## Why copying the US is not enough

US states have funded attorneys general and the companies are on their soil. A prosecutor in Jalisco or Antioquia has no such leverage over a San Francisco firm.

## What we propose

- Whoever deploys an AI system to the public is liable for its harms, even if another company built the model.
- Latin American governments negotiate as a bloc with major platforms.
- A fund or insurance for harm caused by AI in public services.`,
      pt: `Em 16 de dezembro, quatro estados americanos processaram OpenAI, Anthropic, Google, Meta e SpaceX. Não pedem dinheiro, mas um monitor independente e pausas no trabalho mais arriscado. O argumento é antigo: certas atividades são tão perigosas que quem as realiza responde pelos danos mesmo sem culpa.

## O Brasil está à frente

O PL 2338, o projeto brasileiro de IA, inclui regras de responsabilidade civil, algo que o projeto mexicano não tem. É o texto mais avançado da região.

## O que propomos

- Quem coloca uma IA diante do público responde pelos danos.
- Os países latino-americanos devem negociar em bloco com as grandes plataformas.
- Um fundo para danos causados por IA em serviços públicos.`,
    },
    fuentes: [
      { nombre: 'Tech Times: State Attorneys General Sue Five US AI Labs (17 dic 2026)', url: 'https://www.techtimes.com/articles/332684/20261217/state-attorneys-general-sue-five-us-ai-labs-emergency-motion-skips-four-chinese-developers.htm' },
      { nombre: 'Engadget: The latest lawsuit against AI companies claims frontier models can cause ultrahazardous activity', url: 'https://www.engadget.com/2348663/the-latest-lawsuit-against-ai-companies-claims-frontier-models-can-cause-ultrahazardous-activity/' },
      { nombre: 'Mobile Time: Ley General de Inteligencia Artificial en México (15 dic 2026)', url: 'https://mobiletime.la/noticias/15/12/2026/ley-general-de-inteligencia-artificial/' },
      { nombre: 'CEPAL: Países de la región aprobaron en Brasil la agenda digital y de IA eLAC2028', url: 'https://www.cepal.org/en/news/countries-region-approved-brazil-digital-and-artificial-intelligence-agenda-latin-america-and' },
    ],
    relacionados: [{ mx: true, estado: 'jalisco' }, { pais: 'co', region: 'antioquia' }, { pais: 'br' }, { pais: 'ar' }, { pais: 'us' }],
  },

  {
    id: 'opinion-ia-en-tribunales-brasil-y-mexico',
    seccion: 'opinion',
    tipo: 'OpinionNewsArticle',
    presentacion: 'columna',
    fecha: '2026-12-17',
    cita: {
      es: 'La IA debe ayudar al juez a encontrar, no a decidir.',
      en: 'AI should help judges find, not decide.',
      pt: 'A IA deve ajudar o juiz a encontrar, não a decidir.',
    },
    temas: ['Justicia', 'Suprema Corte de México', 'STF', 'IA en el sector público'],
    slug: {
      es: 'opinion-en-brasil-la-ia-revisa-un-recurso-en-5-segundos-y-los-juzgados-de-mexico',
      en: 'opinion-brazils-courts-screen-appeals-with-ai-in-5-seconds-what-about-mexico',
      pt: 'opiniao-no-stf-a-ia-analisa-um-recurso-em-5-segundos-e-no-mexico',
    },
    titulo: {
      es: `Opinión: en Brasil la IA revisa un recurso judicial en 5 segundos; la Suprema Corte de México apenas empieza, y está bien que ponga límites`,
      en: `Opinion: Brazil's top court screens appeals with AI in 5 seconds; Mexico's Supreme Court is just starting, and its limits are right`,
      pt: `Opinião: no STF a IA analisa um recurso em 5 segundos; a Suprema Corte do México está começando, e faz bem em pôr limites`,
    },
    resumen: {
      es: `Columna de la redacción: el Banco Mundial destaca que el Supremo Tribunal Federal de Brasil usa IA para revisar en unos 5 segundos si un recurso es admisible, una tarea que tomaba 40 minutos. La Suprema Corte de México acaba de presentar sus primeras herramientas, y un ministro prepara un protocolo para que ninguna sentencia la escriba una IA.`,
      en: `Editorial column: the World Bank highlights that Brazil's Supreme Federal Court uses AI to screen appeals in about 5 seconds, down from 40 minutes. Mexico's Supreme Court just presented its first tools, and one justice is drafting a protocol so no ruling is written by AI.`,
      pt: `Coluna da redação: o Banco Mundial destaca que o STF usa IA para analisar em cerca de 5 segundos a admissibilidade de recursos, tarefa que levava 40 minutos. A Suprema Corte do México apresentou suas primeiras ferramentas.`,
    },
    cuerpo: {
      es: `El Informe sobre el Desarrollo Mundial 2026 del Banco Mundial, presentado a periodistas latinoamericanos a principios de diciembre, pone un ejemplo regional: el Supremo Tribunal Federal de Brasil revisa con IA si un recurso cumple los requisitos para ser admitido en unos 5 segundos. Antes, una persona tardaba unos 40 minutos.

## México da sus primeros pasos

El 10 de diciembre, la Suprema Corte de Justicia de la Nación presentó en su informe anual herramientas como "Pleno Abierto", que usa IA con validación humana para buscar dentro de los videos de las sesiones, un asistente digital llamado MATI y búsqueda semántica en el Semanario Judicial. Un día después, el ministro Arístides Rodrigo Guerrero García dijo que su ponencia prepara un protocolo para que "absolutamente ninguna sentencia se redacte con inteligencia artificial".

## Por qué el límite es correcto

Separar las tareas es la clave. Buscar precedentes, resumir expedientes o clasificar recursos son trabajos donde la IA ahorra miles de horas y donde un error se puede revisar. Decidir quién tiene la razón es otra cosa: requiere explicar por qué, y una persona debe responder por ello. Brasil usa la IA para filtrar, no para fallar, y ese es el modelo a seguir.

## Lo que pedimos

- Que la Corte publique qué hace cada herramienta, con qué datos y quién la revisa.
- Que el protocolo del ministro Guerrero se vuelva regla para todo el Poder Judicial, incluidos los tribunales de los estados.
- Que los abogados y las partes sepan cuándo una IA intervino en su caso.

México tiene rezago judicial de sobra para justificar la IA. Lo que no puede permitirse es que la prisa por ahorrar tiempo termine en sentencias que nadie sabe explicar.`,
      en: `The World Bank's World Development Report 2026, presented to Latin American journalists in early December, cites Brazil's Supreme Federal Court: AI checks whether an appeal is admissible in about 5 seconds, a task that took a person roughly 40 minutes.

## Mexico's first steps

On December 10, Mexico's Supreme Court presented tools such as "Pleno Abierto," which uses AI with human validation to search session videos, a digital assistant called MATI and semantic search in its case-law gazette. A day later, Justice Arístides Rodrigo Guerrero García said his office is drafting a protocol so that "absolutely no ruling is drafted with artificial intelligence."

## Why the limit is right

Finding precedents, summarizing files and sorting appeals are tasks where AI saves thousands of hours and errors can be reviewed. Deciding who is right requires reasons and human accountability. Brazil uses AI to filter, not to rule.

## What we ask

- Publish what each tool does, with what data and who reviews it.
- Extend the protocol to all courts, including state courts.
- Tell parties when AI touched their case.`,
      pt: `O Relatório sobre o Desenvolvimento Mundial 2026 do Banco Mundial cita o STF: a IA verifica em cerca de 5 segundos se um recurso é admissível, tarefa que levava uns 40 minutos.

## O México começa

Em 10 de dezembro, a Suprema Corte mexicana apresentou ferramentas como o "Pleno Aberto" e o assistente MATI. O ministro Arístides Rodrigo Guerrero García prepara um protocolo para que nenhuma sentença seja redigida com IA.

## Por que o limite é correto

Buscar precedentes e triar recursos é diferente de decidir. O STF usa a IA para filtrar, não para julgar, e esse é o modelo.`,
    },
    fuentes: [
      { nombre: 'Jornal do Comércio: Banco Mundial alerta para elos fracos na adoção de IA (7 dic 2026)', url: 'https://www.jornaldocomercio.com/economia/2026/12/1272585-banco-mundial-alerta-para-elos-fracos-na-adocao-de-ia.html' },
      { nombre: 'Infobae: La Suprema Corte activa la Inteligencia Artificial para agilizar la impartición de justicia (13 dic 2026)', url: 'https://www.infobae.com/mexico/2026/12/13/la-suprema-corte-activa-la-inteligencia-artificial-para-agilizar-la-imparticion-de-justicia-asi-se-usara/' },
      { nombre: 'Quadratín Michoacán: Prepara ministro de SCJN protocolo para impedir sentencias hechas con IA (11 dic 2026)', url: 'https://www.quadratin.com.mx/justicia/prepara-ministro-de-scjn-protocolo-para-impedir-sentencias-hechas-con-ia/' },
      { nombre: 'STF: Banco Mundial cita ferramenta de IA do STF como exemplo de eficiência jurídica', url: 'https://noticias.stf.jus.br/postsnoticias/banco-mundial-cita-ferramenta-de-ia-do-stf-como-exemplo-de-eficiencia-juridica/' },
    ],
    relacionados: [{ pais: 'br', region: 'distrito-federal' }, { mx: true, estado: 'ciudad-de-mexico' }, { mx: true, estado: 'michoacan' }, { mx: true }],
  },
];
