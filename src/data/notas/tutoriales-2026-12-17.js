// Sección Tutoriales: tanda del 17 de diciembre de 2026 (temas aprobados por noe).
// Tipo de cambio usado (15 dic 2026, el mismo del resto del sitio): 19.80 MXN, 5.78 BRL y 3,502.50 COP por dólar.

export default [
  {
    id: 'claude-code-por-voz-como-usarlo',
    seccion: 'tutoriales',
    tipo: 'NewsArticle',
    presentacion: 'guia',
    fecha: '2026-12-17',
    temas: ['Claude Code', 'Anthropic', 'Voz', 'Programación con IA'],
    ficha: {
      titulo: { es: 'Antes de empezar', en: 'Before you start', pt: 'Antes de começar' },
      filas: {
        es: [['Planes', 'Pro, Max, Ultra y Team (beta); Pro cuesta 20 dólares, unos 396 pesos al mes'], ['Dónde', 'App de escritorio de Claude (pestaña Code) y claude.ai/code'], ['Navegadores', 'Chrome, Safari, Edge y Opera'], ['Aún no', 'Terminal, VS Code y apps del celular'], ['Idiomas', 'Anthropic no ha publicado la lista']],
        en: [['Plans', 'Pro, Max, Ultra and Team (beta)'], ['Where', 'Claude desktop app (Code tab) and claude.ai/code'], ['Browsers', 'Chrome, Safari, Edge, Opera'], ['Not yet', 'Terminal, VS Code, mobile apps'], ['Languages', 'Anthropic has not published a list']],
        pt: [['Planos', 'Pro, Max, Ultra e Team (beta); o Pro custa US$ 20, cerca de R$ 116 por mês'], ['Onde', 'App de desktop do Claude (aba Code) e claude.ai/code'], ['Navegadores', 'Chrome, Safari, Edge e Opera'], ['Ainda não', 'Terminal, VS Code e celular'], ['Idiomas', 'A Anthropic não publicou a lista']],
      },
    },
    slug: {
      es: 'como-usar-claude-code-hablando-paso-a-paso',
      en: 'how-to-talk-to-claude-code-voice-step-by-step',
      pt: 'como-usar-o-claude-code-falando-passo-a-passo',
    },
    titulo: {
      es: `Cómo usar Claude Code hablando: guía paso a paso del nuevo botón "Talk to Claude"`,
      en: `How to use Claude Code by voice: a step-by-step guide to "Talk to Claude"`,
      pt: `Como usar o Claude Code falando: passo a passo do novo botão "Talk to Claude"`,
    },
    resumen: {
      es: `Desde el 15 de diciembre de 2026, Claude Code permite conversar en voz alta mientras programa, en beta para los planes Pro, Max, Ultra y Team. Funciona en la app de escritorio y en claude.ai/code. Aquí los pasos y cómo evitar errores al hablarle.`,
      en: `Since December 15, 2026, Claude Code lets you talk out loud while it works, in beta for Pro, Max, Ultra and Team. It runs in the desktop app and at claude.ai/code. Here are the steps and how to avoid mistakes.`,
      pt: `Desde 15 de dezembro de 2026, o Claude Code permite conversar em voz alta enquanto programa, em beta para os planos Pro, Max, Ultra e Team. Veja o passo a passo.`,
    },
    cuerpo: {
      es: `## Paso a paso

1. Abre la app de escritorio de Claude en la pestaña Code, o entra a claude.ai/code.
2. Abre una sesión, local o en la nube, sobre tu proyecto.
3. Haz clic en el botón de onda de sonido "Talk to Claude" en la caja de texto. Si no lo ves, tu cuenta aún no lo tiene.
4. Di tu objetivo, después tus límites y lo que ya intentaste.
5. Responde en pantalla los permisos, las aprobaciones de plan y las preguntas.
6. Termina con "End call".

## No es lo mismo que /voice

El comando /voice, que existe desde marzo, solo dicta: convierte tu voz en texto en la terminal o en VS Code, acepta 20 idiomas y no gasta tokens, pero no te contesta. "Talk to Claude" es una conversación: Claude te responde en voz alta.

## Consejos para que no te entienda mal

- Pídele que te repita en voz alta lo que entendió antes de editar archivos.
- Empieza en modo Plan para poder detenerlo antes de cualquier cambio.
- Un "sí" hablado no es una aprobación: aprueba con clic.
- Revisa el diff, no solo el resumen hablado.
- No digas contraseñas ni claves en voz alta.

## ¿Funciona en español?

Anthropic no ha publicado qué idiomas entiende en llamadas. Si tu acento o los nombres de tu código se confunden, combina: habla la idea general y escribe los nombres exactos.

## Para quién sirve en Latinoamérica

Para programadores que trabajan de forma remota para empresas de EE. UU. y para quien aprende a programar y prefiere explicar en voz lo que quiere hacer.`,
      en: `## Step by step

1. Open the Claude desktop app's Code tab or go to claude.ai/code.
2. Start a local or cloud session on your project.
3. Click the sound-wave "Talk to Claude" button in the prompt box. If you do not see it, your account does not have it yet.
4. State your goal, then constraints, then what you already tried.
5. Answer permission prompts, plan approvals and questions on screen.
6. Finish with "End call."

## Not the same as /voice

The /voice command, available since March, only dictates: it turns speech into text in the terminal or VS Code, supports 20 languages and uses no tokens, but does not talk back.

## Tips

- Ask for a spoken recap before it edits files.
- Start in Plan mode.
- A spoken "yes" is not an approval; click.
- Check the diff, not the spoken summary.
- Never say passwords or keys out loud.

## Spanish and Portuguese

Anthropic has not published supported languages for calls. Bilingual developers in the US and Latin America can speak the general idea and type exact names.`,
      pt: `## Passo a passo

1. Abra a aba Code do app de desktop do Claude ou acesse claude.ai/code.
2. Inicie uma sessão local ou na nuvem no seu projeto.
3. Clique no botão de onda sonora "Talk to Claude" na caixa de texto.
4. Diga o objetivo, as restrições e o que já tentou.
5. Responda na tela permissões, aprovações de plano e perguntas.
6. Encerre com "End call".

## Diferença para o /voice

O /voice só dita: transforma voz em texto no terminal ou no VS Code, aceita 20 idiomas e não responde. O "Talk to Claude" é uma conversa.

## Dicas

- Peça um resumo falado antes de qualquer edição.
- Comece no modo Plan.
- Um "sim" falado não é aprovação: clique.
- Não diga senhas em voz alta.

## Funciona em português?

A Anthropic não publicou os idiomas das chamadas. Fale a ideia geral e digite os nomes exatos do código.`,
    },
    fuentes: [
      { nombre: 'Sulat: Claude Code adds voice conversations on desktop and web (16 dic 2026)', url: 'https://news.sulat.com/2026/12/16/claude-code-voice/' },
      { nombre: 'Agentpedia: Claude Code Voice Conversations, how Talk to Claude works', url: 'https://agentpedia.codes/blog/claude-code-voice-conversation-guide' },
      { nombre: 'Denker: Claude Code Voice, /voice dictation and ways to talk back', url: 'https://www.denker.ai/blog/claude-code-voice' },
    ],
    relacionados: [{ mx: true }, { pais: 'co' }, { pais: 'ar' }, { pais: 'br' }],
  },

  {
    id: 'quitar-meta-ai-whatsapp',
    seccion: 'tutoriales',
    tipo: 'NewsArticle',
    presentacion: 'preguntas',
    fecha: '2026-12-17',
    temas: ['Meta AI', 'WhatsApp', 'Privacidad'],
    slug: {
      es: 'como-quitar-o-silenciar-meta-ai-en-whatsapp-lo-que-si-funciona',
      en: 'can-you-remove-meta-ai-from-whatsapp-what-actually-works',
      pt: 'como-tirar-ou-silenciar-a-meta-ai-no-whatsapp-o-que-funciona',
    },
    titulo: {
      es: `¿Se puede quitar Meta AI de WhatsApp? Lo que sí funciona para silenciarla y borrar tus datos`,
      en: `Can you remove Meta AI from WhatsApp? What actually works to mute it and delete your data`,
      pt: `Dá para tirar a Meta AI do WhatsApp? O que funciona para silenciá-la e apagar seus dados`,
    },
    resumen: {
      es: `No hay un botón oficial para quitar Meta AI de WhatsApp. Sí puedes borrar o archivar su chat, silenciarla, borrar lo que guardó con /reset-ai y bloquearla en grupos con la privacidad avanzada. Es de las preguntas más buscadas en México.`,
      en: `There is no official switch to remove Meta AI from WhatsApp. You can delete or archive its chat, mute it, wipe stored data with /reset-ai and block it in groups with advanced chat privacy.`,
      pt: `Não existe botão oficial para tirar a Meta AI do WhatsApp. Dá para apagar ou arquivar o chat, silenciar, apagar os dados com /reset-ai e bloqueá-la em grupos com a privacidade avançada.`,
    },
    cuerpo: {
      es: `## ¿Se puede desactivar Meta AI por completo?

No. A diciembre de 2026 no hay un ajuste oficial para quitar el círculo azul y morado ni la barra "Pregunta a Meta AI o busca". Lo que se puede hacer es reducirla al mínimo.

## ¿Meta lee mis chats normales?

Según las guías revisadas, Meta AI solo recibe los mensajes que le mandas a ella o los que la mencionan con @Meta AI en un grupo. Tus chats personales siguen cifrados de extremo a extremo.

## ¿Cómo borro su chat?

En la lista de chats, mantén presionado el chat de Meta AI y elige "Eliminar chat" o "Archivar chat".

## ¿Cómo borro lo que guardó de mí?

Escribe /reset-ai dentro del chat de Meta AI para borrar los datos de esa conversación. Con /reset-all-ais borras todos tus chats con Meta AI, incluidos los de grupos.

## ¿Cómo la silencio?

Abre el chat, toca el nombre de Meta AI, elige Silenciar y luego "Siempre".

## ¿Y en los grupos?

Cualquier miembro puede mencionarla. Si activas la privacidad avanzada del chat en la configuración del grupo, se bloquean las funciones de IA, incluida la mención a Meta AI.

## ¿Qué más reviso?

En Ajustes, Centro de cuentas, revisa si tu WhatsApp está ligado a Facebook o Instagram, porque Meta AI puede usar esa información.

## ¿Qué dice la ley en México?

La ley de datos personales te da derechos ARCO: acceder, rectificar, cancelar y oponerte al uso de tus datos. Puedes ejercerlos ante Meta. En la Unión Europea existe un formulario para oponerse a que Meta use tus datos para IA; en América Latina no hay uno equivalente anunciado.

## ¿Y Luzia o Zapia?

Desde el 14 de diciembre de 2026, Meta restringe en WhatsApp a asistentes de otras empresas como Luzia y Zapia, aunque en Brasil el CADE le ordenó permitirlos.`,
      en: `## Can Meta AI be fully turned off?

No. As of December 2026 there is no official setting to remove the blue-and-purple circle or the "Ask Meta AI or search" bar.

## Does Meta read my normal chats?

According to the guides reviewed, Meta AI only receives messages you send to it or that mention @Meta AI in a group. Personal chats remain end-to-end encrypted.

## How do I delete its chat?

Long-press the Meta AI chat in your list and choose "Delete chat" or "Archive chat."

## How do I delete what it stored?

Type /reset-ai in the Meta AI chat. /reset-all-ais clears all your Meta AI chats, including groups.

## How do I mute it?

Open the chat, tap Meta AI's name, choose Mute and "Always."

## What about groups?

Turn on advanced chat privacy in group settings to block AI features, including mentions of Meta AI.

## Anything else?

Under Settings, Accounts Center, check whether WhatsApp is linked to Facebook or Instagram.`,
      pt: `## Dá para desativar a Meta AI?

Não. Em dezembro de 2026 não há ajuste oficial para remover o círculo azul e roxo.

## A Meta lê minhas conversas?

Segundo os guias consultados, a Meta AI só recebe mensagens enviadas a ela ou que a mencionam com @Meta AI.

## Como apagar o chat?

Pressione o chat da Meta AI na lista e escolha "Apagar conversa" ou "Arquivar".

## Como apagar meus dados?

Digite /reset-ai no chat da Meta AI. Com /reset-all-ais, apaga todos os chats com a Meta AI.

## Como silenciar?

Abra o chat, toque no nome da Meta AI, escolha Silenciar e "Sempre".

## E nos grupos?

Ative a privacidade avançada da conversa nas configurações do grupo para bloquear recursos de IA.

## O que diz a LGPD?

A LGPD permite pedir acesso, correção e eliminação dos seus dados e se opor a tratamentos. O CADE também mandou a Meta liberar assistentes rivais, como a Luzia, no WhatsApp.`,
    },
    fuentes: [
      { nombre: 'Xataka: No, Meta AI de WhatsApp no se puede desactivar, pero así puedes hacer que moleste lo mínimo', url: 'https://www.xataka.com/basics/no-meta-ai-whatsapp-no-se-puede-desactivar-asi-puedes-hacer-que-moleste-minimo' },
      { nombre: 'TrucosMóvil: Cómo quitar Meta AI de WhatsApp, lo que funciona de verdad (2026)', url: 'https://trucosmovil.com/guias/desactivar-meta-ai-whatsapp/' },
      { nombre: 'B2Chat: ¿Se puede quitar Meta AI de WhatsApp? 5 formas de limitarlo', url: 'https://www.b2chat.io/blog/whatsapp/como-quitar-meta-ai-whatsapp/' },
    ],
    relacionados: [{ mx: true }, { pais: 'br' }, { pais: 'co' }, { pais: 'ar' }, { pais: 'pe' }],
  },

  {
    id: 'chatgpt-dots-correo-dotmail',
    seccion: 'tutoriales',
    tipo: 'NewsArticle',
    presentacion: 'tecnica',
    fecha: '2026-12-17',
    temas: ['ChatGPT', 'ChatGPT Dots', 'Dotmail', 'OpenAI', 'Agentes de IA'],
    ficha: {
      titulo: { es: 'Dotmail en datos', en: 'Dotmail at a glance', pt: 'Dotmail em números' },
      filas: {
        es: [['Qué es', 'Un correo @dotmail.com propio para cada "dot" de ChatGPT'], ['Desde', '8 de diciembre de 2026'], ['Planes', 'Pro y Business; Plus "pronto", sin fecha'], ['Dirección', 'Hasta 30 caracteres; no se puede cambiar después'], ['Límite', 'El dot no puede escribir primero a otra persona'], ['Aviso', 'Cada correo lleva un aviso de asistente de IA que no se puede quitar']],
        en: [['What', 'A personal @dotmail.com address for each ChatGPT dot'], ['Since', 'December 8, 2026'], ['Plans', 'Pro and Business; Plus "coming soon"'], ['Address', 'Up to 30 characters; cannot be changed later'], ['Limit', 'A dot cannot start a new email to someone else'], ['Notice', 'Every email carries a non-removable AI-assistant notice']],
        pt: [['O que é', 'Um e-mail @dotmail.com para cada "dot" do ChatGPT'], ['Desde', '8 de dezembro de 2026'], ['Planos', 'Pro e Business; Plus "em breve"'], ['Endereço', 'Até 30 caracteres; não pode ser alterado'], ['Limite', 'O dot não pode iniciar e-mail para outra pessoa'], ['Aviso', 'Todo e-mail traz aviso de assistente de IA']],
      },
    },
    slug: {
      es: 'como-darle-correo-propio-a-tu-dot-de-chatgpt-dotmail-paso-a-paso',
      en: 'how-to-give-your-chatgpt-dot-its-own-email-dotmail',
      pt: 'como-dar-um-email-proprio-ao-seu-dot-do-chatgpt-dotmail',
    },
    titulo: {
      es: `ChatGPT Dots: qué son y cómo darle a tu dot su propio correo @dotmail.com, paso a paso`,
      en: `ChatGPT Dots: what they are and how to give your dot its own @dotmail.com address`,
      pt: `ChatGPT Dots: o que são e como dar ao seu dot um e-mail @dotmail.com`,
    },
    resumen: {
      es: `Los "dots" son agentes de ChatGPT que trabajan siempre encendidos. Desde el 8 de diciembre de 2026, en los planes Pro y Business, cada dot puede tener su propio correo @dotmail.com para recibir tareas reenviadas. "ChatGPT Dots" sube 5,000 % en búsquedas en Argentina.`,
      en: `Dots are always-on ChatGPT agents. Since December 8, 2026, on Pro and Business, each dot can have its own @dotmail.com address to receive forwarded tasks.`,
      pt: `Os "dots" são agentes do ChatGPT sempre ligados. Desde 8 de dezembro de 2026, nos planos Pro e Business, cada dot pode ter seu e-mail @dotmail.com.`,
    },
    cuerpo: {
      es: `## Cómo activarlo

1. Abre ChatGPT en la web o en la app de escritorio.
2. Entra al perfil de tu dot y elige Personalizar.
3. En Información de contacto, junto a Correo, toca Configurar.
4. Escribe la dirección que quieres: minúsculas, números, guiones o puntos, hasta 30 caracteres. Piénsala bien porque no se puede cambiar.
5. También puedes pedirle al dot, en el chat, que la configure por ti.

## Cómo usarlo

Reenvía un correo a la dirección de tu dot o ponlo en copia. El dot responde a todos los que estén en Para y CC, después de una revisión automática de su borrador. Si la revisión pasa, envía sin preguntarte. Solo tú puedes darle instrucciones.

## Cuidado con los datos de otros

Los correos reenviados pueden quedar en la memoria del dot, incluidos datos de otras personas del hilo. En México, la ley de datos personales te hace responsable de compartir datos de terceros: avisa a tus clientes si usas un asistente de IA.

## ¿Qué plan necesito?

Pro o Business. OpenAI dice que llegará a Plus "pronto", sin fecha, y los cobra en dólares con tarjeta internacional.

## ¿Funciona en español?

El dot entiende y responde correos en español. El aviso de "asistente de IA" que se agrega a cada correo no se puede quitar.`,
      en: `## How to set it up

1. Open ChatGPT on the web or desktop app.
2. Go to your dot's profile and choose Customize.
3. Under Contact info, next to Email, click Set up.
4. Choose an address: lowercase letters, numbers, hyphens or periods, up to 30 characters. It cannot be changed later.
5. Or ask the dot in chat to set it up.

## How to use it

Forward or CC your dot. It replies to everyone in To and CC after an automatic check of its draft; if the check passes, it sends without asking. Only you can give it instructions.

## Watch other people's data

Forwarded emails may stay in the dot's memory, including details about others in the thread.

## Which plan?

Pro or Business. OpenAI says Plus is "coming soon," with no date.`,
      pt: `## Como ativar

1. Abra o ChatGPT na web ou no app de desktop.
2. Entre no perfil do dot e escolha Personalizar.
3. Em Informações de contato, ao lado de E-mail, clique em Configurar.
4. Escolha o endereço, com até 30 caracteres. Não dá para mudar depois.
5. Ou peça ao dot no chat que configure.

## Como usar

Encaminhe um e-mail ao dot ou coloque-o em cópia. Ele responde a todos após uma revisão automática do rascunho.

## Atenção à LGPD

E-mails encaminhados podem ficar na memória do dot, inclusive dados de terceiros. Pela LGPD, você responde pelo compartilhamento desses dados.

## Qual plano?

Pro ou Business. A OpenAI diz que o Plus terá "em breve", sem data, e a cobrança é em dólar, com IOF.`,
    },
    fuentes: [
      { nombre: 'OpenAI Help Center: Set up and use your dot’s email', url: 'https://help.openai.com/en/articles/20001732-set-up-and-use-your-dots-email' },
      { nombre: 'DataNorth: OpenAI gives ChatGPT dots their own email address', url: 'https://datanorth.ai/news/chatgpt-dots-own-email-address' },
      { nombre: 'Yahoo Tech: ChatGPT Dots Can Now Have Their Own Email Addresses', url: 'https://tech.yahoo.com/ai/chatgpt/articles/chatgpt-dots-now-own-email-161339128.html' },
    ],
    relacionados: [{ pais: 'ar' }, { mx: true }, { pais: 'us' }, { pais: 'br' }],
  },

  {
    id: 'videos-con-ia-gratis-opciones',
    seccion: 'tutoriales',
    tipo: 'NewsArticle',
    presentacion: 'comparativa',
    fecha: '2026-12-17',
    temas: ['Video con IA', 'Google Flow', 'Google Vids', 'Vidu', 'Kling'],
    slug: {
      es: 'como-hacer-videos-con-ia-gratis-tres-opciones-y-sus-limites',
      en: 'how-to-make-ai-videos-for-free-three-options-and-their-limits',
      pt: 'como-fazer-videos-com-ia-de-graca-tres-opcoes-e-limites',
    },
    titulo: {
      es: `Cómo hacer videos con IA gratis en diciembre de 2026: tres opciones que sí funcionan y sus límites`,
      en: `How to make AI videos for free in December 2026: three options that still work`,
      pt: `Como fazer vídeos com IA de graça em dezembro de 2026: três opções que funcionam`,
    },
    resumen: {
      es: `Veo ya no es gratis en la app de Gemini y Kling quitó sus créditos diarios gratis. Lo que queda: Google Flow, con 50 créditos al día; Google Vids, con tres videos de 15 segundos al mes, y Vidu, con créditos por entrar cada día y marca de agua.`,
      en: `Veo is no longer free in the Gemini app and Kling dropped its free daily credits. What remains: Google Flow (50 credits a day), Google Vids (three 15-second videos a month) and Vidu (daily login credits, watermarked).`,
      pt: `O Veo não é mais gratuito no app Gemini e o Kling tirou os créditos diários grátis. Sobram: Google Flow (50 créditos por dia), Google Vids (três vídeos de 15 segundos por mês) e Vidu (créditos diários, com marca d'água).`,
    },
    cuerpo: {
      es: `## Las tres opciones gratis

| | Google Flow | Google Vids | Vidu |
|---|---|---|---|
| Gratis | 50 créditos al día | 3 videos al mes | Créditos al registrarte y por entrar cada día |
| Rinde | Unos 5 clips de 4 a 8 segundos con Veo 3.1 Lite | Videos de 15 segundos | Depende del modelo |
| Calidad | 720p | 1080p | 540p en el modelo Q4 |
| Marca de agua | No confirmada | Solo invisible (SynthID) | Sí, visible |
| Uso comercial | Revisa los términos | Revisa los términos | No en el plan gratis |

Datos revisados por VideoDubber el 28 de noviembre de 2026.

## Cómo empezar con Google Flow

1. Entra a Flow con tu cuenta de Google.
2. Escribe la escena en español: quién aparece, qué hace, dónde y cómo se mueve la cámara.
3. Elige Veo 3.1 Lite y la duración (4, 6 u 8 segundos).
4. Genera y descarga.

Evita las horas pico, de 8 a 11 de la mañana en Ciudad de México, cuando puede bloquear las generaciones gratis.

## Lo que ya no es gratis

- Veo dentro de la app de Gemini: ahora pide plan de pago.
- Kling: sin créditos diarios gratis; planes desde unos 10 dólares (198 pesos) al mes.
- Pika y Hailuo: sin créditos mensuales gratis.

## Consejo

Para un negocio, revisa el uso comercial antes de publicar un anuncio. Si haces videos de personas reales, pide permiso: suplantar a alguien puede ser delito en varios países de la región.`,
      en: `## The three free options

| | Google Flow | Google Vids | Vidu |
|---|---|---|---|
| Free | 50 credits a day | 3 videos a month | Sign-up and daily login credits |
| Output | About 5 clips of 4–8 s with Veo 3.1 Lite | 15-second videos | Varies by model |
| Quality | 720p | 1080p | 540p on Q4 |
| Watermark | Not confirmed | Invisible only (SynthID) | Yes, visible |
| Commercial use | Check terms | Check terms | Not on free plan |

Data checked by VideoDubber on November 28, 2026.

## No longer free

- Veo inside the Gemini app now needs a paid plan.
- Kling has no free daily credits; plans start around US$10 a month.
- Pika and Hailuo offer no monthly free credits.

## Tip

Check commercial terms before using clips in ads, and get consent before depicting real people.`,
      pt: `## As três opções grátis

| | Google Flow | Google Vids | Vidu |
|---|---|---|---|
| Grátis | 50 créditos por dia | 3 vídeos por mês | Créditos de cadastro e diários |
| Rende | Cerca de 5 clipes de 4 a 8 s | Vídeos de 15 s | Depende do modelo |
| Qualidade | 720p | 1080p | 540p |
| Marca d'água | Não confirmada | Só invisível | Sim, visível |

Dados verificados pela VideoDubber em 28 de novembro de 2026.

## O que deixou de ser grátis

- Veo no app Gemini.
- Kling, com planos a partir de US$ 10 (cerca de R$ 58) por mês.
- Pika e Hailuo.

## Dica

Evite horários de pico no Flow, entre 11h e 14h de Brasília. Para anúncios, confira os termos de uso comercial.`,
    },
    oferta: { nombre: 'Google Flow', empresa: 'Google', sistema: 'Web', planes: [['Gratis', 0]] },
    fuentes: [
      { nombre: 'VideoDubber: Best Free AI Video Generators in 2026 (actualizado nov 2026)', url: 'https://videodubber.ai/blogs/best-free-ai-video-generators/' },
      { nombre: 'Krea: The Best Free AI Video Generators in 2026', url: 'https://www.krea.ai/blog/best-free-ai-video-generators-in-2026' },
      { nombre: 'AI Comparison: Free AI Video Generators in 2026, 10 Best With Real Limits', url: 'https://aicomparison.ai/free-ai-video-generators/' },
    ],
    relacionados: [{ mx: true }, { pais: 'co' }, { pais: 'cl' }, { pais: 'br' }, { pais: 'pe' }],
  },

  {
    id: 'detectar-texto-escrito-por-ia',
    seccion: 'tutoriales',
    tipo: 'NewsArticle',
    presentacion: 'ranking',
    fecha: '2026-12-17',
    temas: ['Detector de IA', 'GPTZero', 'Turnitin', 'ZeroGPT', 'Educación'],
    ranking: {
      titulo: { es: 'Detectores con opción gratis o conocidos', en: 'Free or well-known detectors', pt: 'Detectores gratuitos ou conhecidos' },
      columnas: { es: ['Detector', 'Gratis', 'Lo que dice el fabricante'], en: ['Detector', 'Free', 'Vendor claim'], pt: ['Detector', 'Grátis', 'O que diz o fabricante'] },
      filas: {
        es: [['GPTZero', 'Hasta 10,000 palabras al mes', 'Máximo 1 % de falsos positivos'], ['ZeroGPT', 'Hasta 15,000 caracteres por análisis', '98.4 % de precisión'], ['Originality.ai', 'Créditos limitados', 'No publica cifra'], ['Turnitin', 'Solo por escuela', 'Menos de 1 % de falsos positivos en ciertos casos']],
        en: [['GPTZero', 'Up to 10,000 words a month', 'At most 1% false positives'], ['ZeroGPT', 'Up to 15,000 characters per scan', '98.4% accuracy'], ['Originality.ai', 'Limited credits', 'No published figure'], ['Turnitin', 'Institutions only', 'Under 1% false positives in some cases']],
        pt: [['GPTZero', 'Até 10 mil palavras por mês', 'No máximo 1% de falsos positivos'], ['ZeroGPT', 'Até 15 mil caracteres por análise', '98,4% de precisão'], ['Originality.ai', 'Créditos limitados', 'Não publica número'], ['Turnitin', 'Só por instituição', 'Menos de 1% de falsos positivos em certos casos']],
      },
    },
    slug: {
      es: 'como-saber-si-un-texto-lo-escribio-una-ia-detectores-gratis-y-sus-errores',
      en: 'how-to-tell-if-ai-wrote-a-text-free-detectors-and-their-errors',
      pt: 'como-saber-se-um-texto-foi-escrito-por-ia-detectores-gratis-e-erros',
    },
    titulo: {
      es: `Cómo saber si un texto lo escribió una IA: detectores gratis, qué tanto se equivocan y qué hacer en lugar de confiar a ciegas`,
      en: `How to tell if AI wrote a text: free detectors, how often they are wrong, and what to do instead`,
      pt: `Como saber se um texto foi escrito por IA: detectores grátis, quanto erram e o que fazer`,
    },
    resumen: {
      es: `Las búsquedas de "detector de IA gratis" suben hasta 90 % en México. GPTZero y ZeroGPT tienen planes gratis, pero ningún detector prueba que un texto sea de IA: se equivocan más con textos cortos, en otros idiomas o editados. Aquí cómo usarlos sin cometer injusticias.`,
      en: `Searches for free AI detectors are up as much as 90% in Mexico. GPTZero and ZeroGPT have free plans, but no detector proves a text is AI-written; they err more on short, non-English or edited texts.`,
      pt: `GPTZero e ZeroGPT têm planos grátis, mas nenhum detector prova que um texto é de IA: erram mais em textos curtos, em outros idiomas ou editados.`,
    },
    cuerpo: {
      es: `## Cómo usar un detector

1. Pega un texto de al menos 300 palabras; con textos cortos el error sube.
2. Pásalo por dos detectores distintos, no por uno solo.
3. Lee el resultado como una probabilidad, no como una prueba.
4. Si sale alto, platica con la persona: pídele que explique cómo lo escribió o que muestre el historial de versiones del documento.
5. Nunca sanciones ni despidas solo por el puntaje.

## ¿Qué tanto se equivocan?

El clasificador que lanzó OpenAI en 2023 fue retirado porque solo reconocía 26 % del texto de IA y marcaba como IA 9 % del texto humano. Un estudio de Liang y otros (2023) halló que varios detectores marcaban de forma sistemática como IA textos de personas que escriben en inglés como segunda lengua. Con un 1 % de falsos positivos, en una escuela que revisa 1,000 trabajos, unos 10 alumnos honestos saldrían señalados.

## ¿Funcionan en español?

La precisión baja en idiomas distintos del inglés. Las cifras que publican GPTZero o ZeroGPT son del propio fabricante, no mediciones independientes en español.

## Para maestros y empresas en Latinoamérica

En vez de perseguir el uso de IA, conviene tener una política escrita que diga cuándo se permite, avisar si se usará un detector y evaluar con ejercicios presenciales. En Ecuador, por ejemplo, despedir por falta de probidad exige el visto bueno del inspector del trabajo.

## ¿Y los "humanizadores"?

Las búsquedas de "humanizar texto IA" también crecen. Que existan herramientas para engañar a los detectores es una razón más para no confiar solo en ellos.`,
      en: `## How to use a detector

1. Paste at least 300 words; error rises on short texts.
2. Run two different detectors.
3. Treat the score as a probability, not proof.
4. If it is high, talk to the writer and ask for version history.
5. Never sanction anyone on the score alone.

## How often are they wrong?

OpenAI retired its 2023 classifier because it caught only 26% of AI text and flagged 9% of human text. Liang et al. (2023) found detectors systematically flagged writing by non-native English speakers. At a 1% false-positive rate, about 10 of every 1,000 honest papers get flagged.

## In Spanish or Portuguese

Accuracy drops outside English, and vendor figures are self-reported.

## For teachers and employers

Have a written AI policy, disclose detector use and assess with supervised tasks.`,
      pt: `## Como usar um detector

1. Use textos de pelo menos 300 palavras.
2. Passe por dois detectores.
3. Leia o resultado como probabilidade, não prova.
4. Se der alto, converse com a pessoa e peça o histórico de versões.
5. Nunca puna só pelo número.

## Quanto erram?

O classificador da OpenAI de 2023 foi retirado porque reconhecia só 26% do texto de IA e marcava 9% do texto humano. Um estudo de Liang e colegas (2023) mostrou que detectores marcavam textos de quem escreve inglês como segunda língua.

## Funcionam em português?

A precisão cai fora do inglês, e os números divulgados são dos próprios fabricantes.`,
    },
    fuentes: [
      { nombre: 'ADVISE.ia: Detector de IA, qué tan confiables son GPTZero, Turnitin y los demás (nov 2026)', url: 'https://advise.ec/guias/detector-de-ia/' },
      { nombre: 'Academia de IA: Los 10 mejores detectores de inteligencia artificial en 2026', url: 'https://academiadeia.es/detectores-inteligencia-artificial/' },
      { nombre: 'Ahrefs: ¿Qué sentido tienen los detectores de IA?', url: 'https://ahrefs.com/blog/es/que-sentido-tienen-detectores-de-ia' },
    ],
    relacionados: [{ mx: true }, { pais: 'ec' }, { pais: 'co' }, { pais: 'cl' }, { pais: 'br' }],
  },
];
