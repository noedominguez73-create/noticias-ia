// Sección Herramientas: nota publicada el 16 de diciembre de 2026 (lanzamiento de IA de la semana).
// Tipo de cambio usado (15 dic 2026, el mismo del resto del sitio): 19.80 MXN, 5.78 BRL y 3,502.50 COP por dólar.

export default [
  {
    id: 'google-lyria-4-musica',
    seccion: 'herramientas',
    tipo: 'NewsArticle',
    presentacion: 'preguntas',
    fecha: '2026-12-16',
    temas: ['Lyria 4', 'Google DeepMind', 'Google Flow Music', 'Música generada con IA', 'Gemini API'],
    slug: {
      es: 'lyria-4-google-ia-que-hace-canciones-precio-en-pesos-y-paises',
      en: 'lyria-4-google-ai-music-model-price-and-latin-america-availability',
      pt: 'lyria-4-google-ia-que-faz-musicas-preco-em-reais-e-paises',
    },
    titulo: {
      es: 'Lyria 4: la IA de Google que convierte un tarareo en canción y traduce la letra al español; cuánto cuesta en pesos',
      en: 'Lyria 4: Google’s AI turns a hum into a full song and translates lyrics into Spanish and Portuguese. What it costs in Latin America',
      pt: 'Lyria 4: a IA do Google que transforma um cantarolar em música e traduz a letra para o português; quanto custa em reais',
    },
    resumen: {
      es: 'Google DeepMind presentó Lyria 4 el 15 de diciembre de 2026. Crea canciones de 45 segundos a 5 minutos, edita una sola parte sin rehacer todo y traduce letras entre seis idiomas, incluidos español y portugués. En la API cuesta US$0.10 por canción, unos 2 pesos mexicanos. Respondemos lo que más se pregunta desde América Latina.',
      en: 'Google DeepMind unveiled Lyria 4 on December 15, 2026. It makes songs from 45 seconds to 5 minutes long, edits one section without redoing the track, and translates lyrics across six languages, including Spanish and Portuguese. On the API it costs US$0.10 per song. Here are the answers Latin American and US Latino creators are asking for.',
      pt: 'O Google DeepMind apresentou o Lyria 4 em 15 de dezembro de 2026. Ele cria músicas de 45 segundos a 5 minutos, edita só um trecho sem refazer tudo e traduz letras entre seis idiomas, incluindo português e espanhol. Na API custa US$ 0,10 por música, cerca de R$ 0,58. Respondemos o que mais se pergunta no Brasil e na América Latina.',
    },
    cuerpo: {
      es: `Esta es nuestra nota del lanzamiento de IA de la semana. Elegimos Lyria 4 porque es el único de los grandes lanzamientos de estos días que habla directo del español y el portugués.

## ¿Qué es Lyria 4 y qué hace distinto?

Es el nuevo modelo de música de Google DeepMind, anunciado el 15 de diciembre de 2026. Antes de generar el audio arma un plan de la canción con tiempos marcados: tempo (BPM), instrumentos, transiciones y letra. Después produce pistas de **45 segundos a 5 minutos** a 48 kHz, con voz cantada. Lo nuevo es que ya no hay que rehacer toda la canción para cambiar algo: puedes reescribir una sola sección, cambiar un instrumento (stem) por otro, hacer un cover que conserve la voz o pasar la canción a otro género. Google lo resume así: "Piensen en Lyria 4 como el Nano Banana de la generación de música", en referencia a su popular editor de imágenes.

## ¿Puedo tararear una melodía y convertirla en canción?

Sí. Lyria 4 acepta como punto de partida una melodía tarareada, una pista suelta (por ejemplo, una línea de bajo o un loop de batería), un clip de 5 a 20 segundos como referencia de estilo o una grabación de voz. Ojo: subir voces depende del producto y del país, y en la API solo se aceptan referencias instrumentales.

## ¿Traduce mis canciones al español o al portugués?

Sí. Google dice que la traducción de letras funciona entre **inglés, español, francés, italiano, portugués y japonés**, y que puede cambiar el idioma o el estilo conservando la melodía. El propio Google admite que la pronunciación de la letra en algunos idiomas "todavía está mejorando", así que conviene revisar acentos y palabras regionales antes de publicar.

## ¿Cuánto cuesta en pesos, reales y pesos colombianos?

Google no publicó un precio para el público general en el anuncio. Lo que sí está publicado:

| Concepto | Dólares | México | Brasil | Colombia |
|---|---|---|---|---|
| Una canción en la API de Gemini (Lyria 4) | US$0.10 | unos $1.98 MXN | unos R$0,58 | unos $350 COP |
| Cada edición de esa canción en la API | US$0.10 | unos $1.98 MXN | unos R$0,58 | unos $350 COP |
| App Flow Music, plan Starter mensual (App Store) | — | $179 MXN | R$49,90 | no consultado |
| App Flow Music, 1,000 créditos (App Store) | — | $129 MXN | R$39,90 | no consultado |

Tipo de cambio del 15 de diciembre de 2026: 19.80 MXN, 5.78 BRL y 3,502.50 COP por dólar. La API no tiene nivel gratis y no cobra las solicitudes bloqueadas. Lyria 3.5 cuesta US$0.08 por canción. Los precios de la app son los de su ficha en la App Store de cada país; Google no dice cuántos créditos gasta una canción con Lyria 4. Para pagar la API necesitas una cuenta de Google Cloud con facturación, normalmente con tarjeta que acepte cargos en dólares.

## ¿Ya funciona en mi país?

Depende de dónde lo uses. Google dice que Lyria 4 está **hoy** en Google Flow Music; en la API de Gemini y Google AI Studio se está liberando poco a poco; en la app de Gemini solo hay una vista previa para suscriptores de Google AI Ultra; en Gemini para empresas está en vista previa privada, y en YouTube llega por Dream Track en Shorts. Google no publicó una lista de países para Flow Music. La lista oficial de Google Flow incluye a [México](/es/ia-en/mexico/), [Brasil](/es/ia-en/brasil/), [Argentina](/es/ia-en/argentina/), [Colombia](/es/ia-en/colombia/), Chile, Perú, Uruguay, Paraguay, Venezuela, toda Centroamérica, República Dominicana, Puerto Rico, Estados Unidos y Canadá, pero **no a [Cuba](/es/ia-en/cuba/)**. Es solo para mayores de 18 años, y la app en la App Store de México viene en español.

## ¿Puedo pedir una canción "al estilo de" un artista famoso?

Solo como inspiración general. Si escribes el nombre de un artista, Lyria 4 lo toma como "inspiración amplia", no como copia; en la API de Gemini se bloquean las peticiones que mencionan ciertos artistas o canciones. Además, Google revisa lo que genera contra contenido existente y marca cada pista con **SynthID**, una marca de agua inaudible que se puede verificar en la app de Gemini.

## ¿De quién es la canción que crea?

Jeff Chang, de Google, dijo a VentureBeat que la empresa "no reclama ninguna propiedad" sobre el archivo generado. Google dice que entrenó el modelo con material que YouTube y Google tienen derecho a usar. Que Google no la reclame no significa que la canción tenga derechos de autor a tu nombre: eso depende de la ley de cada país y de cuánto aportaste tú.

## ¿Qué alternativas hay, incluida una hecha en América Latina?

- **Moises**: nació en Brasil (hoy tiene sede en Salt Lake City y más de 70 de sus unos 120 empleados en Brasil). Tiene más de 80 millones de usuarios registrados. No hace canciones completas desde texto: separa pistas, sugiere partes y mejora audio, y dice entrenar solo con material licenciado.
- **Suno**: no tiene API oficial; sus planes van de US$10 a US$120 al mes, según VentureBeat.
- **ElevenLabs Music**: US$0.15 por minuto en su API, unos US$0.45 (cerca de $8.90 MXN) por una canción de 3 minutos.
- **Udio**: desactivó las descargas de audio, video y pistas después de su acuerdo con Universal Music.

## Nuestra lectura: ¿le conviene a quien hace música en América Latina?

Para quien produce jingles, música para redes o demos, sí vale la pena probarlo: 2 pesos por canción en la API es más barato que las alternativas, y editar una sola parte ahorra mucho tiempo. Lo más interesante para la región es la traducción con la misma melodía: un grupo de regional mexicano o de cumbia puede probar una versión en portugués para Brasil, o un artista brasileño una en español, sin volver a componer. Pero no es para todos todavía: la API no acepta voces, la app cobra en créditos que Google no explica bien, y la pronunciación en español y portugués aún no está pulida. Nuestra recomendación: empezar con la app de Flow Music y revisar con oído humano cada letra antes de publicar.`,
      en: `This is our AI launch of the week. We picked Lyria 4 because it is the one big launch of these days that speaks directly to Spanish and Portuguese speakers.

## What is Lyria 4, and what is new?

It is Google DeepMind’s new music model, announced on December 15, 2026. Before generating any audio, it writes a timestamped plan for the song: tempo (BPM), instruments, transitions and lyrics. It then produces tracks from **45 seconds to 5 minutes** at 48 kHz, with sung vocals. The big change is that you no longer have to regenerate the whole song to fix one thing: you can rewrite a single section, swap one instrument stem for another, make a cover that keeps the vocals, or flip the genre. Google’s own pitch: "Think of Lyria 4 as the Nano Banana for music generation," a nod to its popular image editor.

## Can I hum a melody and turn it into a song?

Yes. Lyria 4 can start from a hummed melody, a single stem (say, a bass line or a drum loop), a 5-to-20-second clip as a style reference, or a voice recording. One catch: vocal uploads depend on the product and the country, and the API only takes instrumental references.

## Will it translate my songs into Spanish or Portuguese?

Yes. Google says lyric translation works across **English, Spanish, French, Italian, Portuguese and Japanese**, and it can change the language or style while keeping the melody. Google also says pronunciation in some languages is "still improving," so check accents and regional words before you release anything. For a US Latino artist, that means a bilingual version of a track is a prompt away, but it still needs a native ear.

## How much does it cost, in dollars and in Latin American currencies?

Google did not give a consumer price in the announcement. Here is what is published:

| Item | US dollars | Mexico | Brazil | Colombia |
|---|---|---|---|---|
| One song on the Gemini API (Lyria 4) | US$0.10 | about MXN 1.98 | about R$0.58 | about COP 350 |
| Each edit to that song on the API | US$0.10 | about MXN 1.98 | about R$0.58 | about COP 350 |
| Flow Music app, Starter monthly (App Store) | — | MXN 179 | R$49.90 | not checked |
| Flow Music app, 1,000 credits (App Store) | — | MXN 129 | R$39.90 | not checked |

Exchange rate from December 15, 2026: 19.80 MXN, 5.78 BRL and 3,502.50 COP per dollar. The API has no free tier and does not bill blocked requests. Lyria 3.5 costs US$0.08 per song. App prices come from each country’s App Store listing; Google does not say how many credits one Lyria 4 song uses. Paying for the API requires a Google Cloud billing account, usually with a card that accepts US-dollar charges.

## Is it available in my country?

It depends on where you use it. Google says Lyria 4 is live **today** in Google Flow Music; it is rolling out on the Gemini API and Google AI Studio; the Gemini app has an early preview for Google AI Ultra subscribers only; Gemini for business has a private preview; and YouTube gets it through Dream Track in Shorts. Google has not published a country list for Flow Music. Google Flow’s official list covers the [United States](/en/ai-in/united-states/), Canada, [Mexico](/en/ai-in/mexico/), [Brazil](/en/ai-in/brazil/), [Argentina](/en/ai-in/argentina/), [Colombia](/en/ai-in/colombia/), Chile, Peru, Venezuela, all of Central America, the Dominican Republic and Puerto Rico, but **not [Cuba](/en/ai-in/cuba/)**. It is 18+ only.

## Can I ask for a song "in the style of" a famous artist?

Only as loose inspiration. If you name an artist, Lyria 4 treats it as "broad inspiration," not a copy, and the Gemini API blocks prompts that reference certain artists or songs. Google also checks outputs against existing content and stamps every track with **SynthID**, an inaudible watermark you can verify in the Gemini app.

## Who owns the song it makes?

Jeff Chang of Google told VentureBeat the company "does not assert any ownership" over the generated file. Google says it trained the model on material YouTube and Google have the right to use. Google not claiming it does not mean the copyright is yours: that depends on each country’s law and on how much you contributed.

## What are the alternatives, including one built in Latin America?

- **Moises**: founded in Brazil (now headquartered in Salt Lake City, with more than 70 of its roughly 120 employees in Brazil). It has more than 80 million registered users. It does not write full songs from text: it splits stems, suggests parts and cleans up audio, and says it trains only on licensed material.
- **Suno**: no official API; plans run US$10 to US$120 a month, according to VentureBeat.
- **ElevenLabs Music**: US$0.15 per minute on its API, about US$0.45 for a 3-minute song.
- **Udio**: turned off audio, video and stem downloads after its deal with Universal Music.

## Our take: is it worth it for Latin American and US Latino creators?

For jingles, social-media tracks and demos, yes, it is worth trying: ten cents a song on the API undercuts the alternatives, and editing one section saves real time. The most interesting part for the region is translation that keeps the melody: a regional Mexican or cumbia act can test a Portuguese version for Brazil, or a Brazilian artist a Spanish one, without rewriting the song. It is not for everyone yet: the API rejects vocals, the app charges in credits Google does not clearly explain, and Spanish and Portuguese pronunciation is not polished. Start with the Flow Music app and have a human check every lyric before you publish.`,
      pt: `Esta é a nossa nota do lançamento de IA da semana. Escolhemos o Lyria 4 porque é o único dos grandes lançamentos destes dias que fala diretamente com quem canta em português e espanhol.

## O que é o Lyria 4 e o que ele tem de novo?

É o novo modelo de música do Google DeepMind, anunciado em 15 de dezembro de 2026. Antes de gerar o áudio, ele monta um plano da música com marcações de tempo: andamento (BPM), instrumentos, transições e letra. Depois produz faixas de **45 segundos a 5 minutos** em 48 kHz, com voz cantada. A grande mudança é que não é mais preciso refazer a música inteira para mudar um detalhe: dá para reescrever só um trecho, trocar um instrumento (stem) por outro, fazer um cover que mantém a voz ou levar a música para outro gênero. O Google resume assim: "Pensem no Lyria 4 como o Nano Banana da geração de música", em referência ao seu editor de imagens popular.

## Dá para cantarolar uma melodia e virar música?

Sim. O Lyria 4 aceita como ponto de partida uma melodia cantarolada, uma faixa isolada (uma linha de baixo ou um loop de bateria, por exemplo), um trecho de 5 a 20 segundos como referência de estilo ou uma gravação de voz. Atenção: o envio de vozes depende do produto e do país, e na API só valem referências instrumentais.

## Ele traduz minhas músicas para o português ou o espanhol?

Sim. O Google diz que a tradução de letras funciona entre **inglês, espanhol, francês, italiano, português e japonês**, e que dá para mudar o idioma ou o estilo mantendo a melodia. O próprio Google admite que a pronúncia em alguns idiomas "ainda está melhorando", então vale revisar sotaques e palavras regionais antes de publicar.

## Quanto custa em reais, pesos mexicanos e pesos colombianos?

O Google não divulgou preço para o público geral no anúncio. O que está publicado:

| Item | Dólares | Brasil | México | Colômbia |
|---|---|---|---|---|
| Uma música na API do Gemini (Lyria 4) | US$ 0,10 | cerca de R$ 0,58 | cerca de MXN 1,98 | cerca de COP 350 |
| Cada edição dessa música na API | US$ 0,10 | cerca de R$ 0,58 | cerca de MXN 1,98 | cerca de COP 350 |
| App Flow Music, plano Starter mensal (App Store) | — | R$ 49,90 | MXN 179 | não consultado |
| App Flow Music, 1.000 créditos (App Store) | — | R$ 39,90 | MXN 129 | não consultado |

Câmbio de 15 de dezembro de 2026: R$ 5,78, MXN 19,80 e COP 3.502,50 por dólar. A API não tem nível gratuito e não cobra solicitações bloqueadas. O Lyria 3.5 custa US$ 0,08 por música. Os preços do app são os da ficha na App Store de cada país; o Google não informa quantos créditos uma música com Lyria 4 consome. Para pagar a API é preciso uma conta de faturamento do Google Cloud, normalmente com cartão que aceite cobranças em dólar.

## Já funciona no meu país?

Depende de onde você usa. O Google diz que o Lyria 4 está disponível **hoje** no Google Flow Music; na API do Gemini e no Google AI Studio está sendo liberado aos poucos; no app do Gemini há só uma prévia para assinantes do Google AI Ultra; no Gemini para empresas está em prévia privada; e no YouTube chega pelo Dream Track nos Shorts. O Google não publicou uma lista de países para o Flow Music. A lista oficial do Google Flow inclui o [Brasil](/pt/ia-em/brasil/), o [México](/pt/ia-em/mexico/), a [Argentina](/pt/ia-em/argentina/), a [Colômbia](/pt/ia-em/colombia/), Chile, Peru, Uruguai, Paraguai, Venezuela, toda a América Central, República Dominicana, Porto Rico, Estados Unidos e Canadá, mas **não [Cuba](/pt/ia-em/cuba/)**. É só para maiores de 18 anos.

## Posso pedir uma música "no estilo de" um artista famoso?

Só como inspiração geral. Se você escreve o nome de um artista, o Lyria 4 trata como "inspiração ampla", não como cópia; na API do Gemini, pedidos que citam certos artistas ou músicas são bloqueados. O Google também compara o que gera com conteúdo existente e marca cada faixa com o **SynthID**, uma marca d’água inaudível que pode ser verificada no app do Gemini.

## De quem é a música que ele cria?

Jeff Chang, do Google, disse à VentureBeat que a empresa "não reivindica nenhuma propriedade" sobre o arquivo gerado. O Google diz que treinou o modelo com material que o YouTube e o Google têm direito de usar. O Google não reivindicar não quer dizer que o direito autoral é seu: isso depende da lei de cada país e de quanto você contribuiu.

## Quais são as alternativas, incluindo uma brasileira?

- **Moises**: nasceu no Brasil (hoje tem sede em Salt Lake City e mais de 70 dos cerca de 120 funcionários no Brasil, que responde por quase 10% dos usuários). Tem mais de 80 milhões de usuários cadastrados. Não cria músicas inteiras a partir de texto: separa faixas, sugere partes e melhora o áudio, e diz treinar só com material licenciado.
- **Suno**: sem API oficial; planos de US$ 10 a US$ 120 por mês, segundo a VentureBeat.
- **ElevenLabs Music**: US$ 0,15 por minuto na API, cerca de US$ 0,45 (uns R$ 2,60) por uma música de 3 minutos.
- **Udio**: desativou downloads de áudio, vídeo e faixas depois do acordo com a Universal Music.

## Nossa leitura: vale a pena para quem faz música no Brasil?

Para quem produz jingles, trilhas para redes sociais ou demos, vale testar: menos de 60 centavos por música na API é mais barato que as alternativas, e editar só um trecho economiza muito tempo. O mais interessante para a região é a tradução mantendo a melodia: uma dupla sertaneja ou um artista de funk pode testar uma versão em espanhol para o resto da América Latina sem recompor a música. Mas ainda não serve para tudo: a API não aceita vozes, o app cobra em créditos que o Google não explica bem e a pronúncia em português e espanhol ainda não está polida. Nossa sugestão: comece pelo app Flow Music e revise cada letra com ouvido humano antes de publicar.`,
    },
    fuentes: [
      { nombre: 'Google DeepMind (blog oficial): Lyria 4, Evolving music generation into co-production (15 dic 2026, fuente original)', url: 'https://blog.google/innovation-and-ai/models-and-research/google-deepmind/lyria-4/' },
      { nombre: 'Google Labs (blog oficial): Introducing Lyria 4 in Google Flow Music (15 dic 2026)', url: 'https://blog.google/innovation-and-ai/models-and-research/google-labs/introducing-lyria-4/' },
      { nombre: 'Google AI Studio: precios de la API de Gemini (Lyria 4 y Lyria 3.5)', url: 'https://aistudio.google.com/docs/pricing' },
      { nombre: 'Ayuda de Google Flow: países donde se puede usar Flow', url: 'https://support.google.com/flow/answer/16353544' },
      { nombre: 'App Store México: Google Flow Music (precios en pesos)', url: 'https://apps.apple.com/mx/app/id6760315723' },
      { nombre: 'App Store Brasil: Google Flow Music (preços em reais)', url: 'https://apps.apple.com/br/app/id6760315723' },
      { nombre: 'VentureBeat: Google unveils Lyria 4, the Nano Banana of music (15 dic 2026)', url: 'https://venturebeat.com/technology/google-unveils-lyria-4-the-nano-banana-of-music-and-its-available-for-enterprise-use' },
      { nombre: 'Digital Music News: Google gives deeper creative control with Lyria 4 (15 dic 2026)', url: 'https://www.digitalmusicnews.com/2026/12/15/google-flow-music-lyria-4/' },
      { nombre: 'Startups.com.br: Moises abre estúdio para artistas em SP e veta uso de gravações no treino de IA (9 dic 2026)', url: 'https://startups.com.br/musictech/moises-abre-estudio-para-artistas-em-sp-e-veta-uso-de-gravacoes-no-treino-de-ia/' },
    ],
    relacionados: [{ mx: true }, { pais: 'br' }, { pais: 'co' }, { pais: 'ar' }, { pais: 'us' }, { pais: 'cu' }],
  },
];
