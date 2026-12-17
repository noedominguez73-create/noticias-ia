// Sección Herramientas: tanda del 17 de diciembre de 2026 (noticias de la semana aprobadas por noe).
// Tipo de cambio usado (15 dic 2026, el mismo del resto del sitio): 19.80 MXN, 5.78 BRL y 3,502.50 COP por dólar.

export default [
  {
    id: 'gemini-mac-uso-de-computadora-gratis',
    seccion: 'herramientas',
    tipo: 'NewsArticle',
    presentacion: 'cronica',
    fecha: '2026-12-17',
    temas: ['Gemini', 'Gemini para Mac', 'Uso de computadora', 'Agentes de IA', 'Google'],
    slug: {
      es: 'gemini-en-mac-ya-maneja-tu-computadora-gratis-en-que-paises',
      en: 'gemini-for-mac-computer-use-now-free-which-countries',
      pt: 'gemini-no-mac-agora-controla-o-computador-de-graca-em-quais-paises',
    },
    titulo: {
      es: `Gemini en Mac ya maneja tu computadora gratis, pero solo en cuatro países y en inglés: qué pasa con México y Latinoamérica`,
      en: `Gemini for Mac now runs your computer for free, but only in four countries and in English`,
      pt: `Gemini no Mac agora controla o computador de graça, mas só em quatro países e em inglês`,
    },
    resumen: {
      es: `Desde el 15 de diciembre de 2026, la función de "uso de computadora" de la app de Gemini para Mac es gratis en EE. UU., India, Japón y Corea del Sur, en inglés y para mayores de 18 años. Antes pedía un plan de pago. En América Latina todavía no está disponible gratis.`,
      en: `Since December 15, 2026, computer use in the Gemini Mac app is free in the US, India, Japan and South Korea, in English, for adults. It previously required a paid plan. It is not yet free in Latin America.`,
      pt: `Desde 15 de dezembro de 2026, o "uso do computador" do app Gemini para Mac é gratuito nos EUA, Índia, Japão e Coreia do Sul, em inglês e para maiores de 18 anos. No Brasil, ainda não.`,
    },
    cuerpo: {
      es: `## Qué cambió el 15 de diciembre

Google lanzó el uso de computadora en la app de Gemini para Mac el 19 de noviembre de 2026, solo para suscriptores de Google AI Plus, Pro o Ultra en EE. UU. Veintiséis días después lo hizo gratis para cuentas personales en cuatro países. Gemini puede abrir archivos, usar apps de escritorio y navegar la web para hacer trabajo repetitivo.

## Cómo te pide permiso

Gemini trabaja en una pantalla virtual propia, así que tu cursor queda libre. Tú eliges a qué apps puede entrar, ves sus pasos en vivo en el chat, lo detienes con un clic y debes confirmar las acciones sensibles.

## La conexión con apps de Apple

En EE. UU. también se conecta directo a Mail, Notas, Recordatorios, Calendario y Mensajes de Apple. Crear archivos en varios formatos desde el chat sí llega a todo el mundo.

## ¿Llega a México, Colombia o Brasil?

Google no ha dado fecha. Hoy el uso gratis es solo en inglés y en esos cuatro países. En Latinoamérica, quien pague Google AI Pro tampoco lo tiene todavía, porque el lanzamiento de noviembre fue solo para EE. UU. Es el mismo patrón de OpenAI con Skydive: primero EE. UU., después el resto.

## ¿Y en Windows?

La función anunciada es para Mac. Google actualizó la app de Gemini para Windows por separado, sin este modo de control.

## Nuestro análisis

Que Google lo haga gratis presiona a OpenAI, que cobra Skydive dentro de sus planes de pago. Para quien trabaja en español, la limitación del idioma es la barrera real. Con un agente que lee tu correo y mensajes, revisa bien los permisos antes de activarlo.`,
      en: `## What changed on December 15

Google launched computer use in the Gemini Mac app on November 19, 2026, for Google AI Plus, Pro or Ultra subscribers in the US only. Twenty-six days later it became free for personal accounts in four countries. Gemini can open files, use desktop apps and browse the web to do repetitive work.

## How it asks for permission

Gemini works in its own virtual display, so your cursor stays free. You choose which apps it can access, watch it live in chat, stop it with one click and confirm sensitive actions.

## Apple apps

In the US it also connects directly to Apple Mail, Notes, Reminders, Calendar and Messages. Chat-based file creation in several formats is rolling out globally.

## Latin America

Google has given no date. Free access is English-only and limited to those four countries; even paying users in Mexico or Brazil do not have it yet. Hispanic users in the US can use it, but only in English.

## Our take

Making it free pressures OpenAI, which keeps Skydive inside paid plans. For Spanish speakers, the language limit is the real barrier.`,
      pt: `## O que mudou em 15 de dezembro

O Google lançou o uso do computador no app Gemini para Mac em 19 de novembro de 2026, só para assinantes do Google AI Plus, Pro ou Ultra nos EUA. Agora é gratuito para contas pessoais nos EUA, Índia, Japão e Coreia do Sul, em inglês.

## Como funciona

O Gemini trabalha numa tela virtual própria. Você escolhe quais apps ele pode usar, acompanha as ações ao vivo, para com um clique e confirma ações sensíveis.

## Chega ao Brasil?

Não há data. Nem assinantes brasileiros do Google AI Pro têm a função ainda, e o português não está entre os idiomas.

## Nossa análise

Gratuito, o recurso pressiona a OpenAI, que cobra pelo Skydive. Para quem trabalha em português, o idioma é a barreira real.`,
    },
    fuentes: [
      { nombre: 'MacRumors: Gemini’s Mac Computer Use Feature is Now Free (15 dic 2026)', url: 'https://www.macrumors.com/2026/12/15/gemini-mac-computer-use-free/' },
      { nombre: 'PPC Land: Gemini’s Mac computer use goes free in 4 countries, 26 days after launch', url: 'https://ppc.land/geminis-mac-computer-use-goes-free-in-4-countries-26-days-after-launch/' },
      { nombre: 'AppleInsider: Google Gemini for Mac makes computer use features free (15 dic 2026)', url: 'https://appleinsider.com/articles/26/12/15/google-gemini-for-mac-makes-computer-use-features-free-for-all' },
    ],
    relacionados: [{ mx: true }, { pais: 'co' }, { pais: 'br' }, { pais: 'us' }],
  },

  {
    id: 'nano-banana-3-google-capas-precio',
    seccion: 'herramientas',
    tipo: 'NewsArticle',
    presentacion: 'tecnica',
    fecha: '2026-12-17',
    temas: ['Nano Banana 3', 'Google', 'Gemini API', 'Generación de imágenes'],
    ficha: {
      titulo: { es: 'Ficha técnica de Nano Banana 3', en: 'Nano Banana 3 spec sheet', pt: 'Ficha técnica do Nano Banana 3' },
      filas: {
        es: [['Lanzamiento', '8 de diciembre de 2026'], ['Nombre en la API', 'gemini-nano-banana-3 (pago, sin nivel gratis)'], ['Capas', 'Separa la imagen en 3 a 6 capas PNG'], ['Transparencia', 'PNG con fondo transparente y SVG por capas con texto editable'], ['Resolución máxima', '8K'], ['Español', 'Español de México entre los idiomas mejor soportados'], ['Dónde está', 'App de Gemini, Buscador, Docs, Slides, Drive, Flow, AI Studio y Google Ads']],
        en: [['Released', 'December 8, 2026'], ['API name', 'gemini-nano-banana-3 (paid tier only)'], ['Layers', 'Splits an image into 3 to 6 PNG layers'], ['Transparency', 'Transparent PNG and layered SVG with live text'], ['Max resolution', '8K'], ['Languages', 'Mexican Spanish and Brazilian Portuguese among best supported'], ['Where', 'Gemini app, Search, Docs, Slides, Drive, Flow, AI Studio, Google Ads']],
        pt: [['Lançamento', '8 de dezembro de 2026'], ['Nome na API', 'gemini-nano-banana-3 (pago, sem nível gratuito)'], ['Camadas', 'Separa a imagem em 3 a 6 camadas PNG'], ['Transparência', 'PNG com fundo transparente e SVG em camadas com texto editável'], ['Resolução máxima', '8K'], ['Português', 'Português do Brasil entre os idiomas mais bem suportados'], ['Onde está', 'App Gemini, Busca, Docs, Slides, Drive, Flow, AI Studio e Google Ads']],
      },
    },
    slug: {
      es: 'nano-banana-3-imagenes-con-capas-y-fondo-transparente-precio-en-pesos',
      en: 'nano-banana-3-layered-images-transparency-price-in-latin-america',
      pt: 'nano-banana-3-imagens-em-camadas-e-fundo-transparente-preco-em-reais',
    },
    titulo: {
      es: `Nano Banana 3: la IA de imágenes de Google ahora separa capas y quita el fondo; cuánto cuesta cada imagen en pesos`,
      en: `Nano Banana 3: Google's image model now splits layers and removes backgrounds; what each image costs`,
      pt: `Nano Banana 3: a IA de imagens do Google agora separa camadas e tira o fundo; quanto custa cada imagem em reais`,
    },
    resumen: {
      es: `Google lanzó Nano Banana 3 el 8 de diciembre de 2026. Separa una imagen en capas, entrega PNG transparentes y llega a 8K. En la API cuesta desde 0.67 pesos mexicanos por imagen de 1K hasta 6.74 pesos por una de 8K.`,
      en: `Google released Nano Banana 3 on December 8, 2026. It splits images into layers, outputs transparent PNGs and reaches 8K. API pricing runs from US$0.0336 per 1K image to US$0.34 per 8K image.`,
      pt: `O Google lançou o Nano Banana 3 em 8 de dezembro de 2026. Ele separa imagens em camadas, gera PNG transparente e chega a 8K. Na API, custa de R$ 0,19 por imagem 1K a R$ 1,97 por imagem 8K.`,
    },
    cuerpo: {
      es: `## Precio por imagen en la API

| Resolución | Dólares | Pesos mexicanos | Pesos colombianos |
|---|---|---|---|
| 1K | 0.0336 | 0.67 | 118 |
| 2K | 0.0504 | 1.00 | 177 |
| 4K | 0.113 | 2.24 | 396 |
| 8K | 0.3402 | 6.74 | 1,192 |

El modo por lotes cuesta la mitad. Las tarifas de 1K a 4K son iguales a las de Nano Banana 2.1. Tipo de cambio del 15 de diciembre de 2026.

## Qué hace nuevo

- Divide una imagen en 3 a 6 capas para editar cada objeto por separado.
- Entrega PNG con fondo transparente, útil para logos y productos de tienda en línea.
- Genera SVG por capas con texto que se puede editar.
- Permite editar solo una zona con una máscara.
- Sube la resolución hasta 8K.

## ¿Funciona en español?

Google pone al español de México y al portugués de Brasil entre los idiomas mejor soportados, lo que importa para poner texto dentro de las imágenes.

## ¿Para quién sirve en Latinoamérica?

Para tiendas en línea de Mercado Libre o Shopify que necesitan fotos de producto sin fondo, y para agencias pequeñas que hacen anuncios. Antes había que pasar por otra herramienta para quitar el fondo.

## Lo que no está claro

Las fuentes no dicen cuántas imágenes gratis da la app de Gemini con este modelo. Las capacidades vienen de pruebas internas de Google, no verificadas por terceros.`,
      en: `## Price per image (API)

| Resolution | Standard | Batch |
|---|---|---|
| 1K | US$0.0336 | US$0.0168 |
| 2K | US$0.0504 | US$0.0252 |
| 4K | US$0.113 | US$0.0567 |
| 8K | US$0.3402 | US$0.1701 |

1K to 4K prices match Nano Banana 2.1. A 1K image is about MX$0.67 or R$0.19 at December 15, 2026 rates.

## What is new

- Splits an image into 3 to 6 editable layers.
- Transparent PNG output, useful for logos and e-commerce product shots.
- Layered SVG with editable text.
- Mask-based editing of a single area.
- Upscaling to 8K.

## Language support

Google lists Mexican Spanish and Brazilian Portuguese among the best-supported languages, which matters for text inside images.

## Who benefits in Latin America

Small online sellers on Mercado Libre or Shopify who need clean product photos, and small agencies making ads.

## Unknowns

Sources do not say how many free images the Gemini app allows with this model. Performance figures come from Google's internal tests.`,
      pt: `## Preço por imagem na API

| Resolução | Dólares | Reais |
|---|---|---|
| 1K | 0,0336 | 0,19 |
| 2K | 0,0504 | 0,29 |
| 4K | 0,113 | 0,65 |
| 8K | 0,3402 | 1,97 |

O modo em lote custa metade. Câmbio de 15 de dezembro de 2026, sem IOF.

## O que há de novo

- Separa a imagem em 3 a 6 camadas editáveis.
- PNG com fundo transparente, útil para fotos de produto.
- SVG em camadas com texto editável.
- Edição por máscara e saída em 8K.

## Funciona em português?

O Google coloca o português do Brasil entre os idiomas mais bem suportados.

## Para quem serve

Para lojistas do Mercado Livre e da Shopee que precisam de fotos sem fundo e para pequenas agências de publicidade.`,
    },
    fuentes: [
      { nombre: 'LLM Stats: Nano Banana 3, Google turns the image model into an editing pipeline', url: 'https://llm-stats.com/blog/research/gemini-nano-banana-3-launch' },
      { nombre: 'TestingCatalog: Google launches Nano Banana 3 with layers and object editing', url: 'https://www.testingcatalog.com/google-launches-nano-banana-3-with-layers-and-object-editing/' },
      { nombre: 'Hello Growth: AI news December 2026 timeline', url: 'https://hellogrowth.ai/en/blog/ai-news-december-2026' },
    ],
    relacionados: [{ mx: true }, { pais: 'br' }, { pais: 'co' }, { pais: 'ar' }],
  },

  {
    id: 'meta-muse-image-2-video-2',
    seccion: 'herramientas',
    tipo: 'NewsArticle',
    presentacion: 'explicador',
    fecha: '2026-12-17',
    temas: ['Meta Muse', 'Muse Video 2', 'Muse Image 2', 'Video con IA'],
    slug: {
      es: 'meta-muse-ya-hace-imagenes-y-videos-de-30-segundos-lo-que-sabemos',
      en: 'meta-muse-now-makes-images-and-30-second-videos-what-we-know',
      pt: 'meta-muse-agora-faz-imagens-e-videos-de-30-segundos-o-que-sabemos',
    },
    titulo: {
      es: `Meta Muse ya hace imágenes y videos de hasta 30 segundos: lo que se sabe y lo que falta para México y Latinoamérica`,
      en: `Meta Muse now makes images and videos up to 30 seconds: what we know and what we don't`,
      pt: `Meta Muse agora faz imagens e vídeos de até 30 segundos: o que se sabe e o que falta`,
    },
    resumen: {
      es: `Meta presentó el 16 de diciembre de 2026 Muse Video 2 y Muse Image 2, dos modelos para crear imágenes y videos dentro de Muse y de sus apps. Los videos duran de 4 a 30 segundos en 720p y llevan una marca de agua invisible. Meta no ha dicho precio ni países.`,
      en: `On December 16, 2026, Meta introduced Muse Video 2 and Muse Image 2 for creating images and video inside Muse and its apps. Clips run 4 to 30 seconds at 720p with an invisible watermark. Meta has not given prices or a country list.`,
      pt: `Em 16 de dezembro de 2026, a Meta apresentou o Muse Video 2 e o Muse Image 2 para criar imagens e vídeos no Muse e em seus apps. Os vídeos têm de 4 a 30 segundos em 720p e marca d'água invisível.`,
    },
    sabemos: {
      es: [
        `Los modelos son de Meta Superintelligence Labs; Mark Zuckerberg los anunció el 16 de diciembre.`,
        `Muse Video 2 hace clips de 4 a 30 segundos en 720p y puede encadenar varios para contar una historia más larga.`,
        `Puedes dar una imagen o un video de referencia para mantener al mismo personaje y estilo.`,
        `Todo lo creado lleva "Content Seal", una marca de agua invisible.`,
        `Los anunciantes los usarán en Advantage+ y Ads Creative Studio, y los programadores en la API de Meta.`,
      ],
      en: [
        `The models come from Meta Superintelligence Labs; Mark Zuckerberg announced them on December 16.`,
        `Muse Video 2 makes 4- to 30-second 720p clips and can chain them into longer stories.`,
        `You can supply a reference image or video to keep characters and style consistent.`,
        `Everything created carries "Content Seal," an invisible watermark.`,
        `Advertisers get them in Advantage+ and Ads Creative Studio; developers via Meta's API.`,
      ],
      pt: [
        `Os modelos são do Meta Superintelligence Labs; Mark Zuckerberg anunciou em 16 de dezembro.`,
        `O Muse Video 2 faz clipes de 4 a 30 segundos em 720p e pode encadeá-los.`,
        `Aceita imagem ou vídeo de referência para manter personagens e estilo.`,
        `Tudo leva "Content Seal", uma marca d'água invisível.`,
        `Anunciantes poderão usar no Advantage+ e no Ads Creative Studio.`,
      ],
    },
    noSabemos: {
      es: [
        `Si es gratis o cuántos videos al día permite.`,
        `En qué países llega primero. Muse está en México desde el 5 de noviembre, pero Meta no confirmó si ya incluye los nuevos modelos.`,
        `Si las redes de Meta mostrarán una etiqueta visible de "hecho con IA".`,
      ],
      en: [
        `Whether it is free or how many videos per day it allows.`,
        `Which countries get it first. Muse has been in Mexico since November 5, but Meta has not confirmed the new models there.`,
        `Whether Meta's apps will show a visible "made with AI" label.`,
      ],
      pt: [
        `Se é gratuito e quantos vídeos por dia permite.`,
        `Quando chega ao Brasil, onde o Muse ainda não foi lançado.`,
        `Se haverá um rótulo visível de "feito com IA".`,
      ],
    },
    cuerpo: {
      es: `## Para quién está pensado

Meta lo presenta como un "estudio creativo" para pequeños negocios que hacen anuncios y para creadores. En México, donde Muse ya funciona en español, eso incluye a las tiendas que venden por Instagram y WhatsApp.

## Cómo se compara

Kling 4.5 hace videos de 45 segundos de una vez; Muse Video 2 llega a 30 segundos, pero en 720p. La ventaja de Meta es la distribución: el video se comparte directo en Instagram, Facebook y WhatsApp.

## Qué dice la ley

En México no hay obligación de etiquetar contenido hecho con IA; la iniciativa de Ley General de IA presentada el 10 de diciembre propone marcar las recomendaciones pagadas, pero no menciona etiquetas para videos. En Brasil, el TSE ya exige avisar cuando la propaganda electoral usa IA.

## Nuestro análisis

Con videos fáciles de hacer y una marca de agua que nadie ve, habrá más contenido falso en temporada navideña. Si recibes un video sorprendente por WhatsApp, desconfía antes de reenviarlo.`,
      en: `## Who it is for

Meta pitches it as a "creative studio" for small businesses making ads and for creators. In Mexico, where Muse already runs in Spanish, that includes shops selling through Instagram and WhatsApp.

## How it compares

Kling 4.5 makes 45-second videos in one go; Muse Video 2 reaches 30 seconds at 720p. Meta's edge is distribution: clips go straight to Instagram, Facebook and WhatsApp.

## Our take

Easy video plus an invisible watermark means more fake content this holiday season. Be skeptical of surprising videos forwarded on WhatsApp.`,
      pt: `## Para quem é

A Meta chama de "estúdio criativo" para pequenos negócios e criadores, o que inclui as lojas que vendem pelo Instagram e WhatsApp.

## Comparação

O Kling 4.5 faz vídeos de 45 segundos de uma vez; o Muse Video 2 chega a 30 segundos, em 720p. A vantagem da Meta é a distribuição direta no Instagram, Facebook e WhatsApp.

## E as regras no Brasil?

O TSE já exige aviso quando a propaganda eleitoral usa IA. Fora das eleições, não há regra geral de rotulagem.

## Nossa análise

Vídeo fácil e marca d'água invisível significam mais conteúdo falso nas festas. Desconfie antes de repassar.`,
    },
    fuentes: [
      { nombre: 'TechCrunch: Meta’s Muse can now make images and videos (16 dic 2026)', url: 'https://techcrunch.com/2026/12/16/metas-muse-can-now-make-images-and-videos-so-brace-for-holiday-ai-slop/' },
      { nombre: 'Startup Fortune: Meta’s Muse Video 2 and Image 2 reach its apps and Ray-Ban glasses (17 dic 2026)', url: 'https://startupfortune.com/metas-muse-video-2-and-image-2-reach-its-apps-and-ray-ban-glasses/' },
      { nombre: 'Mexico News Daily: Meta launches its Muse AI agent in Mexico', url: 'https://mexiconewsdaily.com/business/meta-launches-its-muse-ai-agent-mexico-first-for-latin-american-market/' },
    ],
    relacionados: [{ mx: true }, { pais: 'br' }, { pais: 'co' }, { pais: 'us' }],
  },

  {
    id: 'gemini-live-duplex-1',
    seccion: 'herramientas',
    tipo: 'NewsArticle',
    presentacion: 'comparativa',
    fecha: '2026-12-17',
    temas: ['Gemini Live Duplex 1', 'Gemini Live 1', 'Voz con IA', 'Google'],
    slug: {
      es: 'gemini-live-duplex-escucha-mira-y-habla-al-mismo-tiempo-comparado-con-gemini-live-1',
      en: 'gemini-live-duplex-1-vs-gemini-live-1-listens-watches-and-talks-at-once',
      pt: 'gemini-live-duplex-1-escuta-ve-e-fala-ao-mesmo-tempo-comparado-com-gemini-live-1',
    },
    titulo: {
      es: `Gemini Live Duplex 1 contra Gemini Live 1: la voz de Google que te escucha y ve tu cámara mientras habla, ¿cuál puedes usar en español?`,
      en: `Gemini Live Duplex 1 vs. Gemini Live 1: which Google voice model can you use in Spanish or Portuguese?`,
      pt: `Gemini Live Duplex 1 contra Gemini Live 1: qual voz do Google você pode usar em português?`,
    },
    resumen: {
      es: `Google lanzó el 16 de diciembre de 2026 dos modelos de voz. Duplex 1 escucha, mira la cámara o la pantalla y habla al mismo tiempo, pero está optimizado para inglés y solo está para programadores. Live 1 maneja más de 70 idiomas y sí llega a la app de Gemini.`,
      en: `Google released two voice models on December 16, 2026. Duplex 1 listens, watches a camera or screen and speaks at once, but is English-optimized and developer-only. Live 1 supports 70+ languages and is in the Gemini app.`,
      pt: `O Google lançou dois modelos de voz em 16 de dezembro de 2026. O Duplex 1 escuta, vê a câmera e fala ao mesmo tempo, mas é otimizado para inglês e só para desenvolvedores. O Live 1 suporta mais de 70 idiomas e está no app Gemini.`,
    },
    cuerpo: {
      es: `## Cara a cara

| | Gemini Live Duplex 1 | Gemini Live 1 |
|---|---|---|
| Qué hace | Escucha, ve cámara o pantalla y habla a la vez; puede interrumpir y dar señales breves | Conversación por turnos, voz más cálida, mejor para tareas con varios pasos |
| Idiomas | Optimizado para inglés | Más de 70 idiomas |
| Dónde | Google AI Studio y API Live Interactions | App de Gemini, AI Studio y API |
| Ranking | Primer lugar en el índice de voz a voz de Artificial Analysis | Tercer lugar |
| Marca de agua | SynthID en el audio | SynthID en el audio |

## ¿Cuál puedo usar en México o Brasil?

En la app de Gemini, solo Live 1. Duplex 1 es para programadores y funciona mejor en inglés, así que una conversación en español puede salir menos natural. Ninguna fuente publicó el precio por minuto; Google solo dice que la entrada en caché tiene 95 % de descuento.

## Qué significa "full duplex"

En una llamada normal entre personas, hablamos y escuchamos al mismo tiempo. Los asistentes de voz anteriores esperaban su turno. Duplex 1 rompe esa regla: puede decir "ajá" mientras hablas o corregirte si ve algo en tu cámara.

## Para qué sirve en la región

Centros de llamadas en Colombia, México y República Dominicana, que atienden clientes de EE. UU. en inglés, son los primeros que pueden probarlo. Para atención en español, Live 1 es hoy la opción realista.

## Nuestro análisis

Google reemplazó a Gemini 4 Live apenas 14 días después de lanzarlo. Ese ritmo complica a las empresas que construyen sobre estos modelos: conviene diseñar pensando en que el modelo cambiará pronto.`,
      en: `## Side by side

| | Gemini Live Duplex 1 | Gemini Live 1 |
|---|---|---|
| What it does | Listens, watches camera or screen and speaks at once; can interject | Turn-based, warmer voice, better multi-step tool calls |
| Languages | English-optimized | 70+ languages |
| Where | Google AI Studio, Live Interactions API | Gemini app, AI Studio, API |
| Ranking | #1 on Artificial Analysis speech-to-speech index | #3 |
| Watermark | SynthID audio | SynthID audio |

## Which works in Spanish or Portuguese?

In the Gemini app, only Live 1. Duplex 1 is developer-only and English-first. No per-minute price has been published; Google cites a 95% discount on cached input.

## Who in Latin America benefits

Call centers in Colombia, Mexico and the Dominican Republic serving US customers in English are natural early testers. For Spanish service, Live 1 is the realistic choice today.

## Our take

Google replaced Gemini 4 Live just 14 days after launching it. Builders should expect models to change quickly.`,
      pt: `## Lado a lado

| | Gemini Live Duplex 1 | Gemini Live 1 |
|---|---|---|
| O que faz | Escuta, vê câmera ou tela e fala ao mesmo tempo | Conversa por turnos, voz mais natural |
| Idiomas | Otimizado para inglês | Mais de 70 idiomas |
| Onde | Google AI Studio e API | App Gemini, AI Studio e API |
| Ranking | 1º no índice de voz da Artificial Analysis | 3º |

## Qual funciona em português?

No app Gemini, só o Live 1. O Duplex 1 é para desenvolvedores e prioriza o inglês. O preço por minuto não foi divulgado.

## Nossa análise

O Google trocou o Gemini 4 Live 14 dias depois de lançá-lo. Quem desenvolve sobre esses modelos deve esperar mudanças rápidas.`,
    },
    fuentes: [
      { nombre: 'The Decoder: Google releases Gemini Live 1 and Gemini Live Duplex 1 (17 dic 2026)', url: 'https://the-decoder.com/google-releases-gemini-live-1-and-gemini-live-duplex-1-for-voice-and-video-conversations/' },
      { nombre: '9to5Google: Google launches upgraded Gemini Live 1 just 14 days after its last audio model (16 dic 2026)', url: 'https://9to5google.com/2026/12/16/gemini-live-duplex-1/' },
      { nombre: 'The New Stack: Gemini Live Duplex 1 can listen, watch, and talk at the same time', url: 'https://thenewstack.io/gemini-live-duplex-voice/' },
    ],
    relacionados: [{ pais: 'co' }, { mx: true }, { pais: 'do' }, { pais: 'br' }],
  },

  {
    id: 'adobe-apagar-ia-generativa-photoshop-lightroom',
    seccion: 'herramientas',
    tipo: 'NewsArticle',
    presentacion: 'guia',
    fecha: '2026-12-17',
    temas: ['Adobe', 'Photoshop', 'Lightroom', 'IA generativa', 'C2PA'],
    ficha: {
      titulo: { es: 'Lo que necesitas', en: 'What you need', pt: 'O que você precisa' },
      filas: {
        es: [['Photoshop', 'Versión 28.1 o posterior (escritorio y web)'], ['Lightroom Classic', 'Versión 16.1 o posterior'], ['Lightroom', 'Versión 10.1 o posterior'], ['Viene', 'Encendida por defecto'], ['Después', 'Illustrator e InDesign en enero; Premiere y After Effects en primavera']],
        en: [['Photoshop', 'Version 28.1 or later (desktop and web)'], ['Lightroom Classic', 'Version 16.1 or later'], ['Lightroom', 'Version 10.1 or later'], ['Default', 'Generative AI on'], ['Next', 'Illustrator and InDesign in January; Premiere and After Effects in spring']],
        pt: [['Photoshop', 'Versão 28.1 ou posterior (desktop e web)'], ['Lightroom Classic', 'Versão 16.1 ou posterior'], ['Lightroom', 'Versão 10.1 ou posterior'], ['Padrão', 'IA generativa ligada'], ['Depois', 'Illustrator e InDesign em janeiro; Premiere e After Effects na primavera do hemisfério norte']],
      },
    },
    slug: {
      es: 'adobe-ya-deja-apagar-la-ia-generativa-en-photoshop-y-lightroom-como-hacerlo',
      en: 'adobe-lets-you-turn-off-generative-ai-in-photoshop-and-lightroom-how-to',
      pt: 'adobe-agora-deixa-desligar-a-ia-generativa-no-photoshop-e-lightroom-como-fazer',
    },
    titulo: {
      es: `Adobe ya deja apagar la IA generativa en Photoshop y Lightroom: cómo hacerlo y qué sigue funcionando`,
      en: `Adobe now lets you switch off generative AI in Photoshop and Lightroom: how, and what still works`,
      pt: `A Adobe agora deixa desligar a IA generativa no Photoshop e no Lightroom: como fazer e o que continua funcionando`,
    },
    resumen: {
      es: `Desde el 16 de diciembre de 2026, Photoshop y Lightroom tienen una casilla para apagar todas sus funciones de IA generativa, como Relleno generativo o Eliminar. Las herramientas de IA que no generan imágenes, como Seleccionar sujeto, siguen activas.`,
      en: `Since December 16, 2026, Photoshop and Lightroom have a checkbox that turns off all generative AI features such as Generative Fill and Generative Remove. Non-generative AI tools like Select Subject keep working.`,
      pt: `Desde 16 de dezembro de 2026, Photoshop e Lightroom têm uma opção para desligar toda a IA generativa, como Preenchimento generativo. Ferramentas de IA não generativas, como Selecionar assunto, continuam ativas.`,
    },
    cuerpo: {
      es: `## Cómo apagarla

1. Actualiza Photoshop a la versión 28.1, Lightroom Classic a la 16.1 o Lightroom a la 10.1 desde la app de Creative Cloud.
2. Abre las Preferencias del programa.
3. Busca la opción "Enable generative AI features" (habilitar funciones de IA generativa).
4. Quita la marca de la casilla.
5. Reinicia el programa si las herramientas no cambian de inmediato.

## Qué se apaga y qué no

Se apagan Relleno generativo y Expansión generativa en Photoshop y Eliminación generativa en Lightroom. Siguen funcionando las herramientas de IA que no crean imágenes, como Seleccionar sujeto o las máscaras de Lightroom. En Photoshop, las funciones apagadas se ven en gris.

## Lo que la casilla no hace

No borra los metadatos de IA que ya tengan tus archivos, ni apaga la IA de plugins de terceros. Adobe agrega automáticamente metadatos C2PA a lo que creas o editas con IA generativa.

## ¿Por qué le importa a fotógrafos de Latinoamérica?

Concursos de fotografía, periódicos y agencias suelen prohibir imágenes alteradas con IA. Con la casilla apagada evitas usar una función generativa por error. Además, en Brasil el TSE exige avisar el uso de IA en propaganda electoral.

## Nuestro análisis

Adobe reconoce que la casilla cubre "solo parte" de lo que pidieron los usuarios. Aun así, es una señal: las empresas empiezan a tratar la IA como algo opcional, no impuesto.`,
      en: `## How to turn it off

1. Update to Photoshop 28.1, Lightroom Classic 16.1 or Lightroom 10.1 via Creative Cloud.
2. Open the app's Preferences.
3. Find "Enable generative AI features."
4. Uncheck the box.
5. Restart the app if tools do not change right away.

## What turns off and what does not

Generative Fill and Generative Expand in Photoshop and Generative Remove in Lightroom turn off. Non-generative AI tools such as Select Subject and Lightroom masking keep working.

## What the switch does not do

It does not remove existing AI metadata from files or disable AI in third-party plugins. Adobe adds C2PA metadata automatically to content made or modified with generative AI.

## Why it matters

Photo contests, newspapers and agencies across the Americas often ban AI-altered images. Turning the box off prevents accidental use of a generative tool.`,
      pt: `## Como desligar

1. Atualize para Photoshop 28.1, Lightroom Classic 16.1 ou Lightroom 10.1 pelo Creative Cloud.
2. Abra as Preferências do programa.
3. Procure "Enable generative AI features".
4. Desmarque a opção.
5. Reinicie o programa se as ferramentas não mudarem.

## O que desliga

Preenchimento generativo, Expansão generativa e Remoção generativa. Selecionar assunto e as máscaras do Lightroom continuam.

## O que não faz

Não apaga metadados de IA já existentes nem desliga IA de plugins de terceiros.

## Por que importa no Brasil

Concursos, jornais e agências costumam proibir imagens alteradas com IA, e o TSE exige aviso de IA na propaganda eleitoral. Com a opção desligada, você evita usar IA por engano.`,
    },
    fuentes: [
      { nombre: 'Adobe Blog: Expanding choice, control and transparency over Generative AI across Creative Cloud (16 dic 2026)', url: 'https://blog.adobe.com/en/publish/2026/12/16/expanding-choice-control-transparency-over-generative-ai-across-creative-cloud' },
      { nombre: 'TechCrunch: Adobe will let Photoshop and Lightroom users turn off generative AI (16 dic 2026)', url: 'https://techcrunch.com/2026/12/16/adobe-will-let-photoshop-and-lightroom-users-turn-off-generative-ai/' },
      { nombre: 'PetaPixel: Adobe Adds Generative AI Kill Switch to Lightroom and Photoshop (16 dic 2026)', url: 'https://petapixel.com/2026/12/16/adobe-adds-generative-ai-kill-switch-to-lightroom-and-photoshop/' },
    ],
    relacionados: [{ mx: true }, { pais: 'br' }, { pais: 'ar' }, { pais: 'co' }],
  },
];
