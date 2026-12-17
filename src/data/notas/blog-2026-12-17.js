// Sección Blog: tanda del 17 de diciembre de 2026 (temas aprobados por noe).
// Precios locales tomados de las fuentes citadas (no convertidos), salvo donde se indica el tipo de cambio del 15 dic 2026: 19.80 MXN, 5.78 BRL y 3,502.50 COP por dólar.

export default [
  {
    id: 'galileo-junta-chats-de-ia',
    seccion: 'blog',
    tipo: 'BlogPosting',
    presentacion: 'bitacora',
    fecha: '2026-12-17',
    temas: ['Galileo', 'Joe Belfiore', 'ChatGPT', 'Claude', 'Gemini', 'Copilot'],
    slug: {
      es: 'galileo-la-app-que-junta-tus-chats-de-chatgpt-claude-gemini-y-copilot',
      en: 'galileo-the-app-that-gathers-your-chatgpt-claude-gemini-and-copilot-chats',
      pt: 'galileo-o-app-que-junta-suas-conversas-do-chatgpt-claude-gemini-e-copilot',
    },
    titulo: {
      es: `Galileo, la app que junta en un solo lugar tus chats de ChatGPT, Claude, Gemini y Copilot: qué promete y qué revisar antes`,
      en: `Galileo, the app that gathers your ChatGPT, Claude, Gemini and Copilot chats in one place`,
      pt: `Galileo, o app que junta suas conversas do ChatGPT, Claude, Gemini e Copilot num só lugar`,
    },
    resumen: {
      es: `Joe Belfiore, exdirectivo de Microsoft, lanzó en beta pública Galileo, una app para Windows y Mac que importa tus conversaciones de ChatGPT, Claude, Gemini y Copilot y las ordena en páginas por tema. La revisamos con las fuentes disponibles y te decimos qué preguntar antes de subirle tus chats.`,
      en: `Former Microsoft executive Joe Belfiore launched Galileo in public beta, a Windows and Mac app that imports ChatGPT, Claude, Gemini and Copilot conversations and organizes them into topic pages.`,
      pt: `Joe Belfiore, ex-executivo da Microsoft, lançou em beta pública o Galileo, app para Windows e Mac que importa conversas do ChatGPT, Claude, Gemini e Copilot e as organiza por tema.`,
    },
    cuerpo: {
      es: `Si eres como nosotros, usas más de una IA: ChatGPT para una cosa, Claude para otra, Gemini porque viene en el teléfono. El problema llega cuando quieres encontrar aquella respuesta buena de hace tres semanas y no recuerdas en qué app estaba. Esa es la idea detrás de Galileo.

## Qué hace

Según lo publicado el 15 de diciembre de 2026, Galileo importa tus chats de ChatGPT, Claude, Gemini y Copilot, los agrupa por tema y arma "páginas de conocimiento" editables con los datos clave de cada tema. También puedes marcar, fijar, resaltar, tachar y compartir conversaciones. La hicieron Joe Belfiore, quien fue directivo de Microsoft, y su hijo Alexander. Belfiore la llama un "proyecto de ciencia".

## Dónde funciona

En Windows y Mac, con una app de compañía para iOS y Android. La importación es manual: no se sincroniza sola con tus cuentas.

## Cuánto cuesta

No hay suscripción descrita. El uso básico de IA dura unas dos o tres semanas; después, quien la use mucho tiene que poner su propia clave de API, lo que implica pagar en dólares a OpenAI, Anthropic o Google.

## Lo que hay que revisar antes

Las fuentes no explican cómo guarda Galileo tus datos. Antes de subir tus chats, revisa en su política de privacidad dónde se almacenan, si se usan para entrenar modelos y cómo se borran. En México, la ley de datos personales te da derecho a pedir que eliminen tu información; en Brasil, la LGPD. Si en tus chats hay datos de clientes o de tu trabajo, mejor no subirlos.

## ¿Funciona en español?

Las fuentes no lo dicen. Como importa tus propios chats, el texto en español se conserva; lo que no sabemos es si los resúmenes y páginas que genera salen bien en español.

## Nuestra conclusión

La idea resuelve un problema real para quien usa varias IA. Al ser beta y sin claridad sobre privacidad, la probaríamos solo con chats que no tengan información sensible.`,
      en: `Many of us use more than one AI. The pain comes when you need that great answer from three weeks ago and cannot remember which app had it. That is Galileo's pitch.

## What it does

Per December 15, 2026, coverage, Galileo imports ChatGPT, Claude, Gemini and Copilot chats, groups them by topic and builds editable "knowledge pages." You can bookmark, pin, highlight, strike through and share chats. Joe Belfiore and his son Alexander built it; Belfiore calls it a "science project."

## Platforms and price

Windows and Mac, with an iOS and Android companion. Imports are manual. Basic AI usage lasts about two to three weeks; heavy users then bring their own API key.

## Check before uploading

Sources do not describe data handling. Read the privacy policy on storage, training and deletion, and avoid uploading chats with client or work data.`,
      pt: `Quem usa várias IAs sabe: achar aquela resposta boa de semanas atrás é difícil. É o que o Galileo promete resolver.

## O que faz

Importa conversas do ChatGPT, Claude, Gemini e Copilot, agrupa por tema e cria "páginas de conhecimento" editáveis. Foi criado por Joe Belfiore, ex-Microsoft, e seu filho Alexander.

## Onde e quanto

Windows e Mac, com app complementar para iOS e Android. Depois de duas ou três semanas, quem usa muito precisa da própria chave de API.

## Antes de usar

As fontes não explicam como os dados são tratados. Pela LGPD, você pode pedir a exclusão dos seus dados; evite subir conversas com informações de clientes.`,
    },
    fuentes: [
      { nombre: 'ExplainX: Galileo Beta, Belfiore’s app organizes ChatGPT, Claude, Gemini chats (15 dic 2026)', url: 'https://explainx.ai/blog/joe-belfiore-galileo-ai-chat-app-beta-import-chatgpt-claude-gemini-knowledge-pages-december-2026' },
      { nombre: 'FourWeekMBA: Ex-Microsoft Exec Launches Galileo, Imports 4 AI Chat Apps', url: 'https://fourweekmba.com/ai-ex-microsoft-exec-launches-galileo-imports-4-ai-chat-apps/' },
      { nombre: 'Toolwise: New App Galileo Aims to Unify Scattered AI Chats', url: 'https://toolwise.ai/news/galileo-ai-app-unifies-scattered-chatbot-history' },
    ],
    relacionados: [{ mx: true }, { pais: 'br' }, { pais: 'co' }, { pais: 'us' }],
  },

  {
    id: 'chatgpt-o-gemini-precios-diciembre-2026',
    seccion: 'blog',
    tipo: 'BlogPosting',
    presentacion: 'comparativa',
    fecha: '2026-12-17',
    temas: ['ChatGPT', 'Gemini', 'Precios', 'México', 'Colombia'],
    slug: {
      es: 'chatgpt-o-gemini-cual-conviene-en-diciembre-2026-precios-en-pesos',
      en: 'chatgpt-or-gemini-which-to-choose-in-december-2026-latin-america-prices',
      pt: 'chatgpt-ou-gemini-qual-vale-mais-em-dezembro-de-2026-precos',
    },
    titulo: {
      es: `¿ChatGPT o Gemini? Cuál conviene en diciembre de 2026, con precios en pesos mexicanos y colombianos`,
      en: `ChatGPT or Gemini? Which to choose in December 2026, with Mexican and Colombian prices`,
      pt: `ChatGPT ou Gemini? Qual vale mais em dezembro de 2026`,
    },
    resumen: {
      es: `"¿Qué es mejor, ChatGPT o Gemini?" es de las preguntas más buscadas en México. En pesos: ChatGPT Go cuesta 110 al mes y Plus 399; Google AI Plus 99 y Google AI Pro 395. La respuesta depende de para qué lo usas y de si ya pagas Google One.`,
      en: `"ChatGPT or Gemini?" is among Mexico's top AI searches. In pesos: ChatGPT Go is MX$110 a month and Plus MX$399; Google AI Plus MX$99 and Google AI Pro MX$395. The answer depends on how you use it.`,
      pt: `"ChatGPT ou Gemini?" é uma das dúvidas mais buscadas. No México, o ChatGPT Plus custa 399 pesos e o Google AI Pro, 395. A escolha depende do uso.`,
    },
    cuerpo: {
      es: `## Precios al mes en México y Colombia

| Plan | México | Colombia | Qué incluye, en corto |
|---|---|---|---|
| ChatGPT Go | 110 pesos (129 en iPhone) | No publicado en la fuente | Más uso que el gratis |
| ChatGPT Plus | 399 pesos | 99,900 pesos, antes de impuestos | Modelos más potentes, Codex, dots |
| ChatGPT Pro | 1,700, 3,999 u 8,500 pesos | No publicado | Para uso intensivo |
| Google AI Plus | 99 pesos, con 400 GB | No publicado | Doble de límites de Gemini y Gemini en Gmail |
| Google AI Pro | 395 pesos, con 5 TB | 79,000 pesos | Cuatro veces los límites, Deep Research, Gemini en Docs |
| Google AI Ultra | Desde 1,999 pesos | No publicado | Límites mucho mayores |

Precios de ChatGPT revisados el 8 de diciembre de 2026; de Google, el 6 de noviembre de 2026. Pueden cambiar.

## Elige ChatGPT si...

- Quieres agentes que trabajan solos, como los "dots", que ya pueden tener su propio correo en Pro y Business.
- Programas y quieres usar Codex dentro del mismo plan: desde el 14 de diciembre, Plus comparte una sola bolsa de uso entre ChatGPT y Codex.

## Elige Gemini si...

- Ya pagas almacenamiento de Google: Google AI Plus cuesta casi lo mismo que guardar fotos y suma Gemini en Gmail.
- Vives en Gmail, Docs y Drive.
- Quieres hacer imágenes: Nano Banana 3, el nuevo modelo de imágenes de Google, está en la app de Gemini.

## ¿Y gratis?

Los dos tienen plan gratis. Desde el 9 de octubre, los usuarios gratis de Gemini usan el modelo Flash-Lite. Si solo haces preguntas de vez en cuando, el plan gratis de cualquiera alcanza.

## Nuestra recomendación

Para la mayoría de las personas en México, el mejor punto de partida es probar los planes gratis una semana y, si te quedas corto, ir a ChatGPT Go (110 pesos) o Google AI Plus (99 pesos) antes de pagar 400. La diferencia entre los planes de casi 400 pesos está más en el ecosistema que usas que en la "inteligencia".`,
      en: `## Monthly prices in Mexico and Colombia

| Plan | Mexico | Colombia | In short |
|---|---|---|---|
| ChatGPT Go | MX$110 (MX$129 on iPhone) | Not listed | More usage than free |
| ChatGPT Plus | MX$399 | COP 99,900 before tax | Stronger models, Codex, dots |
| ChatGPT Pro | MX$1,700, 3,999 or 8,500 | Not listed | Heavy use |
| Google AI Plus | MX$99 with 400 GB | Not listed | 2x Gemini limits, Gemini in Gmail |
| Google AI Pro | MX$395 with 5 TB | COP 79,000 | 4x limits, Deep Research |
| Google AI Ultra | From MX$1,999 | Not listed | Much higher limits |

ChatGPT prices checked December 8, 2026; Google prices November 6, 2026.

## Pick ChatGPT if...

You want always-on agents (dots) or Codex in the same plan.

## Pick Gemini if...

You already pay for Google storage, live in Gmail and Docs, or want Nano Banana 3 images.

## Our advice

Try both free plans for a week, then step up to ChatGPT Go or Google AI Plus before paying about MX$400.`,
      pt: `## Preços no México

| Plano | México |
|---|---|
| ChatGPT Go | 110 pesos |
| ChatGPT Plus | 399 pesos |
| Google AI Plus | 99 pesos |
| Google AI Pro | 395 pesos |

Para preços em reais, confira a loja de apps: as fontes consultadas não trazem valores em BRL.

## Escolha o ChatGPT se...

Quer agentes que trabalham sozinhos ou usa o Codex para programar.

## Escolha o Gemini se...

Já paga armazenamento do Google e vive no Gmail e no Docs.

## Nossa dica

Teste os planos gratuitos por uma semana antes de pagar.`,
    },
    fuentes: [
      { nombre: 'Zemith: ChatGPT Price in Mexico (2026), revisado el 8 dic 2026', url: 'https://www.zemith.com/en/learn/chatgpt-price-mexico' },
      { nombre: 'Lupamundo: Google One planes y precios en México 2026', url: 'https://lupamundo.com/es-mx/google-one-precios/' },
      { nombre: 'Ranquia: Precios IA 2026 en LatAm y España, moneda local', url: 'https://ranquia.com/precios/' },
      { nombre: 'Hello Growth: AI news December 2026 timeline', url: 'https://hellogrowth.ai/en/blog/ai-news-december-2026' },
      { nombre: 'PPC Land: Gemini’s Mac computer use goes free in 4 countries', url: 'https://ppc.land/geminis-mac-computer-use-goes-free-in-4-countries-26-days-after-launch/' },
    ],
    relacionados: [{ mx: true }, { pais: 'co' }, { pais: 'cl' }, { pais: 'br' }],
  },

  {
    id: 'dola-luzia-zapia-comparadas',
    seccion: 'blog',
    tipo: 'BlogPosting',
    presentacion: 'preguntas',
    fecha: '2026-12-17',
    temas: ['Dola', 'ByteDance', 'Luzia', 'Zapia', 'WhatsApp'],
    slug: {
      es: 'dola-luzia-y-zapia-las-ia-que-mas-busca-latinoamerica-comparadas',
      en: 'dola-luzia-and-zapia-latin-americas-most-searched-ai-assistants-compared',
      pt: 'dola-luzia-e-zapia-as-ias-mais-buscadas-da-america-latina-comparadas',
    },
    titulo: {
      es: `Dola, Luzia y Zapia: las IA que más busca Latinoamérica, comparadas (y qué pasa con WhatsApp)`,
      en: `Dola, Luzia and Zapia: Latin America's most-searched AI assistants, compared`,
      pt: `Dola, Luzia e Zapia: as IAs mais buscadas da América Latina, comparadas`,
    },
    resumen: {
      es: `Dola, de ByteDance, crece hasta 250 % en búsquedas en México, y Luzia y Zapia suben en México, Colombia, Argentina y Brasil. Dola es una app propia; Luzia y Zapia nacieron en WhatsApp, donde Meta las restringe desde el 14 de diciembre de 2026. Esto es lo que conviene saber de cada una.`,
      en: `ByteDance's Dola is up as much as 250% in Mexican searches, and Luzia and Zapia are rising across the region. Dola is a standalone app; Luzia and Zapia grew on WhatsApp, where Meta restricts them since December 14, 2026.`,
      pt: `Dola, da ByteDance, Luzia e Zapia estão entre as IAs mais buscadas da região. Dola é um app próprio; Luzia e Zapia cresceram no WhatsApp, onde a Meta as restringe desde 14 de dezembro de 2026.`,
    },
    cuerpo: {
      es: `## ¿Por qué las busca tanta gente?

Según Google Trends, en los últimos 90 días Dola subió entre 190 % y 250 % en México y Luzia 190 %; en Argentina, Luzia subió 450 %; en Colombia, Zapia 160 %. Son asistentes pensados para el público latino, gratis o con plan gratis.

## ¿Qué es Dola?

Es el asistente de IA de ByteDance, la dueña de TikTok, para usuarios fuera de China; antes se llamaba Cici. Hace chat, búsqueda, textos, traducción, imágenes, video y voz, en más de 16 idiomas, incluidos español y portugués. Tiene plan gratis con límites diarios y planes de pago. Está disponible en México, Brasil, Argentina y Colombia, pero no en EE. UU.

## ¿Qué datos recoge Dola?

Tus mensajes, archivos, grabaciones de voz, fotos, IP e identificadores del teléfono. Usa los chats para entrenar sus modelos salvo que lo desactives, y los datos pueden guardarse en Malasia, Singapur y Japón y compartirse dentro del grupo ByteDance. Si te importa la privacidad, desactiva el entrenamiento en los ajustes.

## ¿Qué son Luzia y Zapia?

Asistentes de IA que se usan principalmente desde WhatsApp, muy populares en América Latina. Su ventaja era que no había que instalar nada: se escribía al número como a un contacto.

## ¿Siguen funcionando en WhatsApp?

Desde el 14 de diciembre de 2026, Meta restringe en WhatsApp a los asistentes personales de IA de otras empresas. En Brasil, el CADE ordenó permitirlos y abrió un proceso contra Meta. Para México, Colombia y Argentina, las fuentes no confirman qué pasa; conviene tener la app propia de cada asistente como respaldo.

## ¿Cuál me conviene?

- **Si quieres hacer imágenes y videos gratis:** Dola, revisando antes la privacidad.
- **Si prefieres no instalar apps:** Luzia o Zapia, mientras sigan en WhatsApp en tu país.
- **Si quieres algo integrado a WhatsApp sin depender de terceros:** Meta AI, que ya viene en la app, aunque no se puede desactivar.

## ¿Y ChatGPT o Gemini?

Siguen siendo los más usados. Si dudas entre esos dos, lee nuestra comparativa con precios en pesos.`,
      en: `## Why are people searching?

Google Trends shows Dola up 190% to 250% in Mexico over 90 days, Luzia up 450% in Argentina and Zapia up 160% in Colombia.

## What is Dola?

ByteDance's assistant for users outside China, formerly Cici. It chats, searches, writes, translates and makes images, video and voice in 16+ languages. Free with daily limits, plus paid tiers. Available in Mexico, Brazil, Argentina and Colombia, not in the US.

## What data does Dola collect?

Prompts, files, voice, photos, IP and device IDs. It trains on chats unless you opt out; data may be stored in Malaysia, Singapore and Japan.

## What are Luzia and Zapia?

AI assistants used mainly through WhatsApp, popular across Latin America.

## Do they still work on WhatsApp?

Since December 14, 2026, Meta restricts third-party personal AI assistants on WhatsApp. Brazil's CADE ordered access restored. Keep each assistant's own app as a fallback.`,
      pt: `## Por que estão em alta?

No Brasil, a Luzia subiu 150% nas buscas em 90 dias, segundo o Google Trends.

## O que é a Dola?

O assistente da ByteDance, dona do TikTok, para fora da China; antes se chamava Cici. Tem plano gratuito, fala português e está disponível no Brasil. Usa as conversas para treinar modelos, a menos que você desative.

## Luzia e Zapia ainda funcionam no WhatsApp?

Desde 14 de dezembro de 2026, a Meta restringe assistentes de terceiros no WhatsApp, mas o CADE mandou liberar no Brasil e abriu processo contra a Meta.

## Qual escolher?

Para imagens e vídeos grátis, a Dola. Para não instalar nada, Luzia ou Zapia pelo WhatsApp, enquanto a decisão do CADE valer.`,
    },
    fuentes: [
      { nombre: 'Mad Robot: What is Dola AI? ByteDance’s ChatGPT rival explained (3 nov 2026)', url: 'https://madrobot.blog/2026/11/03/dola-ai-bytedance-free-safe-countries/' },
      { nombre: 'SAMENA: ByteDance’s Dola AI assistant surpasses 10 million daily active users', url: 'https://www.samenacouncil.org/samena_daily_news?news=108914' },
      { nombre: 'TechCrunch: UK’s CMA orders WhatsApp to allow other AI agents (15 dic 2026)', url: 'https://techcrunch.com/2026/12/15/uks-cma-orders-whatsapp-to-allow-other-ai-agents-after-it-blocked-instinct/' },
      { nombre: 'Guia de TI: Cade investiga restrições da Meta a assistentes de IA no WhatsApp Business', url: 'https://guiadeti.com.br/noticias/cade-abre-processo-meta-restricoes-ias-whatsapp/' },
    ],
    relacionados: [{ mx: true }, { pais: 'ar' }, { pais: 'co' }, { pais: 'br' }, { pais: 'pe' }],
  },

  {
    id: 'diez-noticias-ia-2026-america-latina',
    seccion: 'blog',
    tipo: 'BlogPosting',
    presentacion: 'ranking',
    fecha: '2026-12-17',
    temas: ['Resumen del año', '2026', 'América Latina', 'Inteligencia artificial'],
    ranking: {
      titulo: { es: 'Las 10 noticias de IA de 2026 para América Latina', en: 'The 10 AI stories of 2026 for Latin America', pt: 'As 10 notícias de IA de 2026 para a América Latina' },
      columnas: { es: ['Noticia', 'Cuándo', 'Por qué importa en la región'], en: ['Story', 'When', 'Why it matters for the region'], pt: ['Notícia', 'Quando', 'Por que importa na região'] },
      filas: {
        es: [
          ['WhatsApp cierra la puerta a Luzia y Zapia; Brasil obliga a Meta a reabrir', 'Diciembre', 'WhatsApp es el canal donde la región pregunta, compra y paga'],
          ['México presenta su Ley General de IA en el Senado', 'Diciembre', 'El país con más usuarios hispanos de IA empieza a regularla'],
          ['La región aprueba la agenda digital y de IA eLAC2028 en la CEPAL', 'Diciembre', 'Primera hoja de ruta común de IA y soberanía digital'],
          ['Centro de datos de IA de US$10,000 millones en Neuquén', 'Diciembre', 'Vaca Muerta se vuelve energía para la IA'],
          ['Anthropic sale a bolsa y Time nombra a Dario Amodei Persona del Año', 'Noviembre y diciembre', 'Claude se vuelve un competidor directo de ChatGPT en la región'],
          ['Meta lanza Muse en México, el primer país latinoamericano', 'Noviembre', 'Los agentes de IA llegan en español con Rappi, Coppel o Kavak'],
          ['Gemini supera mil millones de usuarios al mes', 'Agosto', 'Android, dominante en la región, pone la IA de Google en millones de manos'],
          ['Banco Mundial: la IA amenaza menos empleos en países en desarrollo', 'Agosto', '4.5 % de empleos en riesgo frente a 14.2 % en países ricos'],
          ['ChatGPT empieza a mostrar anuncios', 'Febrero (pruebas en EE. UU.)', 'El modelo gratis de la IA se paga con publicidad, como las redes'],
          ['Apple confirma que Gemini impulsará la nueva Siri', 'Enero', 'Los usuarios de iPhone también tendrán IA de Google'],
        ],
        en: [
          ['WhatsApp shuts out Luzia and Zapia; Brazil makes Meta reopen', 'December', 'WhatsApp is where the region asks, buys and pays'],
          ['Mexico files its General AI Law in the Senate', 'December', 'The largest Spanish-speaking AI market starts regulating'],
          ['The region adopts the eLAC2028 digital and AI agenda at ECLAC', 'December', 'First shared AI and digital sovereignty roadmap'],
          ['US$10 billion AI data center planned in Neuquén', 'December', 'Vaca Muerta gas becomes AI power'],
          ['Anthropic goes public; Time names Dario Amodei Person of the Year', 'November–December', 'Claude becomes a direct ChatGPT rival'],
          ['Meta launches Muse in Mexico, first in Latin America', 'November', 'AI agents arrive in Spanish with local partners'],
          ['Gemini passes one billion monthly users', 'August', 'Android puts Google AI in millions of Latin American hands'],
          ['World Bank: AI threatens fewer jobs in developing economies', 'August', '4.5% of jobs at risk vs 14.2% in rich countries'],
          ['ChatGPT starts showing ads', 'February (US tests)', 'Free AI gets paid for by ads'],
          ['Apple confirms Gemini will power the new Siri', 'January', 'iPhone users get Google AI too'],
        ],
        pt: [
          ['WhatsApp fecha a porta para Luzia e Zapia; o CADE manda reabrir', 'Dezembro', 'O WhatsApp é onde a região pergunta, compra e paga'],
          ['O México apresenta sua Lei Geral de IA no Senado', 'Dezembro', 'Grande mercado de IA começa a regular'],
          ['A região aprova no Brasil a agenda digital e de IA eLAC2028', 'Dezembro', 'Primeiro roteiro comum de IA e soberania digital'],
          ['Data center de IA de US$ 10 bilhões em Neuquén', 'Dezembro', 'O gás de Vaca Muerta vira energia para IA'],
          ['A Anthropic abre capital e Dario Amodei é a Personalidade do Ano da Time', 'Novembro e dezembro', 'O Claude vira concorrente direto do ChatGPT'],
          ['A Meta lança o Muse no México', 'Novembro', 'Agentes de IA chegam em espanhol'],
          ['O Gemini passa de 1 bilhão de usuários por mês', 'Agosto', 'O Android leva a IA do Google a milhões'],
          ['Banco Mundial: IA ameaça menos empregos em países em desenvolvimento', 'Agosto', '4,5% contra 14,2% nos países ricos'],
          ['O ChatGPT começa a exibir anúncios', 'Fevereiro (testes nos EUA)', 'A IA grátis passa a ser paga com publicidade'],
          ['A Apple confirma o Gemini na nova Siri', 'Janeiro', 'Usuários de iPhone também terão IA do Google'],
        ],
      },
    },
    slug: {
      es: 'las-10-noticias-de-ia-de-2026-que-mas-le-importan-a-america-latina',
      en: 'the-10-ai-stories-of-2026-that-matter-most-to-latin-america',
      pt: 'as-10-noticias-de-ia-de-2026-que-mais-importam-para-a-america-latina',
    },
    titulo: {
      es: `Las 10 noticias de IA de 2026 que más le importan a América Latina`,
      en: `The 10 AI stories of 2026 that matter most to Latin America`,
      pt: `As 10 notícias de IA de 2026 que mais importam para a América Latina`,
    },
    resumen: {
      es: `Del bloqueo de WhatsApp a Luzia y Zapia a la Ley General de IA en México, pasando por un centro de datos de US$10,000 millones en Argentina: elegimos las 10 noticias de IA del año con más impacto en la región, ordenadas de la más reciente a la más antigua.`,
      en: `From WhatsApp blocking Luzia and Zapia to Mexico's General AI Law and a US$10 billion data center in Argentina: our pick of 2026's ten AI stories with the most impact on the region.`,
      pt: `Do bloqueio do WhatsApp à Luzia e à Zapia à Lei Geral de IA no México: as 10 notícias de IA de 2026 com mais impacto na região.`,
    },
    cuerpo: {
      es: `## Cómo elegimos

No son las noticias más grandes del mundo, sino las que más cambian algo para quien vive y trabaja en América Latina: lo que usa, lo que paga, lo que puede hacer y las reglas que le aplican. Las ordenamos de la más reciente a la más antigua.

## El hilo del año

2026 fue el año en que la IA dejó de ser una app para volverse infraestructura y política. Los agentes de IA, como Muse de Meta, Claude Duet o los dots de ChatGPT, empezaron a hacer tareas solos. Y la región empezó a responder: Brasil con el CADE frente a Meta, México con una iniciativa de ley y los gobiernos con la agenda eLAC2028.

## Lo que viene en 2027

- El dictamen de la Ley General de IA en México.
- Si Muse, Gemini en Mac y otras funciones que hoy son solo de EE. UU. llegan en español y portugués.
- La pelea por WhatsApp: qué deciden los reguladores fuera de Brasil.
- Si el centro de datos de Neuquén consigue su financiamiento.

## Nota

Este resumen se apoya en notas que publicamos durante diciembre y en las fuentes enlazadas abajo. Si crees que nos faltó una noticia, escríbenos.`,
      en: `## How we chose

Not the world's biggest stories, but the ones that most change what people in Latin America use, pay and can do, and the rules that apply to them. Ordered newest to oldest.

## The thread of the year

2026 was when AI went from app to infrastructure and politics. Agents such as Meta's Muse, Claude Duet and ChatGPT dots began acting on their own, and the region began responding: Brazil's CADE versus Meta, Mexico's AI bill and the eLAC2028 agenda.

## What to watch in 2027

- Mexico's AI law committee report.
- Whether US-only features reach Spanish and Portuguese.
- The WhatsApp fight outside Brazil.
- Financing for the Neuquén data center.`,
      pt: `## Como escolhemos

As notícias que mais mudam o que as pessoas na América Latina usam, pagam e podem fazer, da mais recente à mais antiga.

## O fio do ano

Em 2026 a IA virou infraestrutura e política. Agentes começaram a agir sozinhos, e a região reagiu: o CADE contra a Meta, o projeto de lei no México e a agenda eLAC2028, aprovada no Brasil.

## O que vem em 2027

- A disputa pelo WhatsApp fora do Brasil.
- Se recursos exclusivos dos EUA chegam em português.`,
    },
    fuentes: [
      { nombre: 'TechCrunch: UK’s CMA orders WhatsApp to allow other AI agents (15 dic 2026)', url: 'https://techcrunch.com/2026/12/15/uks-cma-orders-whatsapp-to-allow-other-ai-agents-after-it-blocked-instinct/' },
      { nombre: 'Mobile Time: Ley General de Inteligencia Artificial en México (15 dic 2026)', url: 'https://mobiletime.la/noticias/15/12/2026/ley-general-de-inteligencia-artificial/' },
      { nombre: 'CEPAL: Países de la región aprobaron en Brasil la agenda digital y de IA eLAC2028', url: 'https://www.cepal.org/en/news/countries-region-approved-brazil-digital-and-artificial-intelligence-agenda-latin-america-and' },
      { nombre: 'iProfesional: Qué es Firebird, la startup que hará el centro de IA de Pampa en Neuquén', url: 'https://www.iprofesional.com/energia/472463-que-es-firebird-la-startup-de-eeuu-que-hara-el-centro-de-ia-de-pampa-en-neuquen' },
      { nombre: 'The Next Web: Time names Anthropic’s Dario Amodei its 2026 Person of the Year', url: 'https://thenextweb.com/news/dario-amodei-time-person-of-the-year-2026' },
      { nombre: 'Mexico News Daily: Meta launches its Muse AI agent in Mexico', url: 'https://mexiconewsdaily.com/business/meta-launches-its-muse-ai-agent-mexico-first-for-latin-american-market/' },
      { nombre: 'Bloomberg Línea: Banco Mundial ve menos riesgo para el empleo en países en desarrollo', url: 'https://www.bloomberglinea.com/economia/por-que-los-paises-en-desarrollo-pueden-ganar-con-la-ia-banco-mundial-ve-menos-riesgo-para-el-empleo/' },
      { nombre: 'Nexus Panda Lab: Cronología de la IA en 2026, mes a mes y con fuentes', url: 'https://nexuspandalab.com/cronologia-inteligencia-artificial/' },
    ],
    relacionados: [{ mx: true }, { pais: 'br' }, { pais: 'ar' }, { pais: 'co' }, { pais: 'cl' }, { pais: 'pe' }],
  },
];
