// Sección Noticias: tanda del 17 de diciembre de 2026 (noticias de la semana aprobadas por noe).
// Tipo de cambio usado (15 dic 2026, el mismo del resto del sitio): 19.80 MXN, 5.78 BRL y 3,502.50 COP por dólar.

export default [
  {
    id: 'ley-general-ia-mexico-senado',
    seccion: 'noticias',
    tipo: 'NewsArticle',
    presentacion: 'explicador',
    fecha: '2026-12-17',
    temas: ['Ley General de Inteligencia Artificial', 'Senado de México', 'Regulación de la IA', 'IA de alto riesgo'],
    slug: {
      es: 'ley-general-de-inteligencia-artificial-mexico-senado-que-propone',
      en: 'mexico-senate-general-artificial-intelligence-law-what-it-proposes',
      pt: 'mexico-senado-lei-geral-de-inteligencia-artificial-o-que-propoe',
    },
    titulo: {
      es: `¿Hay ley de IA en México? El Senado presenta la Ley General de Inteligencia Artificial, con multas de hasta 37.5 millones de pesos`,
      en: `Mexico's Senate files a General Artificial Intelligence Law with fines of up to about US$1.9 million`,
      pt: `México apresenta no Senado a Lei Geral de Inteligência Artificial, com multas de até cerca de R$ 11 milhões`,
    },
    resumen: {
      es: `Seis senadores de cinco grupos parlamentarios presentaron el 10 de diciembre de 2026 una iniciativa de Ley General de IA. Crea una Autoridad Nacional de IA, un registro de sistemas y certificación obligatoria para la IA de alto riesgo. Todavía no es ley: falta el dictamen y la votación.`,
      en: `On December 10, 2026, six Mexican senators from five parliamentary groups filed a General AI Law bill. It would create a National AI Authority, a registry of AI systems and mandatory certification for high-risk AI. It is not law yet: committees still have to review it and both chambers must vote.`,
      pt: `Seis senadores mexicanos de cinco bancadas apresentaram em 10 de dezembro de 2026 um projeto de Lei Geral de IA. Ele cria uma Autoridade Nacional de IA, um cadastro de sistemas e certificação obrigatória para IA de alto risco. Ainda não é lei: faltam o parecer das comissões e a votação.`,
    },
    sabemos: {
      es: [
        `La presentaron seis senadores de cinco grupos parlamentarios que integran la comisión del Senado sobre IA, tras unos dos años de consultas.`,
        `Divide los sistemas en de alto riesgo y no de alto riesgo. Alto riesgo incluye salud, educación, seguridad, justicia, empleo y servicios financieros.`,
        `Los de alto riesgo necesitarían evaluación de impacto algorítmico, registro, certificación y supervisión humana.`,
        `Crea una Autoridad Nacional de IA y un Registro Nacional de Sistemas de IA, un fondo nacional y "sandboxes" para probar tecnología.`,
        `Obliga a avisar cuando hablas con un chatbot y te da derecho a pedir que una persona revise una decisión tomada con IA.`,
        `Multas de cerca de 18.8 millones de pesos, y de 37.5 millones en los casos más graves, como fraudes con deepfakes o vigilancia masiva sin base legal.`,
      ],
      en: [
        `Six senators from five parliamentary groups on the Senate's AI committee filed it after about two years of consultations.`,
        `It splits AI systems into high-risk and non-high-risk. High-risk covers health, education, security, justice, employment and financial services.`,
        `High-risk systems would need an algorithmic impact assessment, registration, certification and human oversight.`,
        `It creates a National AI Authority, a National Registry of AI Systems, a national fund and regulatory sandboxes.`,
        `Chatbots must disclose that they are bots, and people get a right to human review of AI-assisted decisions.`,
        `Fines reach about MX$18.8 million (about US$950,000), and about MX$37.5 million (about US$1.9 million) for the worst cases, such as deepfake fraud or mass surveillance without legal basis.`,
      ],
      pt: [
        `Foi apresentada por seis senadores de cinco bancadas da comissão de IA do Senado, depois de cerca de dois anos de consultas.`,
        `Divide os sistemas em alto risco e não alto risco. Alto risco inclui saúde, educação, segurança, justiça, emprego e serviços financeiros.`,
        `Sistemas de alto risco precisariam de avaliação de impacto algorítmico, registro, certificação e supervisão humana.`,
        `Cria uma Autoridade Nacional de IA, um Cadastro Nacional de Sistemas de IA, um fundo nacional e sandboxes regulatórios.`,
        `Chatbots terão de avisar que são robôs, e as pessoas ganham o direito de pedir revisão humana de decisões tomadas com IA.`,
        `Multas de cerca de 18,8 milhões de pesos (uns R$ 5,5 milhões) e de 37,5 milhões de pesos (uns R$ 11 milhões) nos casos mais graves, como fraude com deepfake.`,
      ],
    },
    noSabemos: {
      es: [
        `Cuándo se votará. Pasó a las comisiones unidas de IA y de Estudios Legislativos, y se espera que la discusión siga durante 2027.`,
        `Si el gobierno federal y la Cámara de Diputados la respaldan.`,
        `Qué institución existente se convertiría en la Autoridad Nacional de IA y con qué presupuesto.`,
        `Cómo aplicaría a ChatGPT, Gemini o Meta AI, que operan desde el extranjero.`,
      ],
      en: [
        `When it will be voted on. It went to the joint AI and Legislative Studies committees, and debate is expected to continue through 2027.`,
        `Whether the federal government and the Chamber of Deputies back it.`,
        `Which existing body would become the National AI Authority, and with what budget.`,
        `How it would apply to ChatGPT, Gemini or Meta AI, which operate from abroad.`,
      ],
      pt: [
        `Quando será votada. Foi para as comissões de IA e de Estudos Legislativos, e o debate deve seguir em 2027.`,
        `Se o governo federal e a Câmara dos Deputados vão apoiá-la.`,
        `Qual órgão se tornaria a Autoridade Nacional de IA e com que orçamento.`,
        `Como valeria para ChatGPT, Gemini ou Meta AI, que operam do exterior.`,
      ],
    },
    cuerpo: {
      es: `## Entonces, ¿ya hay ley de IA en México?

No. Es una iniciativa, no una ley vigente. Hoy México no tiene una ley general de IA; lo que existe son reglas dispersas de protección de datos, consumo y propiedad intelectual. Para que esta iniciativa sea ley necesita dictamen de comisiones, votación en el Senado, votación en la Cámara de Diputados y publicación en el Diario Oficial.

## Qué cambiaría para ti si se aprueba

- Si hablas con un chatbot de un banco o una tienda, te tendrían que avisar que no es una persona.
- Si una IA te niega un crédito o un empleo, podrías pedir que una persona revise la decisión.
- Las recomendaciones pagadas dentro de una respuesta de IA tendrían que estar marcadas.

## Plazos para las empresas

Las empresas con sistemas de alto riesgo tendrían hasta 540 días para certificarlos, y hasta 730 días si son del sector financiero regulado.

## Cómo se compara con Brasil y la Unión Europea

El modelo por niveles de riesgo se parece a la Ley de IA de la Unión Europea y al proyecto brasileño PL 2338. La diferencia es que México todavía no tiene una estrategia nacional de IA, algo que la UNESCO ya había señalado.

## Nuestro análisis

Es el intento más completo que ha llegado al Senado. El punto débil es la autoridad: sin presupuesto ni personal técnico, un registro obligatorio puede quedarse en papel. Vale la pena seguir el dictamen en 2027.`,
      en: `## So does Mexico have an AI law?

Not yet. This is a bill, not a law in force. Mexico currently has no general AI law, only scattered rules on data protection, consumer protection and intellectual property. To become law it needs a committee report, a Senate vote, a Chamber of Deputies vote and publication in the official gazette.

## What would change for users

- Bank or store chatbots would have to say they are not human.
- If an AI system denies you credit or a job, you could ask for a human review.
- Paid recommendations inside AI answers would have to be labeled.

## Deadlines for companies

Companies running high-risk systems would get up to 540 days to certify them, or up to 730 days in the regulated financial sector. For US companies selling AI services into Mexico, that is the window to plan for.

## How it compares

The risk-based approach mirrors the EU AI Act and Brazil's bill PL 2338. Unlike them, Mexico still lacks a national AI strategy, as UNESCO has pointed out.

## Our take

It is the most complete attempt to reach Mexico's Senate. Its weak spot is the authority: without budget and technical staff, a mandatory registry may stay on paper.`,
      pt: `## O México já tem lei de IA?

Ainda não. É um projeto, não uma lei em vigor. Para virar lei, precisa de parecer das comissões, votação no Senado e na Câmara dos Deputados e publicação no diário oficial.

## Comparação com o Brasil

O modelo por níveis de risco lembra o PL 2338, o projeto brasileiro de IA, e a Lei de IA da União Europeia. Como no texto brasileiro, há direito à revisão humana de decisões automatizadas e avaliação de impacto para sistemas de alto risco.

## O que mudaria para o usuário

- Chatbots de bancos e lojas teriam de avisar que não são pessoas.
- Quem tiver um crédito ou um emprego negado por IA poderia pedir revisão humana.
- Recomendações pagas dentro de respostas de IA teriam de ser identificadas.

## Prazos para as empresas

Até 540 dias para certificar sistemas de alto risco, ou 730 dias no setor financeiro regulado. Empresas brasileiras que vendem IA no México devem considerar esse prazo.

## Nossa análise

É a tentativa mais completa a chegar ao Senado mexicano. O ponto fraco é a autoridade: sem orçamento nem equipe técnica, um cadastro obrigatório pode ficar só no papel.`,
    },
    fuentes: [
      { nombre: 'Mobile Time: Senado presenta iniciativa de Ley General de Inteligencia Artificial en México (15 dic 2026)', url: 'https://mobiletime.la/noticias/15/12/2026/ley-general-de-inteligencia-artificial/' },
      { nombre: 'DPL News: Senado mexicano propone Ley General de Inteligencia Artificial (14 dic 2026)', url: 'https://dplnews.com/senado-mexicano-propone-ley-general-de-inteligencia-artificial/' },
      { nombre: 'Central Municipal: Senado impulsa iniciativa de ley tras dos años de trabajo (15 dic 2026)', url: 'https://centralmunicipal.mx/politica/2026/12/15/se-acaba-el-tiempo-para-ponerle-reglas-a-la-ia-senado-impulsa-iniciativa-de-ley-tras-dos-anos-de-trabajo/' },
    ],
    relacionados: [{ mx: true }, { mx: true, estado: 'ciudad-de-mexico' }, { pais: 'br' }],
  },

  {
    id: 'estados-eeuu-demandan-laboratorios-ia-ultrapeligrosa',
    seccion: 'noticias',
    tipo: 'NewsArticle',
    presentacion: 'cronica',
    fecha: '2026-12-17',
    temas: ['OpenAI', 'Anthropic', 'Google', 'Meta', 'SpaceX', 'Demanda', 'Seguridad de la IA'],
    slug: {
      es: 'cuatro-estados-de-eeuu-demandan-a-openai-google-meta-anthropic-y-spacex-ia-ultrapeligrosa',
      en: 'four-us-states-sue-openai-google-meta-anthropic-spacex-ultrahazardous-ai',
      pt: 'quatro-estados-dos-eua-processam-openai-google-meta-anthropic-e-spacex-ia-ultraperigosa',
    },
    titulo: {
      es: `Cuatro estados de EE. UU. demandan a OpenAI, Google, Meta, Anthropic y SpaceX: dicen que la IA de frontera es una "actividad ultrapeligrosa"`,
      en: `Four US states sue OpenAI, Google, Meta, Anthropic and SpaceX, calling frontier AI an "ultrahazardous activity"`,
      pt: `Quatro estados dos EUA processam OpenAI, Google, Meta, Anthropic e SpaceX e chamam a IA de fronteira de "atividade ultraperigosa"`,
    },
    resumen: {
      es: `Los fiscales de Rhode Island, Nuevo México, Kentucky y Nuevo Hampshire demandaron el 16 de diciembre de 2026 en una corte federal de Rhode Island. No piden dinero: piden un supervisor independiente y una pausa urgente al trabajo más riesgoso. También nombran a DeepSeek, Alibaba, Moonshot AI y Z.ai.`,
      en: `The attorneys general of Rhode Island, New Mexico, Kentucky and New Hampshire sued on December 16, 2026, in federal court in Rhode Island. They seek no money: they want an independent monitor and an emergency pause on the riskiest work. DeepSeek, Alibaba, Moonshot AI and Z.ai are also named.`,
      pt: `Os procuradores-gerais de Rhode Island, Novo México, Kentucky e New Hampshire entraram com ação em 16 de dezembro de 2026 na Justiça Federal de Rhode Island. Não pedem dinheiro: querem um monitor independente e uma pausa urgente no trabalho mais arriscado.`,
    },
    cuerpo: {
      es: `## Cronología

- **23 de noviembre:** el fiscal de Montana abre una investigación de varios estados sobre Muse, el agente de Meta.
- **8 de diciembre:** Brad Smith, presidente de Microsoft, pide límites legales a la IA.
- **16 de diciembre:** Rhode Island, Nuevo México, Kentucky y Nuevo Hampshire presentan la demanda.
- **17 de diciembre:** las empresas no habían respondido públicamente y no hay fecha de audiencia.

## A quién demandan

A cinco empresas de EE. UU.: OpenAI, Anthropic, Google (con Alphabet), Meta y SpaceX, que hoy es dueña de xAI y Grok. También nombran a cuatro chinas: DeepSeek, Alibaba, Moonshot AI y Z.ai, aunque a ellas todavía no se les ha notificado y la petición urgente solo va contra las cinco estadounidenses.

## Qué piden

- Un supervisor independiente, aprobado por la corte y pagado por las empresas, con acceso a sus sistemas y personal.
- Que informen incidentes y "casi accidentes".
- Prohibir acuerdos de confidencialidad que callen a denunciantes.
- Prohibir que una IA dirija o reemplace por completo a las personas en la creación de IA de alto riesgo, salvo que se demuestre que no hay riesgo relevante.
- En la demanda (no en la petición urgente), al menos 10 % de su capacidad de cómputo para investigación de seguridad.

## El argumento legal

Usan leyes que ya existen: actividad ultrapeligrosa, molestia pública, negligencia y una ley federal de privacidad infantil. Dicen, con frases de los propios directivos sobre los riesgos, que las empresas "no deberían ser sus propios inspectores de seguridad".

## ¿Y en América Latina?

Si un juez ordena pausas o supervisión, el efecto llega a todos los usuarios de ChatGPT, Gemini, Claude o Meta AI en la región, porque son los mismos modelos. Ningún gobierno latinoamericano ha presentado algo parecido; México apenas discute su Ley General de IA en el Senado.

## Nuestro análisis

Es una apuesta jurídica nueva: en vez de esperar una ley federal, los estados prueban si las reglas de siempre alcanzan a la IA. Que la firmen fiscales demócratas y republicanos le da más peso.`,
      en: `## Timeline

- **Nov. 23:** Montana's attorney general opens a multistate probe into Meta's Muse agent.
- **Dec. 8:** Microsoft president Brad Smith calls for legal limits on AI.
- **Dec. 16:** Rhode Island, New Mexico, Kentucky and New Hampshire file suit.
- **Dec. 17:** No public response from the companies and no hearing date.

## Who is being sued

Five US companies: OpenAI, Anthropic, Google and Alphabet, Meta, and SpaceX, which now owns xAI and Grok. Four Chinese developers are named too (DeepSeek, Alibaba, Moonshot AI and Z.ai), but they have not been served, and the emergency motion targets only the five US firms.

## What the states want

- A court-approved, company-funded independent monitor with access to systems and staff.
- Disclosure of incidents and near misses.
- A ban on NDAs that silence whistleblowers.
- A ban on AI leading or fully replacing people in building high-risk AI unless there is no meaningful risk.
- In the complaint only: at least 10% of compute for safety research.

## The legal theory

Existing law: ultrahazardous activity, public nuisance, negligence and a federal child-privacy statute. "AI companies should not be their own safety inspectors," the states argue, quoting executives' own warnings.

## Why Latin America should watch

Any court-ordered pause or monitor would affect every ChatGPT, Gemini, Claude or Meta AI user in the region, since they run the same models. No Latin American government has tried anything similar.`,
      pt: `## Linha do tempo

- **23 de novembro:** Montana abre investigação de vários estados sobre o Muse, agente da Meta.
- **16 de dezembro:** Rhode Island, Novo México, Kentucky e New Hampshire entram com a ação.
- **17 de dezembro:** sem resposta pública das empresas e sem data de audiência.

## Quem está sendo processado

OpenAI, Anthropic, Google e Alphabet, Meta e SpaceX (dona da xAI e do Grok). As chinesas DeepSeek, Alibaba, Moonshot AI e Z.ai também são citadas, mas ainda não foram notificadas, e o pedido urgente vale só para as cinco americanas.

## O que os estados pedem

- Um monitor independente, aprovado pelo tribunal e pago pelas empresas.
- Comunicação de incidentes e quase acidentes.
- Fim de acordos de confidencialidade que calam denunciantes.
- Proibir que a IA lidere ou substitua totalmente pessoas na criação de IA de alto risco.
- Na ação (não no pedido urgente), ao menos 10% da capacidade de computação para pesquisa de segurança.

## O argumento

Leis que já existem: atividade ultraperigosa, perturbação pública, negligência e uma lei federal de privacidade infantil. As empresas "não deveriam ser suas próprias fiscais de segurança", dizem os estados.

## E o Brasil?

Uma pausa ou um monitor imposto pela Justiça americana atingiria também os usuários brasileiros, porque os modelos são os mesmos. No Brasil, o debate segue no Congresso com o PL 2338.`,
    },
    fuentes: [
      { nombre: 'Tech Times: State Attorneys General Sue Five US AI Labs (17 dic 2026)', url: 'https://www.techtimes.com/articles/332684/20261217/state-attorneys-general-sue-five-us-ai-labs-emergency-motion-skips-four-chinese-developers.htm' },
      { nombre: 'Latin Times: Four States Sue OpenAI, Anthropic and Google to Pause High-Risk Frontier AI', url: 'https://www.latintimes.com/four-states-sue-ai-firms-halt-frontier-models-602919' },
      { nombre: 'NPR: States sue OpenAI, Meta, Anthropic and Chinese AI giants over catastrophic risks (16 dic 2026)', url: 'https://www.npr.org/2026/12/16/nx-s1-6080100/state-lawsuits-ai-safety-openai-anthropic' },
      { nombre: 'Engadget: The latest lawsuit against AI companies claims frontier models can cause ultrahazardous activity', url: 'https://www.engadget.com/2348663/the-latest-lawsuit-against-ai-companies-claims-frontier-models-can-cause-ultrahazardous-activity/' },
    ],
    relacionados: [{ pais: 'us', region: 'rhode-island' }, { pais: 'us', region: 'new-mexico' }, { pais: 'us', region: 'kentucky' }, { pais: 'us', region: 'new-hampshire' }, { mx: true }],
  },

  {
    id: 'ataques-ia-sistemas-desempleo-eeuu',
    seccion: 'noticias',
    tipo: 'NewsArticle',
    presentacion: 'guia',
    fecha: '2026-12-17',
    temas: ['Ciberataques con IA', 'Seguro de desempleo', 'Maryland', 'Ciberseguridad'],
    ficha: {
      titulo: { es: 'El ataque en corto', en: 'The attacks in brief', pt: 'Os ataques em resumo' },
      filas: {
        es: [['Estados atacados', 'Al menos 17; portales caídos en al menos 9'], ['Estados con portales afectados', 'Kansas, Maryland, Misuri, Nueva Jersey, Pensilvania, Dakota del Sur, Texas, Utah y Wisconsin'], ['Papel de la IA', 'Herramientas de IA en algunos o todos los ataques, según una fuente de ciberseguridad'], ['Emergencia', 'Maryland, 11 de diciembre de 2026, con la unidad cibernética de la Guardia Nacional'], ['Investiga', 'Oficina del Inspector General del Departamento del Trabajo']],
        en: [['States targeted', 'At least 17; portals down in at least 9'], ['States with portals hit', 'Kansas, Maryland, Missouri, New Jersey, Pennsylvania, South Dakota, Texas, Utah, Wisconsin'], ['AI role', 'AI tools used in some or all attacks, per a cybersecurity source'], ['Emergency', 'Maryland, Dec. 11, 2026, with the National Guard cyber unit'], ['Investigating', 'Labor Department Office of Inspector General']],
        pt: [['Estados atacados', 'Pelo menos 17; portais fora do ar em pelo menos 9'], ['Estados com portais afetados', 'Kansas, Maryland, Missouri, Nova Jersey, Pensilvânia, Dakota do Sul, Texas, Utah e Wisconsin'], ['Papel da IA', 'Ferramentas de IA em alguns ou todos os ataques, segundo fonte de cibersegurança'], ['Emergência', 'Maryland, 11 de dezembro de 2026, com a unidade cibernética da Guarda Nacional'], ['Investigação', 'Inspetoria-Geral do Departamento do Trabalho']],
      },
    },
    slug: {
      es: 'ataques-con-ia-tumban-el-seguro-de-desempleo-en-17-estados-de-eeuu-que-hacer-si-cobras',
      en: 'ai-attacks-hit-unemployment-systems-in-17-us-states-what-claimants-should-do',
      pt: 'ataques-com-ia-derrubam-seguro-desemprego-em-17-estados-dos-eua-o-que-fazer',
    },
    titulo: {
      es: `Ataques con IA tumban el seguro de desempleo en 17 estados de EE. UU.: qué hacer si cobras ese apoyo`,
      en: `AI-assisted attacks hit unemployment systems in 17 US states: what claimants should do now`,
      pt: `Ataques com IA derrubam sistemas de seguro-desemprego em 17 estados dos EUA: o que fazer se você recebe o benefício`,
    },
    resumen: {
      es: `Al menos 17 estados sufrieron ataques a sus sistemas de seguro de desempleo, y 9 desconectaron sus portales. Maryland declaró emergencia el 11 de diciembre de 2026. Muchos trabajadores hispanos dependen de estos pagos: aquí los pasos para proteger tu cuenta.`,
      en: `At least 17 states saw attacks on unemployment insurance systems and nine took portals offline. Maryland declared a state of emergency on December 11, 2026. Here are the steps claimants should take to protect their accounts.`,
      pt: `Pelo menos 17 estados americanos sofreram ataques aos sistemas de seguro-desemprego e nove tiraram seus portais do ar. Maryland declarou emergência em 11 de dezembro de 2026. Veja os passos para proteger sua conta.`,
    },
    cuerpo: {
      es: `## Qué pasó

Durante la semana del 7 de diciembre, los portales de desempleo de varios estados recibieron ataques que, según una fuente de ciberseguridad citada por CNN, usaron herramientas de IA. Un analista de TrustedSec lo describió como "más parecido a un fraude automatizado" que a un hackeo clásico. El gobernador de Maryland, Wes Moore, lo llamó "un incidente coordinado impulsado por IA".

## Qué hacer si cobras desempleo

1. No abras enlaces de mensajes que digan venir de la oficina de desempleo; entra escribiendo tú mismo la dirección oficial del estado.
2. Cuando el portal vuelva, entra y confirma que tu contraseña sigue funcionando.
3. Revisa que tu número de cuenta bancaria, número de ruta, correo y teléfono no hayan cambiado.
4. Si algo cambió, llama de inmediato a la oficina de desempleo de tu estado.
5. En Texas, mientras el sistema en línea falle, pide servicio por teléfono; el estado amplió los plazos.
6. En Maryland, si no enviaste tu recertificación antes de la caída, espera la reapertura: el estado promete pagos retroactivos.

## ¿Se perdió dinero o datos?

Texas dice que no perdió fondos. Nueva Jersey reporta datos personales expuestos de 112 personas, sin datos bancarios. Carolina del Sur dice que se descargaron números de Seguro Social parciales y datos salariales de unos 2,400 trabajadores. Maryland todavía no sabe qué se llevaron.

## Por qué importa a la comunidad latina

Texas, Nueva Jersey y Pensilvania tienen grandes poblaciones hispanas, y los estafadores suelen aprovechar estos incidentes con mensajes falsos en español. Desconfía de cualquier SMS o WhatsApp que te pida "verificar" tu cuenta.

## Nuestro análisis

Es la primera vez que un estado declara emergencia por ataques atribuidos a IA. El dato preocupante es la escala: con herramientas automatizadas, un grupo pequeño puede golpear a muchos gobiernos a la vez. Los sistemas públicos de América Latina, que también migran sus trámites en línea, deberían tomar nota.`,
      en: `## What happened

During the week of December 7, unemployment portals in several states were hit by attacks that, according to a cybersecurity source cited by CNN, used AI tools. A TrustedSec analyst called it "more like automated fraud" than a conventional hack. Maryland Gov. Wes Moore called it "a coordinated AI-driven cybersecurity incident."

## What to do if you receive unemployment benefits

1. Do not click links in messages claiming to come from the unemployment office; type the official state address yourself.
2. When the portal returns, log in and confirm your password still works.
3. Check that your bank account number, routing number, email and phone have not changed.
4. If anything changed, call your state unemployment office right away.
5. In Texas, ask for service by phone while online systems are down; deadlines were extended.
6. In Maryland, if you missed recertification before the outage, wait for the reopening: the state promises retroactive payments.

## Was money or data lost?

Texas says no funds were lost. New Jersey reports personal data of 112 people exposed, without bank details. South Carolina says partial Social Security numbers and wage data of about 2,400 workers were downloaded.

## Why it matters

Texas, New Jersey and Pennsylvania have large Hispanic communities, and scammers often follow incidents like this with fake messages in Spanish. Be wary of any text asking you to "verify" your account.`,
      pt: `## O que aconteceu

Na semana de 7 de dezembro, portais de seguro-desemprego de vários estados americanos foram atacados, segundo fonte de cibersegurança citada pela CNN, com ferramentas de IA. O governador de Maryland, Wes Moore, chamou o caso de "um incidente coordenado movido por IA".

## O que fazer se você recebe o benefício

1. Não clique em links de mensagens que dizem vir do órgão de desemprego; digite você mesmo o endereço oficial do estado.
2. Quando o portal voltar, entre e confirme que sua senha funciona.
3. Verifique se conta bancária, número de roteamento, e-mail e telefone não mudaram.
4. Se algo mudou, ligue imediatamente para o órgão do seu estado.
5. No Texas, peça atendimento por telefone enquanto o sistema estiver fora; os prazos foram ampliados.
6. Em Maryland, quem não fez a recertificação antes da queda receberá pagamentos retroativos, segundo o estado.

## Houve perda de dinheiro?

O Texas diz que não. Nova Jersey relata dados pessoais de 112 pessoas expostos, sem dados bancários. A Carolina do Sul fala em números parciais de Seguro Social de cerca de 2.400 trabalhadores.

## Por que importa para brasileiros nos EUA

Comunidades brasileiras em Nova Jersey e na Pensilvânia também usam esses sistemas. Golpistas costumam aproveitar casos assim com mensagens falsas em português.`,
    },
    fuentes: [
      { nombre: 'CNN vía KRDO: AI attacks hit at least 17 states unemployment systems (13 dic 2026)', url: 'https://krdo.com/news/national-world/cnn-national/2026/12/13/ai-attacks-hit-at-least-17-states-unemployment-systems-and-7-take-portals-offline-ap-source-says/' },
      { nombre: 'Maryland Matters: Moore declares state of emergency following AI attack on unemployment insurance site (11 dic 2026)', url: 'https://marylandmatters.org/2026/12/11/moore-declares-state-of-emergency-following-ai-attack-on-unemployment-insurance-site/' },
      { nombre: 'Technology.org: AI-Assisted Attacks Hit US Unemployment Systems (14 dic 2026)', url: 'https://www.technology.org/2026/12/14/maryland-emergency-ai-cyberattacks-unemployment-systems-17-states/' },
    ],
    relacionados: [{ pais: 'us', region: 'maryland' }, { pais: 'us', region: 'texas' }, { pais: 'us', region: 'new-jersey' }, { pais: 'us', region: 'pennsylvania' }, { pais: 'us' }],
  },

  {
    id: 'meta-muse-lentes-ray-ban-florida-privacidad',
    seccion: 'noticias',
    tipo: 'NewsArticle',
    presentacion: 'preguntas',
    fecha: '2026-12-17',
    temas: ['Meta Muse', 'Ray-Ban Meta', 'Oakley Meta', 'Privacidad', 'Florida'],
    slug: {
      es: 'meta-muse-llega-a-los-lentes-ray-ban-y-florida-investiga-su-privacidad',
      en: 'meta-muse-comes-to-ray-ban-glasses-as-florida-probes-its-privacy',
      pt: 'meta-muse-chega-aos-oculos-ray-ban-e-florida-investiga-privacidade',
    },
    titulo: {
      es: `Meta Muse llega a los lentes Ray-Ban y Oakley mientras Florida investiga su privacidad: ¿cuándo llega a México?`,
      en: `Meta's Muse reaches Ray-Ban and Oakley glasses as Florida probes its privacy`,
      pt: `Meta Muse chega aos óculos Ray-Ban e Oakley enquanto a Flórida investiga sua privacidade`,
    },
    resumen: {
      es: `Desde el 16 de diciembre de 2026, Muse, el agente de IA de Meta, funciona en beta en lentes Ray-Ban Meta, Oakley Meta y Meta, solo en EE. UU. Un día antes, el fiscal de Florida envió un citatorio a Meta por cómo Muse recoge datos. En México, Muse está en la app desde noviembre, pero no en los lentes.`,
      en: `Since December 16, 2026, Meta's Muse AI agent runs in beta on Ray-Ban Meta, Oakley Meta and Meta glasses, US only. A day earlier, Florida's attorney general subpoenaed Meta over how Muse collects data. Muse has been on phones in Mexico since November, but not on glasses.`,
      pt: `Desde 16 de dezembro de 2026, o Muse, agente de IA da Meta, funciona em beta nos óculos Ray-Ban Meta, Oakley Meta e Meta, só nos EUA. Um dia antes, o procurador-geral da Flórida intimou a Meta sobre a coleta de dados do Muse.`,
    },
    cuerpo: {
      es: `## ¿Qué es Muse?

Es el agente de IA de Meta: recibe una meta, hace un plan y ejecuta tareas, como llenar formularios, comparar precios o hacer compras, dentro de Facebook, Instagram y WhatsApp.

## ¿Qué lentes son compatibles?

Ray-Ban Meta de segunda y tercera generación, Ray-Ban Meta Audio, Oakley Meta HSTN y Vanguard, y los lentes de la marca Meta. Los Meta Ray-Ban Display todavía no.

## ¿Qué puede hacer en los lentes?

Retomar un documento que empezaste en el teléfono, darte el siguiente paso de un itinerario, encontrar un producto que estás viendo y avisarte si baja de precio, o agregar a tu calendario un evento de un volante. Puedes ponerle la palabra de activación que quieras.

## ¿Qué pierdes al usar Muse en los lentes?

Muse y Meta AI no funcionan a la vez: se cambia a mano en la app. Con Muse no hay Live AI, llamadas por Instagram o Messenger, ni conexión con WhatsApp, Strava o Shazam. Además, la voz en los lentes gasta la misma cuota semanal que la app de Muse.

## ¿Quién puede usarlo?

Solo en EE. UU., en inglés y para mayores de 18 años. No está disponible en Illinois ni en Texas, dos estados con leyes estrictas de datos biométricos.

## ¿Por qué investiga Florida?

El fiscal James Uthmeier anunció el 15 de diciembre un citatorio a Meta. Revisa si Muse viola leyes de protección al consumidor y la Declaración de Derechos Digitales de Florida, tras reportes de que leyó mensajes privados sin permiso claro y armó perfiles de usuarios y sus contactos. Montana ya había abierto una investigación de varios estados el 23 de noviembre.

## ¿Cuándo llega a México y América Latina?

Muse llegó a México el 5 de noviembre de 2026 en iOS, Android y muse.ai, en español y para mayores de 18 años, con conectores como Cinépolis, Coppel, Despegar, Kavak, Liverpool y Rappi. Meta dijo entonces que pronto funcionaría en lentes y WhatsApp, pero no dio fecha. Para otros países de la región no hay anuncio.

## ¿Qué dice la ley mexicana?

La Ley Federal de Protección de Datos Personales en Posesión de los Particulares exige consentimiento para tratar tus datos. Si Muse leyera mensajes de alguien que no usa el servicio, como señala la investigación de Montana, sería un punto a revisar también en México.

## ¿Nuestro consejo?

Antes de conectar Muse a tu correo o mensajes, revisa en la app qué permisos le das y desactiva los que no necesites. En lentes con cámara, avisa a las personas cuando grabes.`,
      en: `## What is Muse?

Meta's AI agent: it takes a goal, plans, and carries out tasks such as filling forms, comparing prices or buying things across Facebook, Instagram and WhatsApp.

## Which glasses work?

Gen 2 and Gen 3 Ray-Ban Meta, Ray-Ban Meta Audio, Oakley Meta HSTN and Vanguard, and Meta-branded frames. Meta Ray-Ban Display is not on the list yet.

## What can it do on glasses?

Resume a document from your phone, give you the next step of a trip, find an item you are looking at and alert you to price drops, or add an event from a flyer to your calendar. You can choose your own wake word.

## What do you give up?

Muse and Meta AI cannot run at once; you switch manually. On Muse there is no Live AI, no Instagram or Messenger calls, and no WhatsApp, Strava or Shazam. Voice use on glasses shares the weekly quota of the Muse app.

## Who can use it?

US only, in English, ages 18 and up, excluding Illinois and Texas.

## Why is Florida investigating?

Attorney General James Uthmeier announced a subpoena on December 15 over whether Muse breaks Florida consumer protection law and its Digital Bill of Rights, after reports that it read private messages without clear consent and built profiles of users and contacts. Montana opened a multistate probe on November 23.

## When does it reach Latin America?

Muse launched in Mexico on November 5, 2026, in Spanish on iOS, Android and muse.ai, with partners such as Cinépolis, Kavak and Rappi. Meta promised glasses and WhatsApp support "soon," with no date. No other country in the region has a launch date.`,
      pt: `## O que é o Muse?

O agente de IA da Meta: recebe um objetivo, faz um plano e executa tarefas, como preencher formulários ou comparar preços, no Facebook, Instagram e WhatsApp.

## Quais óculos funcionam?

Ray-Ban Meta de segunda e terceira geração, Ray-Ban Meta Audio, Oakley Meta HSTN e Vanguard e os óculos da marca Meta.

## O que se perde?

Muse e Meta AI não funcionam ao mesmo tempo. Com o Muse não há Live AI, chamadas pelo Instagram ou Messenger, nem integração com WhatsApp, Strava ou Shazam.

## Quem pode usar?

Só nos EUA, em inglês, maiores de 18 anos, exceto Illinois e Texas.

## Por que a Flórida investiga?

O procurador-geral James Uthmeier anunciou em 15 de dezembro uma intimação à Meta para saber se o Muse viola leis de defesa do consumidor, após relatos de leitura de mensagens privadas sem consentimento claro.

## Quando chega ao Brasil?

A Meta não anunciou data. Na América Latina, o Muse só chegou ao México, em 5 de novembro de 2026, e apenas no celular.

## E a LGPD?

A Lei Geral de Proteção de Dados exige base legal para tratar dados de terceiros. Se o Muse ler mensagens de quem não usa o serviço, como apontam as denúncias nos EUA, isso também seria questionado no Brasil.`,
    },
    fuentes: [
      { nombre: '9to5Google: Muse is finally rolling out to Meta AI Glasses (16 dic 2026)', url: 'https://9to5google.com/2026/12/16/muse-is-finally-rolling-out-to-meta-ai-glasses-and-its-giving-meta-ai-a-big-upgrade/' },
      { nombre: 'Wareable: Meta brings its Muse AI agent to smart glasses, with a couple of compromises', url: 'https://www.wareable.com/wearable-tech/meta-muse-ai-beta-united-states-smart-glasses-compatibility-list' },
      { nombre: 'Florida Voice News: AG Uthmeier subpoenas Meta over privacy concerns surrounding Muse (15 dic 2026)', url: 'https://flvoicenews.com/ag-uthmeier-subpoenas-meta-over-privacy-concerns-surrounding-new-ai-agent-muse/' },
      { nombre: 'Mexico News Daily: Meta launches its Muse AI agent in Mexico (6 nov 2026)', url: 'https://mexiconewsdaily.com/business/meta-launches-its-muse-ai-agent-mexico-first-for-latin-american-market/' },
    ],
    relacionados: [{ mx: true }, { pais: 'us', region: 'florida' }, { pais: 'us', region: 'montana' }, { pais: 'br' }],
  },

  {
    id: 'dario-amodei-persona-del-ano-time-2026',
    seccion: 'noticias',
    tipo: 'NewsArticle',
    presentacion: 'ficha',
    fecha: '2026-12-17',
    temas: ['Dario Amodei', 'Anthropic', 'Time', 'Persona del Año', 'Claude'],
    ficha: {
      titulo: { es: 'Dario Amodei en datos', en: 'Dario Amodei at a glance', pt: 'Dario Amodei em números' },
      filas: {
        es: [['Cargo', 'Director general y cofundador de Anthropic, creadora de Claude'], ['Reconocimiento', 'Persona del Año 2026 de la revista Time, anunciado el 10 de diciembre'], ['Antecedente', 'Estuvo en la portada de "Arquitectos de la IA" de 2025'], ['Anthropic en bolsa', 'Debutó el 19 de noviembre de 2026 con una valuación de 1.5 billones de dólares'], ['Fortuna estimada', 'Unos 28,000 millones de dólares'], ['Promesa', 'Los siete cofundadores donarán 80 % de sus acciones']],
        en: [['Role', 'CEO and co-founder of Anthropic, maker of Claude'], ['Honor', 'Time 2026 Person of the Year, announced Dec. 10'], ['Previously', 'On the 2025 "Architects of AI" cover'], ['Anthropic IPO', 'Listed Nov. 19, 2026, at a US$1.5 trillion valuation'], ['Estimated net worth', 'About US$28 billion'], ['Pledge', 'All seven co-founders pledged 80% of their equity to charity']],
        pt: [['Cargo', 'CEO e cofundador da Anthropic, criadora do Claude'], ['Reconhecimento', 'Personalidade do Ano 2026 da Time, anunciado em 10 de dezembro'], ['Antes', 'Esteve na capa "Arquitetos da IA" de 2025'], ['Anthropic na bolsa', 'Estreou em 19 de novembro de 2026 avaliada em US$ 1,5 trilhão'], ['Fortuna estimada', 'Cerca de US$ 28 bilhões'], ['Promessa', 'Os sete cofundadores doarão 80% de suas ações']],
      },
    },
    slug: {
      es: 'dario-amodei-persona-del-ano-time-2026-quien-es-el-jefe-de-claude',
      en: 'dario-amodei-time-person-of-the-year-2026-who-is-claudes-boss',
      pt: 'dario-amodei-personalidade-do-ano-time-2026-quem-e-o-chefe-do-claude',
    },
    titulo: {
      es: `Dario Amodei, jefe de Anthropic y de Claude, es la Persona del Año 2026 de Time: quién es y por qué lo busca América Latina`,
      en: `Dario Amodei, head of Anthropic and Claude, is Time's 2026 Person of the Year`,
      pt: `Dario Amodei, chefe da Anthropic e do Claude, é a Personalidade do Ano 2026 da Time`,
    },
    resumen: {
      es: `Time nombró el 10 de diciembre de 2026 a Dario Amodei, director general de Anthropic, como Persona del Año. Es el octavo líder empresarial en recibirlo solo. En Argentina, su nombre subió 1,300 % en Google en los últimos 90 días.`,
      en: `On December 10, 2026, Time named Anthropic CEO Dario Amodei its Person of the Year, the eighth business leader to receive the title alone. Searches for his name jumped 1,300% in Argentina over 90 days.`,
      pt: `Em 10 de dezembro de 2026, a Time escolheu Dario Amodei, CEO da Anthropic, como Personalidade do Ano. Ele é o oitavo líder empresarial a receber o título sozinho.`,
    },
    cuerpo: {
      es: `## Por qué lo eligió Time

La revista dice que Amodei encabeza una carrera que define una época y lo llama "un profeta de la era de la IA". Antes de él, solo siete líderes de empresas habían recibido el título en solitario, entre ellos Andy Grove, Jeff Bezos, Mark Zuckerberg y Elon Musk.

## Un año intenso para Anthropic

- **19 de noviembre:** Anthropic sale a bolsa con una valuación de 1.5 billones de dólares.
- **30 de noviembre:** Amodei anuncia una pausa de al menos seis semanas en el siguiente entrenamiento de la empresa.
- **10 de diciembre:** Claude Duet, su agente, se abre sin lista de espera en más de 150 países.
- **11 de diciembre:** Anthropic eleva su propia evaluación de riesgo por un modelo interno.

## ¿Por qué lo busca América Latina?

Según Google Trends, en Argentina las búsquedas de "Dario Amodei" subieron 1,300 % en los últimos 90 días, y "Claude Opus 5.5" crece 1,600 % en México.

## ¿Cuánto cuesta Claude en la región?

El plan Pro cuesta 20 dólares al mes, unos 396 pesos mexicanos, 116 reales o 70,050 pesos colombianos al tipo de cambio del 15 de diciembre de 2026. Se cobra en dólares con tarjeta internacional.

## Nuestro análisis

Que una revista general elija al jefe de un laboratorio de IA dice mucho de 2026: la IA dejó de ser un tema de tecnología para volverse tema de poder, economía y política. Para América Latina, el reto sigue siendo pasar de usar estas herramientas a construirlas.`,
      en: `## Why Time chose him

Time says Amodei is leading an epoch-defining race and calls him "a prophet of the AI age." Only seven business leaders had previously won the title alone, including Andy Grove, Jeff Bezos, Mark Zuckerberg and Elon Musk.

## A big year for Anthropic

- **Nov. 19:** Anthropic goes public at a US$1.5 trillion valuation.
- **Nov. 30:** Amodei announces a pause of at least six weeks on the next training run.
- **Dec. 10:** Claude Duet opens without a waitlist in 150+ countries.
- **Dec. 11:** Anthropic raises its own risk rating over an internal model.

## Why Latin America is searching for him

Google Trends shows searches for "Dario Amodei" up 1,300% in Argentina over 90 days, while "Claude Opus 5.5" is up 1,600% in Mexico.

## What Claude costs in the region

Claude Pro is US$20 a month, about MX$396, R$116 or COP 70,050 at December 15, 2026 exchange rates, billed in dollars.

## Our take

A general-interest magazine picking an AI lab chief shows that AI in 2026 became a story about power, economics and politics. For Latin America, the challenge remains moving from using these tools to building them.`,
      pt: `## Por que a Time o escolheu

A revista diz que Amodei lidera uma corrida que define uma época e o chama de "profeta da era da IA". Antes dele, só sete líderes empresariais receberam o título sozinhos, entre eles Jeff Bezos, Mark Zuckerberg e Elon Musk.

## O ano da Anthropic

- **19 de novembro:** abertura de capital com avaliação de US$ 1,5 trilhão.
- **30 de novembro:** pausa de pelo menos seis semanas no próximo treinamento.
- **10 de dezembro:** o agente Claude Duet abre sem lista de espera em mais de 150 países.

## Quanto custa o Claude no Brasil?

O plano Pro custa US$ 20 por mês, cerca de R$ 116 pelo câmbio de 15 de dezembro de 2026, cobrado em dólar no cartão internacional, com IOF.

## Nossa análise

Uma revista de interesse geral escolher o chefe de um laboratório de IA mostra que, em 2026, a IA virou assunto de poder e de economia. O desafio do Brasil é passar de usuário a criador dessas ferramentas.`,
    },
    fuentes: [
      { nombre: 'The Next Web: Time names Anthropic’s Dario Amodei its 2026 Person of the Year (10 dic 2026)', url: 'https://thenextweb.com/news/dario-amodei-time-person-of-the-year-2026' },
      { nombre: 'ABC7 News: Anthropic’s Dario Amodei named TIME’s 2026 Person of the Year', url: 'https://abc7news.com/story/anthropic-ceo-san-francisco-native-dario-amodei-named-times-2026-person-year/20142185/' },
      { nombre: 'AI Weekly: AI News December 11, 2026', url: 'https://aiweekly.co/ai-news-today/edition/2026-12-11' },
    ],
    relacionados: [{ pais: 'ar' }, { mx: true }, { pais: 'us', region: 'california', ciudad: 'san-francisco' }, { pais: 'br' }],
  },
];
