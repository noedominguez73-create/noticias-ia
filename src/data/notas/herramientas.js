// Sección Herramientas: notas publicadas el 15 de diciembre de 2026.
// Tipo de cambio usado (15 dic 2026): 19.80 MXN, 5.78 BRL y 3,502.50 COP por dólar.

export default [
  {
    id: 'anthropic-claude-duet',
    seccion: 'herramientas',
    tipo: 'NewsArticle',
    presentacion: 'comparativa',
    fecha: '2026-12-15',
    oferta: {
      nombre: 'Claude Duet',
      empresa: 'Anthropic',
      sistema: 'iOS, Android, macOS, Web',
      planes: [['Claude Pro (mensual)', 20], ['Claude Max', 100], ['Claude Ultra', 200], ['Claude Team Standard (mensual, por usuario)', 25]],
    },
    slug: {
      es: 'claude-duet-agente-de-anthropic-precio-en-pesos-y-disponibilidad',
      en: 'claude-duet-anthropic-agent-price-and-availability',
      pt: 'claude-duet-agente-da-anthropic-preco-em-reais-e-disponibilidade',
    },
    titulo: {
      es: 'Claude Duet ya está abierto: el agente de Anthropic que trabaja sin que se lo pidas, desde 396 pesos al mes',
      en: 'Claude Duet opens to everyone on paid plans: Anthropic\'s proactive work agent, from US$20 a month',
      pt: 'Claude Duet é liberado: o agente da Anthropic que trabalha sem você pedir, a partir de R$ 116 por mês',
    },
    resumen: {
      es: 'Anthropic quitó la lista de espera de Claude Duet el 10 de diciembre de 2026. El agente revisa tu correo y tu calendario, hace tareas por su cuenta y te manda un resumen cada mañana. Está en más de 150 países, incluida América Latina, para los planes Pro, Max, Ultra y Team.',
      en: 'Anthropic lifted the Claude Duet waitlist on December 10, 2026. The agent checks your email and calendar, takes on tasks on its own and sends you a morning brief. It is available in more than 150 countries, including the Americas, on Pro, Max, Ultra and Team plans.',
      pt: 'A Anthropic tirou a lista de espera do Claude Duet em 10 de dezembro de 2026. O agente confere seu e-mail e sua agenda, faz tarefas por conta própria e manda um resumo toda manhã. Está em mais de 150 países, incluindo o Brasil, nos planos Pro, Max, Ultra e Team.',
    },
    cuerpo: {
      es: `Claude Duet salió de su fase de prueba el 10 de diciembre de 2026 y ya no tiene lista de espera. Es un agente que trabaja en su propia computadora y navegador en la nube, revisa las herramientas que le conectes, como el correo y el calendario, toma tareas sin que se las pidas y te manda un resumen cada mañana. Usa por defecto el modelo Claude Opus 5.5.

## Lo que cuesta en tu moneda

Duet no se cobra aparte: entra en los planes de Claude. Conversión nuestra con el tipo de cambio del 15 de diciembre de 2026; sin IVA ni comisiones.

| Plan | US$ al mes | MXN | BRL | COP |
|---|---|---|---|---|
| Pro (mensual) | 20 | 396 | 116 | 70,050 |
| Max | 100 | 1,980 | 578 | 350,250 |
| Ultra | 200 | 3,960 | 1,156 | 700,500 |
| Team Standard (por usuario, mensual) | 25 | 495 | 145 | 87,563 |

Precios de los planes según IntuitionLabs, que cita la página oficial de precios de Claude. Duet usa los mismos límites de uso que Claude y Claude Code; las tareas complejas gastan más.

## Duet frente a Skydive

| | Claude Duet | OpenAI Skydive |
|---|---|---|
| Dónde trabaja | Su propia computadora en la nube | Tu Mac |
| Cómo empieza | Por su cuenta, revisando tus herramientas | Cuando tú le das una orden |
| Dispositivos | iOS, Android, Mac y web | Solo Mac |
| Plan más barato | US$20 al mes | US$100 al mes |

Más sobre Skydive en nuestra [nota de lanzamiento](/es/noticias/openai-lanza-skydive-precio-en-pesos-y-disponibilidad/).

## Dónde está disponible

En más de 150 países. No está aún en el Espacio Económico Europeo, Reino Unido ni Suiza. Anthropic no publica una lista de excepciones para América, así que si tu país tiene acceso a Claude, en principio tiene Duet. En los planes Team se activa solo el 17 de diciembre, salvo que el administrador lo apague.

## Cuidados antes de conectarlo

- Pide permiso antes de acciones de alto riesgo, como pagos y borrados, pero pregunta menos que en la etapa de prueba.
- Puede entrar a sitios con contraseñas guardadas en 1Password en los países elegibles.
- Si conectas el correo de tu empresa, ese correo tiene datos de clientes: en México aplica la ley de protección de datos personales del sector privado y en Brasil la LGPD.
- El anuncio está en inglés; Anthropic no publica una lista de idiomas para Duet.

## Análisis: la diferencia está en quién da el primer paso

Skydive espera a que le pidas algo; Duet se adelanta. Para un despacho contable o una agencia pequeña en América Latina, eso puede valer más que la velocidad: que alguien revise cada mañana facturas pendientes, citas y correos sin contestar. Con 396 pesos al mes es el agente más barato de los grandes laboratorios. El riesgo es el mismo de siempre: darle acceso solo a lo que necesita. Esta es nuestra lectura, no la de Anthropic.`,
      en: `Claude Duet left research preview on December 10, 2026, and no longer has a waitlist. It is an agent that works on its own cloud computer and browser, checks the tools you connect, such as email and calendar, takes on tasks without being asked and sends you a morning brief. It runs on Claude Opus 5.5 by default.

## Plans and pricing

Duet is not sold separately; it comes with Claude plans. Prices per IntuitionLabs, citing Claude's official pricing page. Taxes not included.

| Plan | US$ per month |
|---|---|
| Pro (monthly) | 20 |
| Max | 100 |
| Ultra | 200 |
| Team Standard (per user, monthly) | 25 |

Duet shares usage limits with Claude and Claude Code; complex tasks use more.

## Duet versus Skydive

| | Claude Duet | OpenAI Skydive |
|---|---|---|
| Where it works | Its own cloud computer | Your Mac |
| How it starts | On its own, by checking your tools | When you give an instruction |
| Devices | iOS, Android, Mac and web | Mac only |
| Cheapest plan | US$20 a month | US$100 a month |

More on Skydive in our [launch story](/en/news/openai-launches-skydive-price-and-availability/).

## Where it works

More than 150 countries. It is not yet available in the European Economic Area, the UK or Switzerland. Anthropic publishes no exceptions for the Americas, so if your country has Claude, it should have Duet. On Team plans it switches on automatically on December 17 unless an admin turns it off.

## Before you connect it

- It asks before high-risk actions such as payments and deletions, but asks less often than in preview.
- It can sign in with logins saved in 1Password in eligible countries.
- Connecting a work inbox means giving it customer data, which falls under privacy laws such as Mexico's private-sector data law or Brazil's LGPD.

## Our take: the difference is who moves first

Skydive waits for you; Duet gets ahead of you. For a small accounting firm or agency in Latin America, a daily check of pending invoices, meetings and unanswered email may be worth more than speed. At US$20 a month it is the cheapest agent from a major lab. The risk is the usual one: give it access only to what it needs. This is our reading, not Anthropic's.`,
      pt: `O Claude Duet saiu da fase de testes em 10 de dezembro de 2026 e não tem mais lista de espera. É um agente que trabalha no próprio computador e navegador na nuvem, confere as ferramentas que você conectar, como e-mail e agenda, assume tarefas sem você pedir e manda um resumo toda manhã. Usa por padrão o Claude Opus 5.5.

## Os planos convertidos para reais

O Duet não é cobrado à parte: vem nos planos do Claude. Conversão nossa com o câmbio de 15 de dezembro de 2026 (R$ 5,78 por dólar), sem impostos nem IOF.

| Plano | US$ por mês | R$ |
|---|---|---|
| Pro (mensal) | 20 | 116 |
| Max | 100 | 578 |
| Ultra | 200 | 1.156 |
| Team Standard (por usuário, mensal) | 25 | 145 |

Preços segundo a IntuitionLabs, que cita a página oficial do Claude. O cartão precisa aceitar compras internacionais, e o banco cobra IOF.

## Duet contra Skydive

| | Claude Duet | OpenAI Skydive |
|---|---|---|
| Onde trabalha | No próprio computador na nuvem | No seu Mac |
| Como começa | Por conta própria | Quando você pede |
| Dispositivos | iOS, Android, Mac e web | Só Mac |
| Plano mais barato | US$ 20 por mês | US$ 100 por mês |

Mais sobre o Skydive na nossa [matéria de lançamento](/pt/noticias/openai-lanca-skydive-preco-em-reais-e-disponibilidade/).

## Onde funciona

Em mais de 150 países, incluindo o Brasil. Ainda não chegou ao Espaço Econômico Europeu, Reino Unido e Suíça. Nos planos Team, liga sozinho em 17 de dezembro, a menos que o administrador desligue.

## Cuidados antes de conectar

- Pede permissão antes de ações de alto risco, como pagamentos e exclusões.
- Ao conectar o e-mail da empresa, você entrega dados de clientes: a LGPD continua valendo.
- O anúncio está em inglês; a Anthropic não publica lista de idiomas do Duet.

## Nossa análise: a diferença é quem dá o primeiro passo

O Skydive espera um pedido; o Duet se adianta. Para um escritório de contabilidade ou uma agência pequena, alguém que revise toda manhã notas fiscais pendentes, reuniões e e-mails sem resposta pode valer mais que velocidade. Esta é a nossa leitura, não a da Anthropic.`,
    },
    fuentes: [
      { nombre: 'Anthropic: Work has a new rhythm, Claude Duet sin lista de espera (10 dic 2026, fuente original)', url: 'https://claude.com/resources/articles/claude-duet-waitlist-lifted' },
      { nombre: 'Claude Changelog: Claude Duet out of research preview', url: 'https://claude.com/changelog/claude-duet-out-of-research-preview' },
      { nombre: 'AI Compass: Anthropic opens Claude Duet (10 dic 2026)', url: 'https://ashutoshai.com/ai-compass/2026/12/10/' },
      { nombre: 'IntuitionLabs: precios de los planes de Claude (actualizado 3 dic 2026)', url: 'https://intuitionlabs.ai/articles/claude-pricing-plans-api-costs' },
    ],
    relacionados: [{ mx: true }, { pais: 'br' }, { pais: 'co' }, { pais: 'ar' }, { pais: 'cl' }],
  },

  {
    id: 'google-gemini-transcribe-1',
    seccion: 'herramientas',
    tipo: 'TechArticle',
    presentacion: 'tecnica',
    fecha: '2026-12-15',
    ficha: {
      titulo: { es: 'Especificaciones', en: 'Specifications', pt: 'Especificações' },
      filas: {
        es: [['Modelos', 'Gemini Transcribe Live 1 (tiempo real) y Gemini Transcribe 1 (por lotes)'], ['Idiomas', '88 en tiempo real, 93 por lotes'], ['Audio máximo', 'Hasta 8 horas por archivo'], ['Hablantes', 'Separa hasta 8 en grabaciones de menos de 15 minutos'], ['Vocabulario propio', 'Hasta 1,000 términos por solicitud'], ['Error (WER)', '2.2 % por lotes y 2.6 % en tiempo real, según Artificial Analysis'], ['Dónde', 'Gemini API, Google AI Studio, Gemini para empresas, app de Gemini y subtítulos de YouTube'], ['Precio', 'No publicado en el anuncio']],
        en: [['Models', 'Gemini Transcribe Live 1 (real time) and Gemini Transcribe 1 (batch)'], ['Languages', '88 real time, 93 batch'], ['Max audio', 'Up to 8 hours per file'], ['Speakers', 'Separates up to 8 in recordings under 15 minutes'], ['Custom vocabulary', 'Up to 1,000 terms per request'], ['Error (WER)', '2.2% batch and 2.6% streaming, per Artificial Analysis'], ['Where', 'Gemini API, Google AI Studio, Gemini for business, Gemini app and YouTube captions'], ['Price', 'Not published in the launch post']],
        pt: [['Modelos', 'Gemini Transcribe Live 1 (tempo real) e Gemini Transcribe 1 (lotes)'], ['Idiomas', '88 em tempo real, 93 em lotes'], ['Áudio máximo', 'Até 8 horas por arquivo'], ['Falantes', 'Separa até 8 em gravações de menos de 15 minutos'], ['Vocabulário próprio', 'Até 1.000 termos por pedido'], ['Erro (WER)', '2,2% em lotes e 2,6% em tempo real, segundo a Artificial Analysis'], ['Onde', 'Gemini API, Google AI Studio, Gemini para empresas, app Gemini e legendas do YouTube'], ['Preço', 'Não divulgado no anúncio']],
      },
    },
    slug: {
      es: 'gemini-transcribe-1-google-transcripcion-de-voz-93-idiomas',
      en: 'gemini-transcribe-1-google-speech-to-text-93-languages',
      pt: 'gemini-transcribe-1-google-transcricao-de-voz-93-idiomas',
    },
    titulo: {
      es: 'Gemini Transcribe 1: Google lanza dos modelos para pasar voz a texto en 93 idiomas',
      en: 'Gemini Transcribe 1: Google launches two speech-to-text models covering 93 languages',
      pt: 'Gemini Transcribe 1: Google lança dois modelos de voz para texto em 93 idiomas',
    },
    resumen: {
      es: 'Google presentó el 10 de diciembre de 2026 Gemini Transcribe 1 y Gemini Transcribe Live 1. Transcriben grabaciones de hasta 8 horas o llamadas en tiempo real, aceptan hasta 1,000 palabras propias y tienen un error de 2.2 % según Artificial Analysis. Google no publicó el precio.',
      en: 'Google unveiled Gemini Transcribe 1 and Gemini Transcribe Live 1 on December 10, 2026. They transcribe recordings up to 8 hours or live calls, accept up to 1,000 custom terms and score a 2.2% error rate on Artificial Analysis. Google did not publish pricing.',
      pt: 'O Google apresentou em 10 de dezembro de 2026 o Gemini Transcribe 1 e o Gemini Transcribe Live 1. Eles transcrevem gravações de até 8 horas ou ligações em tempo real, aceitam até 1.000 termos próprios e têm erro de 2,2% segundo a Artificial Analysis. O Google não divulgou o preço.',
    },
    cuerpo: {
      es: `## Dos modelos, dos usos

**Gemini Transcribe Live 1** está pensado para agentes de voz y llamadas telefónicas: entrega el texto final en menos de 420 milisegundos con audio telefónico de 8 kHz, según AI Compass. **Gemini Transcribe 1** es para archivos: entrevistas, juntas o podcasts de hasta 8 horas, con la marca de tiempo de cada palabra. Google dice que es alrededor de 30 % más rápido que Gemini 3.5 Transcribe.

## ¿Entiende el español de México o el portugués de Brasil?

El anuncio habla de 93 idiomas, pero no publica la lista. Sí dice que en la prueba FLEURS, con 25 idiomas principales, 19 tienen un error menor a 5 %. No confirma cuáles. La función de vocabulario propio ayuda con nombres locales: hasta 1,000 términos, como apellidos, nombres de colonias o productos.

## Dónde ya se puede usar

Para programadores, en la Gemini API y Google AI Studio desde el 10 de diciembre. Para empresas, en Gemini para empresas. Para el público, en la app de Gemini y en los subtítulos automáticos de YouTube; en Chrome y Google Antigravity se está activando poco a poco. También se conecta con plataformas de voz como Pipecat, Agora, LiveKit y Stream.

## Usos en la región

- **Centros de llamadas** en Colombia, México o República Dominicana que atienden a Estados Unidos en dos idiomas.
- **Medios y podcasts** que necesitan subtítulos en español.
- **Juzgados y notarías** que transcriben audiencias, siempre con revisión humana.

## Análisis: sin precio no hay decisión

La ficha técnica es buena, pero para un centro de llamadas lo que define la compra es el costo por minuto, y Google no lo publicó. Recomendamos probarlo en AI Studio con audios propios, con acentos y ruido reales, antes de cambiar de proveedor. Esta es nuestra lectura, no la de Google.`,
      en: `## Two models, two jobs

**Gemini Transcribe Live 1** targets voice agents and phone calls, returning final text in under 420 milliseconds on 8 kHz telephone audio, according to AI Compass. **Gemini Transcribe 1** handles files: interviews, meetings or podcasts up to 8 hours, with per-word timestamps. Google says it is about 30% faster than Gemini 3.5 Transcribe.

## Does it handle Mexican Spanish or Brazilian Portuguese?

The launch post cites 93 languages but does not publish the list. It does say that on the FLEURS benchmark, 19 of 25 major languages scored under 5% error, without naming them. Custom vocabulary of up to 1,000 terms helps with local names, places and products.

## Where you can use it

Developers: the Gemini API and Google AI Studio since December 10. Businesses: Gemini for business. Consumers: the Gemini app and YouTube automatic captions, with Chrome and Google Antigravity rolling out. Integrations include Pipecat, Agora, LiveKit and Stream.

## Use cases in the Americas

- **Bilingual call centers** in Colombia, Mexico or the Dominican Republic serving US customers.
- **Spanish-language media and podcasts** in the US that need captions.
- **Courts and notaries** transcribing hearings, always with human review.

## Our take: no price, no decision

The spec sheet is strong, but for a call center the deciding factor is cost per minute, and Google did not publish it. Test it in AI Studio with your own recordings, real accents and real noise, before switching providers. This is our reading, not Google's.`,
      pt: `## Dois modelos, dois usos

O **Gemini Transcribe Live 1** é para agentes de voz e ligações: entrega o texto final em menos de 420 milissegundos com áudio telefônico de 8 kHz, segundo a AI Compass. O **Gemini Transcribe 1** é para arquivos: entrevistas, reuniões ou podcasts de até 8 horas, com marcação de tempo de cada palavra.

## Entende o português do Brasil?

O anúncio fala em 93 idiomas, mas não publica a lista. Diz que, no teste FLEURS, 19 de 25 idiomas principais tiveram erro abaixo de 5%, sem dizer quais. O vocabulário próprio, de até 1.000 termos, ajuda com nomes de bairros, sobrenomes e produtos.

## Onde já dá para usar

Desenvolvedores: Gemini API e Google AI Studio desde 10 de dezembro. Empresas: Gemini para empresas. Público: app Gemini e legendas automáticas do YouTube; Chrome e Google Antigravity estão recebendo aos poucos.

## Usos no Brasil

- **Centrais de atendimento** que gravam ligações e precisam de transcrição, respeitando a LGPD.
- **Veículos e podcasts** que precisam de legendas.
- **Cartórios e tribunais** que transcrevem audiências, sempre com revisão humana.

## Nossa análise: sem preço não há decisão

Para uma central de atendimento, o que define a compra é o custo por minuto, e o Google não o divulgou. Teste no AI Studio com áudios próprios, com sotaques e ruído reais, antes de trocar de fornecedor. Esta é a nossa leitura, não a do Google.`,
    },
    fuentes: [
      { nombre: 'Google: Gemini Transcribe 1 (10 dic 2026, fuente original)', url: 'https://blog.google/innovation-and-ai/models-and-research/gemini-models/gemini-transcribe-1/' },
      { nombre: 'Google DeepMind: Gemini Audio, transcripción', url: 'https://deepmind.google/models/gemini-audio/ai-transcription/' },
      { nombre: 'AI Compass: Gemini Transcribe 1 (10 dic 2026)', url: 'https://ashutoshai.com/ai-compass/2026/12/10/' },
    ],
    relacionados: [{ pais: 'co' }, { mx: true }, { pais: 'do' }, { pais: 'br' }, { pais: 'us' }],
  },

  {
    id: 'prudencia-ai-llega-a-mexico',
    seccion: 'herramientas',
    tipo: 'NewsArticle',
    presentacion: 'ficha',
    fecha: '2026-12-15',
    ficha: {
      titulo: { es: 'Prudencia.ai en datos', en: 'Prudencia.ai at a glance', pt: 'Prudencia.ai em números' },
      filas: {
        es: [['Origen', 'España'], ['Fundadores', 'Carlos Guerrero Martín (director general) y Jaume Bosch'], ['Usuarios', 'Más de 25,000 registrados y más de 1,000 clientes recurrentes'], ['Ingresos', 'Más de 500,000 euros anuales recurrentes'], ['Financiamiento', 'Sin inversionistas externos'], ['Productos', 'Prudencia Nova y Agente Prudencia (dentro de WhatsApp)'], ['En México', 'Acceso anticipado en prudencia.ai/mx'], ['Precio en México', 'No publicado']],
        en: [['Origin', 'Spain'], ['Founders', 'Carlos Guerrero Martín (CEO) and Jaume Bosch'], ['Users', '25,000+ registered, 1,000+ recurring customers'], ['Revenue', '€500,000+ annual recurring revenue'], ['Funding', 'Self-funded'], ['Products', 'Prudencia Nova and Agente Prudencia (inside WhatsApp)'], ['In Mexico', 'Early access at prudencia.ai/mx'], ['Mexico price', 'Not published']],
        pt: [['Origem', 'Espanha'], ['Fundadores', 'Carlos Guerrero Martín (CEO) e Jaume Bosch'], ['Usuários', 'Mais de 25 mil cadastrados e mais de 1.000 clientes recorrentes'], ['Receita', 'Mais de 500 mil euros anuais recorrentes'], ['Financiamento', 'Sem investidores externos'], ['Produtos', 'Prudencia Nova e Agente Prudencia (dentro do WhatsApp)'], ['No México', 'Acesso antecipado em prudencia.ai/mx'], ['Preço no México', 'Não divulgado']],
      },
    },
    slug: {
      es: 'prudencia-ai-llega-a-mexico-ia-juridica-para-abogados',
      en: 'prudencia-ai-enters-mexico-legal-ai-for-lawyers',
      pt: 'prudencia-ai-chega-ao-mexico-ia-juridica-para-advogados',
    },
    titulo: {
      es: 'Prudencia.ai llega a México: IA para abogados que redacta amparos y trabaja desde WhatsApp',
      en: 'Prudencia.ai enters Mexico: legal AI that drafts amparo filings and works inside WhatsApp',
      pt: 'Prudencia.ai chega ao México: IA jurídica que redige amparos e trabalha pelo WhatsApp',
    },
    resumen: {
      es: 'La española Prudencia.ai anunció el 15 de diciembre de 2026 su llegada a México. Promete investigación jurídica, redacción de demandas, recursos y amparos, y un agente dentro de WhatsApp. La cobertura de leyes y jurisprudencia mexicanas todavía está en construcción y no hay precios publicados.',
      en: 'Spain\'s Prudencia.ai announced its entry into Mexico on December 15, 2026. It promises legal research, drafting of lawsuits, appeals and amparo filings, plus an agent inside WhatsApp. Coverage of Mexican law and case law is still being built, and pricing has not been published.',
      pt: 'A espanhola Prudencia.ai anunciou em 15 de dezembro de 2026 sua chegada ao México. Promete pesquisa jurídica, redação de petições, recursos e amparos, e um agente dentro do WhatsApp. A cobertura de leis mexicanas ainda está em construção e não há preços publicados.',
    },
    cuerpo: {
      es: `## Qué promete en México

Según su comunicado, difundido por Infobae, Prudencia.ai trabaja para cubrir el Diario Oficial de la Federación, la Suprema Corte, el Semanario Judicial de la Federación, la Constitución, las leyes federales y estatales, y la jurisprudencia y tesis mexicanas. Las funciones planeadas son:

- Investigación jurídica e "investigación profunda".
- Redacción de demandas, recursos, amparos y contratos.
- Revisión de contratos y análisis de expedientes.
- Bases de conocimiento privadas por despacho.
- Agente Prudencia dentro de WhatsApp: maneja expedientes, recibe tareas por nota de voz y agenda.

## Lo que no está listo

La cobertura del derecho mexicano está "en proceso", según la empresa. Tampoco publicó precios, planes ni clientes mexicanos. Por ahora solo hay acceso anticipado.

## Datos y privacidad

La empresa dice que su infraestructura está alojada en Europa, cifrada, y que no usa los datos de sus clientes para entrenar modelos. Para un despacho mexicano, eso significa que los expedientes viajan fuera del país: conviene revisar el aviso de privacidad y el secreto profesional antes de subir casos reales.

## Competencia en la región

La empresa no menciona competidores. En México ya hay despachos que usan herramientas generales como ChatGPT o Claude; la diferencia que ofrece Prudencia es una base de jurisprudencia mexicana verificada, cuando esté completa.

## Análisis: WhatsApp es la verdadera puerta de entrada

Muchos abogados mexicanos ya llevan su práctica por WhatsApp: clientes, audios y fotos de expedientes. Un agente que vive ahí tiene más posibilidades de adoptarse que otra plataforma web. El punto débil es la fiabilidad: una IA jurídica que cite mal una tesis puede costar un juicio. Mientras la cobertura mexicana no esté completa, recomendamos verificar cada cita en el Semanario Judicial. Esta es nuestra lectura, no la de la empresa.`,
      en: `## What it promises in Mexico

According to its press release, carried by Infobae, Prudencia.ai is working to cover Mexico's Official Gazette (DOF), the Supreme Court, the federal judicial weekly, the Constitution, federal and state laws, and Mexican case law. Planned features:

- Legal research and "deep research."
- Drafting lawsuits, appeals, amparo filings and contracts.
- Contract review and case-file analysis.
- Private knowledge bases for each firm.
- Agente Prudencia inside WhatsApp: handles case files, takes tasks by voice note and schedules.

## What isn't ready

Coverage of Mexican law is "in progress," the company says. It has not published prices, plans or Mexican customers. For now there is only early access.

## Data and privacy

The company says its infrastructure is hosted in Europe, encrypted, and that customer data is not used to train models. For a Mexican firm, that means case files leave the country; check privacy terms and professional secrecy rules first.

## Our take: WhatsApp is the real entry point

Many Mexican lawyers already run their practice on WhatsApp: clients, voice notes and photos of filings. An agent that lives there is more likely to be adopted than another web platform. The weak spot is reliability: a legal AI that miscites a precedent can lose a case. Until Mexican coverage is complete, verify every citation. This is our reading, not the company's.`,
      pt: `## O que promete no México

Segundo comunicado divulgado pela Infobae, a espanhola Prudencia.ai trabalha para cobrir o diário oficial mexicano (DOF), a Suprema Corte, a jurisprudência e as leis federais e estaduais do México. Funções previstas: pesquisa jurídica, redação de petições, recursos, amparos e contratos, análise de processos e o Agente Prudencia dentro do WhatsApp.

## O que ainda falta

A cobertura do direito mexicano está "em andamento". A empresa não divulgou preços nem clientes mexicanos. Há apenas acesso antecipado.

## E o Brasil?

A empresa não anunciou planos para o Brasil. No mercado brasileiro já existem lawtechs locais de IA jurídica; a expansão da Prudencia pelo México mostra que empresas espanholas veem a América Latina como mercado natural para IA em espanhol, enquanto o português ainda fica de fora.

## Dados e privacidade

A infraestrutura fica na Europa, cifrada, e a empresa diz que não usa dados de clientes para treinar modelos.

## Nossa análise: o WhatsApp é a porta de entrada

Advogados latino-americanos já trabalham pelo WhatsApp. Um agente que vive ali tem mais chance de ser adotado do que outra plataforma web. O ponto fraco é a confiabilidade: uma IA que cita mal uma decisão pode custar um processo. Esta é a nossa leitura, não a da empresa.`,
    },
    fuentes: [
      { nombre: 'Infobae (comunicado de la empresa): Prudencia.ai llega a México (15 dic 2026)', url: 'https://www.infobae.com/america/agencias/2026/12/15/prudenciaai-llega-a-mexico-con-su-plataforma-de-inteligencia-artificial-juridica-para-abogados-y-despachos/' },
      { nombre: 'Revista Corporate: réplica del comunicado', url: 'https://www.revistacorporate.com/260707/prudencia-ai-llega-a-mexico-con-su-plataforma-de-inteligencia-artificial-juridica-para-abogados-y-despachos' },
    ],
    relacionados: [{ mx: true }, { mx: true, estado: 'ciudad-de-mexico' }, { mx: true, estado: 'nuevo-leon' }, { mx: true, estado: 'jalisco' }],
  },

  {
    id: 'zapier-zaps-creados-por-agentes',
    seccion: 'herramientas',
    tipo: 'TechArticle',
    presentacion: 'guia',
    fecha: '2026-12-15',
    ficha: {
      titulo: { es: 'Antes de empezar', en: 'Before you start', pt: 'Antes de começar' },
      filas: {
        es: [['Qué necesitas', 'Una cuenta de Zapier (gratis o de pago) y un agente como Claude, ChatGPT o Cursor'], ['Costo', 'Plan gratis; prueba de Pro hasta el 31 de diciembre de 2026'], ['Llamadas por MCP', 'Gratis hasta el 5 de enero de 2027; después, 1 tarea cada una'], ['Tiempo', 'Unos minutos por automatización']],
        en: [['You need', 'A Zapier account (free or paid) and an agent such as Claude, ChatGPT or Cursor'], ['Cost', 'Free plan; Pro trial through December 31, 2026'], ['MCP calls', 'Free through January 5, 2027; then 1 task each'], ['Time', 'A few minutes per automation']],
        pt: [['Você precisa de', 'Uma conta Zapier (grátis ou paga) e um agente como Claude, ChatGPT ou Cursor'], ['Custo', 'Plano grátis; teste do Pro até 31 de dezembro de 2026'], ['Chamadas por MCP', 'Grátis até 5 de janeiro de 2027; depois, 1 tarefa cada'], ['Tempo', 'Alguns minutos por automação']],
      },
    },
    slug: {
      es: 'zapier-como-crear-automatizaciones-desde-tu-agente-de-ia',
      en: 'zapier-how-to-build-zaps-from-your-ai-agent',
      pt: 'zapier-como-criar-automacoes-a-partir-do-seu-agente-de-ia',
    },
    titulo: {
      es: 'Zapier ahora deja que tu agente de IA arme las automatizaciones: cómo probarlo gratis',
      en: 'Zapier now lets your AI agent build automations: how to try it free',
      pt: 'Zapier agora deixa seu agente de IA montar as automações: como testar de graça',
    },
    resumen: {
      es: 'Desde el 1 de diciembre de 2026, Claude, ChatGPT o Cursor pueden crear y publicar automatizaciones de Zapier con solo describirlas. Funciona en cuentas gratis y de pago, y las cuentas gratis tienen prueba de Pro hasta el 31 de diciembre.',
      en: 'Since December 1, 2026, Claude, ChatGPT or Cursor can build and deploy Zapier automations just by describing them. It works on free and paid accounts, and free accounts get a Pro trial through December 31.',
      pt: 'Desde 1º de dezembro de 2026, Claude, ChatGPT ou Cursor podem criar e publicar automações do Zapier só com uma descrição. Funciona em contas grátis e pagas, e as grátis ganham teste do Pro até 31 de dezembro.',
    },
    cuerpo: {
      es: `El 1 de diciembre de 2026, el director de Zapier, Wade Foster, presentó "la siguiente generación de Zaps". La idea: le describes a tu agente de IA lo que quieres automatizar y él construye el Zap y lo deja funcionando en Zapier. La IA solo se usa en los pasos que requieren criterio; el resto corre como código fijo.

## Cómo probarlo

1. Entra a tu cuenta de Zapier o crea una gratis. Las cuentas gratis tienen prueba de Pro hasta el 31 de diciembre de 2026.
2. Conecta Zapier a tu agente (Claude, ChatGPT o Cursor) mediante Zapier MCP.
3. Descríbele en una frase la tarea que repites, por ejemplo: "cada vez que llegue un pedido a mi tienda, avísame por Slack y agrégalo a mi hoja de cálculo".
4. Revisa el Zap que propone el agente antes de publicarlo.
5. Publícalo. Si después falla, Zapier intenta repararlo, pero te pregunta antes de cambios riesgosos o de los que no está seguro.

## Lo que hay que saber

- Tus Zaps actuales siguen funcionando; no hay migración obligatoria.
- Zapier puede convertir pasos de IA que siempre dan el mismo resultado en pasos normales, que son más baratos.
- Según un estudio de Zapier con 2,944 flujos, los flujos manejados por IA cuestan unas 2.1 veces más que el Zap equivalente.
- El anuncio no dice en qué idiomas. Como es tu agente quien interpreta la instrucción, en principio puedes escribirle en español, pero revisa el resultado.

## Para una pyme latinoamericana

Zapier se conecta con más de 10,000 aplicaciones, entre ellas muchas que usan las pymes de la región, como Google Sheets, Gmail o Shopify. El costo depende del plan; los planes de pago se cobran en dólares, así que necesitas tarjeta que acepte cargos internacionales.

## Análisis: describe, pero revisa

Lo valioso no es que el agente arme el Zap, sino que deje de hacer falta saber cómo funciona Zapier. El riesgo es publicar automatizaciones que nadie entiende. Nuestra recomendación: pídele al agente que explique cada paso antes de publicarlo, y empieza con tareas donde un error no cueste dinero. Esta es nuestra lectura, no la de Zapier.`,
      en: `On December 1, 2026, Zapier CEO Wade Foster unveiled "the next generation of Zaps." You describe what you want automated to your AI agent, and it builds the Zap and deploys it on Zapier. AI is used only where a step needs judgment; everything else runs as fixed code.

## How to try it

1. Sign in to Zapier or create a free account. Free accounts get a Pro trial through December 31, 2026.
2. Connect Zapier to your agent (Claude, ChatGPT or Cursor) through Zapier MCP.
3. Describe a task you repeat, for example: "every time an order hits my store, ping me on Slack and add it to my spreadsheet."
4. Review the Zap the agent proposes before deploying it.
5. Deploy it. If it breaks later, Zapier tries to fix it but asks before risky or low-confidence changes.

## Worth knowing

- Existing Zaps keep running; there is no forced migration.
- Zapier can turn AI steps that always behave the same into regular, cheaper steps.
- According to a Zapier study of 2,944 workflows, AI-driven workflows cost about 2.1 times more than the equivalent Zap.

## For small businesses in Latin America

Zapier connects to more than 10,000 apps, including tools common among the region's small businesses, such as Google Sheets, Gmail and Shopify. Paid plans are billed in US dollars, so you need a card that accepts international charges.

## Our take: describe it, then check it

The real value is that you no longer need to know how Zapier works. The risk is deploying automations nobody understands. Ask the agent to explain each step before deploying, and start with tasks where a mistake doesn't cost money. This is our reading, not Zapier's.`,
      pt: `Em 1º de dezembro de 2026, o CEO da Zapier, Wade Foster, apresentou "a próxima geração de Zaps". Você descreve ao seu agente de IA o que quer automatizar e ele monta o Zap e o coloca para rodar no Zapier. A IA só entra nos passos que exigem julgamento; o resto roda como código fixo.

## Como testar

1. Entre na sua conta Zapier ou crie uma grátis. Contas grátis têm teste do Pro até 31 de dezembro de 2026.
2. Conecte o Zapier ao seu agente (Claude, ChatGPT ou Cursor) pelo Zapier MCP.
3. Descreva uma tarefa repetitiva, por exemplo: "sempre que entrar um pedido na loja, me avise no Slack e coloque na planilha".
4. Revise o Zap proposto antes de publicar.
5. Publique. Se quebrar depois, o Zapier tenta consertar, mas pergunta antes de mudanças arriscadas.

## Bom saber

- Seus Zaps atuais continuam funcionando.
- Segundo um estudo da Zapier com 2.944 fluxos, fluxos conduzidos por IA custam cerca de 2,1 vezes mais que o Zap equivalente.
- Planos pagos são cobrados em dólar: o cartão precisa aceitar compras internacionais e há IOF.

## Nossa análise: descreva, mas revise

O valor está em não precisar mais saber como o Zapier funciona. O risco é publicar automações que ninguém entende. Peça ao agente que explique cada passo e comece por tarefas em que um erro não custe dinheiro. Esta é a nossa leitura, não a da Zapier.`,
    },
    fuentes: [
      { nombre: 'Zapier: Agent-built Zaps, por Wade Foster (1 dic 2026, fuente original)', url: 'https://zapier.com/blog/agent-built-zaps' },
      { nombre: 'UC Strategies: New AI Tools in December 2026', url: 'https://ucstrategies.com/news/new-ai-tools-december-2026/' },
    ],
    relacionados: [{ mx: true }, { pais: 'co' }, { pais: 'br' }, { pais: 'pe' }],
  },

  {
    id: 'notion-notetaker',
    seccion: 'herramientas',
    tipo: 'NewsArticle',
    presentacion: 'explicador',
    fecha: '2026-12-15',
    temas: ['Notion', 'Transcripción de reuniones', 'Productividad con IA'],
    sabemos: {
      es: ['Notion lanzó Notion Notetaker el 1 de diciembre de 2026.', 'Transcribe llamadas o grabaciones propias y entrega un resumen con pendientes.', 'Funciona con cualquier herramienta de videollamadas y puede arrancar desde el calendario.', 'Los administradores controlan dónde se guardan las notas, cómo se avisa a los participantes y cuánto tiempo se conservan.'],
      en: ['Notion launched Notion Notetaker on December 1, 2026.', 'It transcribes calls or your own recordings and returns a summary with action items.', 'It works with any video-calling tool and can start from your calendar.', 'Admins control where notes are saved, how participants are notified and how long transcripts are kept.'],
      pt: ['O Notion lançou o Notion Notetaker em 1º de dezembro de 2026.', 'Ele transcreve chamadas ou gravações próprias e entrega um resumo com pendências.', 'Funciona com qualquer ferramenta de videochamada e pode começar pela agenda.', 'Administradores controlam onde as notas ficam, como os participantes são avisados e por quanto tempo as transcrições são guardadas.'],
    },
    noSabemos: {
      es: ['En qué idiomas transcribe: la página de Notion no lo dice.', 'Su precio exacto: Notion no lo publica en el anuncio; un recopilatorio lo ubica en el plan Business, de US$20 por usuario al mes.'],
      en: ['Which languages it transcribes: Notion\'s page does not say.', 'Its exact price: Notion\'s release note does not say; one roundup places it on the Business plan, at US$20 per user a month.'],
      pt: ['Em que idiomas transcreve: a página do Notion não diz.', 'O preço exato: o anúncio não informa; um levantamento o coloca no plano Business, de US$ 20 por usuário ao mês.'],
    },
    slug: {
      es: 'notion-notetaker-transcribe-tus-juntas-lo-que-sabemos',
      en: 'notion-notetaker-meeting-transcription-what-we-know',
      pt: 'notion-notetaker-transcricao-de-reunioes-o-que-sabemos',
    },
    titulo: {
      es: 'Notion Notetaker: el nuevo transcriptor de juntas de Notion, lo que se sabe y lo que falta',
      en: 'Notion Notetaker: Notion\'s new meeting transcriber, what we know and what we don\'t',
      pt: 'Notion Notetaker: o novo transcritor de reuniões do Notion, o que se sabe e o que falta',
    },
    resumen: {
      es: 'Notion lanzó el 1 de diciembre de 2026 su propio tomador de notas con IA: transcribe juntas de cualquier plataforma y las convierte en resúmenes, planes o correos de seguimiento. No dice en qué idiomas funciona ni publicó un precio en su anuncio.',
      en: 'Notion launched its own AI notetaker on December 1, 2026: it transcribes meetings on any platform and turns them into summaries, project plans or follow-up emails. It has not said which languages it supports or published a price in its release note.',
      pt: 'O Notion lançou em 1º de dezembro de 2026 seu próprio anotador com IA: transcreve reuniões de qualquer plataforma e as transforma em resumos, planos ou e-mails de acompanhamento. Não informou idiomas nem preço no anúncio.',
    },
    cuerpo: {
      es: `## Qué hace con una junta

Después de la llamada, la nota se puede convertir en un documento compartido, en un plan de proyecto con responsables y fechas, o en un correo de seguimiento redactado con tu estilo. Los agentes de IA conectados a Notion pueden usar esas transcripciones como contexto.

## Zoom, Meet y los demás

Notion dice que funciona con todas las herramientas de videollamada, y recomienda su app de escritorio. La identificación de quién habla solo funciona en Zoom y Google Meet; en Meet necesita una extensión de Chrome.

## El aviso a los demás participantes

Notion deja que el administrador defina cómo se avisa que la junta se está grabando. Es importante: en México y en Brasil, grabar a alguien y procesar su voz con IA es tratar datos personales, y lo prudente es avisar siempre al inicio de la llamada.

## Frente a lo que ya usa la región

Muchas empresas latinoamericanas ya usan los transcriptores integrados de Zoom, Google Meet o Microsoft Teams, o herramientas como Otter y Fireflies. La ventaja de Notion es que la nota cae directo donde el equipo ya organiza su trabajo.

## Análisis: primero el idioma, después todo lo demás

Para un equipo en Monterrey, Bogotá o São Paulo, la pregunta clave no es la integración sino si entiende juntas en español o portugués, con acentos y cambios de idioma a media frase. Notion no lo aclara. Antes de pagar, prueba con una junta real y compara contra el transcriptor que ya tienes. Esta es nuestra lectura, no la de Notion.`,
      en: `## What it does with a meeting

After the call, the note can become a shared doc, a project plan with owners and dates, or a follow-up email drafted in your voice. AI agents connected to Notion can use those transcripts as context.

## Zoom, Meet and the rest

Notion says it works with every video-calling tool and recommends its desktop app. Speaker labels only work in Zoom and Google Meet; Meet needs a Chrome extension.

## Telling the other participants

Admins decide how participants are told the meeting is being recorded. That matters: in Mexico and Brazil, recording someone and processing their voice with AI counts as handling personal data, so announce it at the start of every call.

## Versus what teams already use

Many Latin American companies already rely on the built-in transcribers in Zoom, Google Meet or Microsoft Teams, or tools like Otter and Fireflies. Notion's edge is that the note lands where the team already organizes its work.

## Our take: language first, everything else second

For a team in Monterrey, Bogotá or São Paulo, the key question is whether it handles Spanish or Portuguese meetings, with accents and mid-sentence code-switching. Notion doesn't say. Test it with a real meeting against your current tool before paying. This is our reading, not Notion's.`,
      pt: `## O que faz com uma reunião

Depois da chamada, a nota pode virar um documento compartilhado, um plano de projeto com responsáveis e datas ou um e-mail de acompanhamento no seu estilo. Agentes de IA conectados ao Notion podem usar essas transcrições como contexto.

## Zoom, Meet e os demais

O Notion diz que funciona com todas as ferramentas de videochamada e recomenda o app de desktop. A identificação de quem fala só funciona no Zoom e no Google Meet; no Meet precisa de extensão do Chrome.

## Avisar os participantes

O administrador define como os participantes são avisados da gravação. Pela LGPD, gravar alguém e processar a voz com IA é tratamento de dados pessoais: avise sempre no início da chamada.

## Nossa análise: primeiro o idioma

Para uma equipe em São Paulo ou Belo Horizonte, a pergunta-chave é se entende reuniões em português, com sotaques e mistura de idiomas. O Notion não esclarece. Teste com uma reunião real antes de pagar. Esta é a nossa leitura, não a do Notion.`,
    },
    fuentes: [
      { nombre: 'Notion: notas de la versión del 1 de diciembre de 2026 (fuente original)', url: 'https://www.notion.com/releases/2026-12-01' },
      { nombre: 'UC Strategies: New AI Tools in December 2026', url: 'https://ucstrategies.com/news/new-ai-tools-december-2026/' },
    ],
    relacionados: [{ mx: true, estado: 'nuevo-leon' }, { pais: 'co' }, { pais: 'br' }, { pais: 'ar' }],
  },

  {
    id: 'black-forest-labs-flux-3-1',
    seccion: 'herramientas',
    tipo: 'NewsArticle',
    presentacion: 'cronica',
    fecha: '2026-12-15',
    slug: {
      es: 'flux-3-1-image-black-forest-labs-precio-en-pesos',
      en: 'flux-3-1-image-black-forest-labs-price-and-features',
      pt: 'flux-3-1-image-black-forest-labs-preco-em-reais',
    },
    titulo: {
      es: 'FLUX 3.1 Image: imágenes en 4K en unos segundos por menos de 60 centavos de peso',
      en: 'FLUX 3.1 Image: 4K images in seconds for under two cents',
      pt: 'FLUX 3.1 Image: imagens em 4K em segundos por menos de 20 centavos de real',
    },
    resumen: {
      es: 'Black Forest Labs lanzó el 3 de diciembre de 2026 FLUX 3.1 Image, que genera o edita una imagen en unos 3 segundos y llega a 4K. Cuesta desde US$0.015 por imagen de 1 megapíxel, unos 30 centavos de peso, y puede traducir el texto dentro de una imagen.',
      en: 'Black Forest Labs launched FLUX 3.1 Image on December 3, 2026. It generates or edits an image in about 3 seconds, goes up to 4K and costs from US$0.015 per 1-megapixel image. It can also translate text inside an image.',
      pt: 'A Black Forest Labs lançou em 3 de dezembro de 2026 o FLUX 3.1 Image, que gera ou edita uma imagem em cerca de 3 segundos e chega a 4K. Custa a partir de US$ 0,015 por imagem de 1 megapixel, uns 9 centavos de real, e pode traduzir o texto dentro de uma imagem.',
    },
    cuerpo: {
      es: `El 3 de diciembre de 2026, la alemana Black Forest Labs presentó **FLUX 3.1 Image** y lo llamó "el modelo de imagen de frontera más rápido del mundo". Asegura que su calidad supera a Nano Banana 2.1 de Google y que en las clasificaciones independientes subió 14 lugares frente a FLUX 3.

## Qué cambia frente a la versión anterior

- Genera o edita una imagen de 1 megapíxel en unos 3 segundos, y una de 4K (16 megapíxeles) en menos de 15 segundos según el texto del anuncio; su propia gráfica marca entre 13 y 20.5 segundos.
- Edición con máscara: pintas una zona y solo esa cambia.
- Colores exactos por código hexadecimal y ubicación por recuadros.
- Varias imágenes de referencia para mantener igual a una persona o un producto.
- Cambia el clima, la estación, la luz o hacia dónde mira una persona.
- Cambia, agrega o traduce texto dentro de la imagen, respetando la tipografía original.

## Precio por imagen en pesos y reales

| Modo | US$ por imagen (1 MP) | MXN | BRL | COP |
|---|---|---|---|---|
| Rápido | 0.015 | 0.30 | 0.09 | 53 |
| Calidad | 0.030 | 0.59 | 0.17 | 105 |

Conversión nuestra al tipo de cambio del 15 de diciembre de 2026. Las imágenes de referencia están incluidas en el precio.

## Dónde usarlo

En Image Studio, la aplicación de Black Forest Labs, y en su API. Las empresas pueden licenciar los pesos del modelo y ajustarlo con sus propios datos; los términos comerciales están en páginas aparte que el anuncio enlaza.

## ¿Escribe bien en español?

El anuncio muestra cómo traduce un letrero del francés al inglés, pero no publica la lista de idiomas que maneja. Si vas a hacer publicidad con acentos y la letra ñ, pruébalo antes.

## Análisis: el catálogo de una tienda en línea, a centavos

Para una tienda en línea mexicana o colombiana, poder cambiar el fondo, la luz o el texto de cientos de fotos de producto a 30 centavos de peso cada una cambia las cuentas frente a una sesión de fotos. La edición con máscara y las referencias múltiples son lo que lo hace útil para catálogos, porque el producto no cambia. Ojo con la marca: una imagen editada con IA que exagere el producto puede chocar con la Profeco en México o con el Código de Defensa del Consumidor en Brasil. Esta es nuestra lectura, no la de Black Forest Labs.`,
      en: `On December 3, 2026, Germany's Black Forest Labs released **FLUX 3.1 Image**, calling it "the fastest frontier image model in the world." It says quality beats Google's Nano Banana 2.1 and that it climbed 14 places over FLUX 3 in independent rankings.

## What's new

- Generates or edits a 1-megapixel image in about 3 seconds; 4K (16 MP) in under 15 seconds per the text, with the company's own chart showing 13 to 20.5 seconds.
- Mask editing: paint an area and only that area changes.
- Exact colors by hex code and placement by bounding boxes.
- Multiple reference images to keep a person or product consistent.
- Changes weather, season, lighting or where a person is looking.
- Changes, adds or translates text in the image while matching the original font.

## Per-image pricing

| Mode | US$ per image (1 MP) |
|---|---|
| Fast | 0.015 |
| Quality | 0.030 |

Reference images are included.

## Where to use it

In Image Studio, Black Forest Labs' app, and through its API. Companies can license the weights and fine-tune on their own data; commercial terms are on separate linked pages.

## Spanish and Portuguese text

The launch shows a French sign translated into English but publishes no list of supported languages. Test accents and the letter ñ before using it for ads aimed at Latin America.

## Our take: an online store's catalog for pennies

For an online store in Mexico or Colombia, changing backgrounds, lighting or text across hundreds of product photos at about 1.5 cents each changes the math versus a photo shoot. Mask editing and multi-reference consistency matter because the product stays the same. Watch for advertising rules: an AI-edited image that exaggerates a product can run into consumer protection agencies. This is our reading, not Black Forest Labs'.`,
      pt: `Em 3 de dezembro de 2026, a alemã Black Forest Labs lançou o **FLUX 3.1 Image** e o chamou de "o modelo de imagem de fronteira mais rápido do mundo". Diz que a qualidade supera o Nano Banana 2.1 do Google.

## O que muda

- Gera ou edita uma imagem de 1 megapixel em cerca de 3 segundos e chega a 4K (16 megapixels).
- Edição com máscara: você pinta uma área e só ela muda.
- Cores exatas por código hexadecimal.
- Várias imagens de referência para manter a mesma pessoa ou produto.
- Muda clima, estação, luz e direção do olhar.
- Troca, adiciona ou traduz texto na imagem, mantendo a fonte original.

## Preço por imagem em reais

| Modo | US$ por imagem (1 MP) | R$ |
|---|---|---|
| Rápido | 0,015 | 0,09 |
| Qualidade | 0,030 | 0,17 |

Conversão nossa ao câmbio de 15 de dezembro de 2026 (R$ 5,78 por dólar), sem IOF.

## Onde usar

No Image Studio, app da Black Forest Labs, e pela API. Empresas podem licenciar os pesos do modelo e ajustá-lo com dados próprios.

## Escreve bem em português?

O anúncio mostra a tradução de uma placa do francês para o inglês, mas não lista os idiomas. Teste acentos, cedilha e til antes de usar em publicidade.

## Nossa análise: catálogo de e-commerce a centavos

Para uma loja virtual brasileira, trocar fundo, luz ou texto de centenas de fotos de produto por 9 centavos cada muda a conta frente a um ensaio fotográfico. Cuidado com a propaganda: imagem editada que exagere o produto pode esbarrar no Código de Defesa do Consumidor. Esta é a nossa leitura, não a da Black Forest Labs.`,
    },
    fuentes: [
      { nombre: 'Black Forest Labs: FLUX 3.1 Image (3 dic 2026, fuente original)', url: 'https://bfl.ai/blog/flux-3-1' },
      { nombre: 'Befun: Lanzamientos de IA, los 5 mejores (diciembre 2026)', url: 'https://www.befunoficial.com/post/lanzamientos-ia-flux-3-1-gemini-4-live-mistral-diciembre-2026' },
    ],
    relacionados: [{ mx: true }, { pais: 'co' }, { pais: 'br' }, { pais: 'cl' }],
  },
];
