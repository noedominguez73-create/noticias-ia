// Sección Tutoriales: guías publicadas el 15 de diciembre de 2026.
// Cada paso sale de la documentación oficial enlazada en `fuentes`. No inventamos menús.

export default [
  {
    id: 'tutorial-tope-gasto-api-openai',
    seccion: 'tutoriales',
    tipo: 'TechArticle',
    presentacion: 'guia',
    fecha: '2026-12-15',
    ficha: {
      titulo: { es: 'Lo básico', en: 'Basics', pt: 'O básico' },
      filas: {
        es: [['Para quién', 'Quien paga la API de OpenAI con tarjeta en dólares'], ['Dónde', 'platform.openai.com'], ['Tiempo', 'Unos 2 minutos'], ['Qué evita', 'Que un agente o un error te genere un cargo enorme']],
        en: [['Who', 'Anyone paying for the OpenAI API'], ['Where', 'platform.openai.com'], ['Time', 'About 2 minutes'], ['Prevents', 'A runaway agent or bug running up a huge bill']],
        pt: [['Para quem', 'Quem paga a API da OpenAI com cartão em dólar'], ['Onde', 'platform.openai.com'], ['Tempo', 'Cerca de 2 minutos'], ['O que evita', 'Que um agente ou erro gere uma cobrança enorme']],
      },
    },
    slug: {
      es: 'como-poner-un-tope-de-gasto-mensual-en-la-api-de-openai',
      en: 'how-to-set-a-monthly-spend-limit-on-the-openai-api',
      pt: 'como-definir-um-teto-de-gasto-mensal-na-api-da-openai',
    },
    titulo: {
      es: 'Cómo poner un tope de gasto mensual en la API de OpenAI antes de probar GPT-6.3 Astra',
      en: 'How to set a monthly spend limit on the OpenAI API before trying GPT-6.3 Astra',
      pt: 'Como definir um teto de gasto mensal na API da OpenAI antes de testar o GPT-6.3 Astra',
    },
    resumen: {
      es: 'GPT-6.3 Astra puede trabajar horas en un problema y gastar millones de tokens. Esta guía, basada en la documentación oficial de OpenAI, explica cómo fijar un límite mensual para toda la organización o por proyecto, y qué pasa cuando se alcanza.',
      en: 'GPT-6.3 Astra can work on a problem for hours and burn millions of tokens. This guide, based on OpenAI\'s official docs, shows how to set a monthly limit for your organization or per project, and what happens when you hit it.',
      pt: 'O GPT-6.3 Astra pode trabalhar horas num problema e gastar milhões de tokens. Este guia, baseado na documentação oficial da OpenAI, mostra como definir um limite mensal para a organização ou por projeto, e o que acontece quando ele é atingido.',
    },
    cuerpo: {
      es: `Con el [modo persistente de GPT-6.3 Astra](/es/noticias/openai-gpt-6-3-astra-precio-en-pesos-y-que-cambia/), un agente puede trabajar horas sin parar. Si pagas con tarjeta en dólares, un error puede costarte miles de pesos. OpenAI permite poner un tope.

## Tope para toda la organización

1. Entra a platform.openai.com y abre **Organization limits** (en la configuración de la organización).
2. En la sección **Spend**, haz clic en **Edit spend limit**.
3. Escribe tu **Monthly spend limit** en dólares. Por ejemplo, US$50 son unos 990 pesos al tipo de cambio del 15 de diciembre de 2026.
4. Activa **Enforce a hard limit** para que las solicitudes fallen al llegar al tope. Sin esto, solo es un aviso. OpenAI aclara que el bloqueo no es instantáneo: el gasto registrado puede pasarse un poco del límite.
5. Haz clic en **Save**.

## Tope por proyecto

Sirve si tienes varios clientes o pruebas en la misma cuenta. Entra a la configuración del proyecto, abre **Limits**, y repite los pasos 2 a 5 dentro de ese proyecto.

## Qué pasa al llegar al límite

Las solicitudes devuelven un error 429 con el código organization_spend_limit_exceeded o project_spend_limit_exceeded. Para seguir antes de que termine el mes, sube o quita el límite; si no, se reinicia con el siguiente ciclo mensual. Las alertas de gasto solo avisan, no detienen el tráfico.

## Consejo para pagos desde México o Brasil

Tu banco puede tardar en mostrar el cargo, y en Brasil se suma el IOF. Pon el tope un poco por debajo de lo que realmente quieres gastar. Esta recomendación es nuestra, no de OpenAI.`,
      en: `With [GPT-6.3 Astra's persistent mode](/en/news/openai-gpt-6-3-astra-specs-pricing-whats-new/), an agent can run for hours. A single mistake can get expensive. OpenAI lets you set a cap.

## Organization-wide cap

1. Go to platform.openai.com and open **Organization limits** in your organization settings.
2. Under **Spend**, click **Edit spend limit**.
3. Enter your **Monthly spend limit** in US dollars.
4. Turn on **Enforce a hard limit** so requests fail once you reach it. Without it, the limit is only a warning. OpenAI notes enforcement is not instantaneous, so recorded spend can slightly exceed the limit.
5. Click **Save**.

## Per-project cap

Useful if you run several clients or experiments in one account. Open the project's settings, choose **Limits**, and repeat steps 2 to 5 there.

## What happens at the limit

Requests return a 429 error with the code organization_spend_limit_exceeded or project_spend_limit_exceeded. To continue before the month ends, raise or remove the limit; otherwise it resets with the next monthly cycle. Spend alerts only notify you; they don't stop traffic.

## A tip for international cards

Card charges can post late, and banks outside the US may add foreign-transaction fees. Set the cap slightly below what you actually want to spend. This tip is ours, not OpenAI's.`,
      pt: `Com o [modo persistente do GPT-6.3 Astra](/pt/noticias/openai-gpt-6-3-astra-preco-em-reais-e-o-que-muda/), um agente pode trabalhar horas sem parar. Se você paga com cartão em dólar, um erro pode custar caro. A OpenAI permite definir um teto.

## Teto para a organização inteira

1. Entre em platform.openai.com e abra **Organization limits** nas configurações da organização.
2. Na seção **Spend**, clique em **Edit spend limit**.
3. Informe o **Monthly spend limit** em dólares. Por exemplo, US$ 50 são cerca de R$ 289 no câmbio de 15 de dezembro de 2026, sem IOF.
4. Ative **Enforce a hard limit** para que as requisições falhem ao chegar no teto. Sem isso, é só um aviso. A OpenAI avisa que o bloqueio não é instantâneo: o gasto registrado pode passar um pouco do limite.
5. Clique em **Save**.

## Teto por projeto

Abra as configurações do projeto, escolha **Limits** e repita os passos 2 a 5.

## O que acontece no limite

As requisições retornam erro 429 com o código organization_spend_limit_exceeded ou project_spend_limit_exceeded. Para continuar antes do fim do mês, aumente ou remova o limite; senão ele reinicia no próximo ciclo. Alertas de gasto só avisam, não bloqueiam.

## Dica para quem paga do Brasil

O IOF e o atraso na fatura fazem o gasto real parecer maior. Defina o teto um pouco abaixo do que você quer gastar. A dica é nossa, não da OpenAI.`,
    },
    fuentes: [
      { nombre: 'OpenAI API: Spend limits (documentación oficial)', url: 'https://developers.openai.com/api/docs/guides/spend-limits' },
      { nombre: 'OpenAI Help: Troubleshooting API usage and spend limits', url: 'https://help.openai.com/articles/6614457' },
    ],
    relacionados: [{ mx: true }, { pais: 'br' }, { pais: 'co' }],
  },

  {
    id: 'tutorial-primeros-pasos-claude-duet',
    seccion: 'tutoriales',
    tipo: 'TechArticle',
    presentacion: 'preguntas',
    fecha: '2026-12-15',
    slug: {
      es: 'claude-duet-primeros-pasos-conectar-correo-aprobar-y-pausar',
      en: 'claude-duet-getting-started-connect-approve-pause',
      pt: 'claude-duet-primeiros-passos-conectar-aprovar-e-pausar',
    },
    titulo: {
      es: 'Claude Duet paso a paso: cómo abrirlo, conectar tu correo, aprobar acciones y borrarlo',
      en: 'Claude Duet step by step: open it, connect your email, approve actions and delete it',
      pt: 'Claude Duet passo a passo: como abrir, conectar o e-mail, aprovar ações e apagar',
    },
    resumen: {
      es: 'Respuestas cortas, basadas en la ayuda oficial de Anthropic, para empezar con Claude Duet desde México o cualquier país de América donde se cobre tu plan: qué plan necesitas, dónde se abre, cómo conectar apps, cómo darle permisos y cómo pausarlo o borrar tus datos.',
      en: 'Short answers, based on Anthropic\'s official help, to get started with Claude Duet: which plan you need, where to open it, how to connect apps, how to grant permissions and how to pause it or delete your data.',
      pt: 'Respostas curtas, baseadas na ajuda oficial da Anthropic, para começar com o Claude Duet no Brasil: qual plano é preciso, onde abrir, como conectar apps, como dar permissões e como pausar ou apagar seus dados.',
    },
    cuerpo: {
      es: `## ¿Qué plan necesito?

Pro, Max, Ultra o Team. El plan gratis no sirve. En Team, un propietario de la organización tiene que activarlo. Está en 153 países según dónde se cobra tu plan; no en Reino Unido, Suiza ni el Espacio Económico Europeo. Precios en pesos en nuestra [nota de lanzamiento](/es/herramientas/claude-duet-agente-de-anthropic-precio-en-pesos-y-disponibilidad/).

## ¿Dónde lo abro?

En la web, en claude.ai/duet. También hay app para iPhone, Android y Mac, que se baja desde la página del producto en claude.com. Entra con tu cuenta de Claude.

## ¿Cómo le conecto mi correo y mi calendario?

Desde Duet, conecta correo, calendario y las apps que uses a diario. Las apps que ya habías conectado a Claude pasan solas. Cada conexión nueva la empiezas tú.

## ¿Cómo le pido algo?

Escribe o graba un mensaje de voz. Tu conversación principal sigue donde la dejaste.

## ¿Cómo apruebo lo que quiere hacer?

Cuando necesita una decisión, muestra una tarjeta con su recomendación. Elige **Allow once** para aprobar solo esa acción. Para una regla permanente, díselo o entra a **Settings > Rules**.

## ¿Cómo lo pauso?

En la configuración de Duet, elige **Pause all scheduled tasks**. Se detienen las tareas programadas, los avisos y el resumen de la mañana, pero tus datos se conservan.

## ¿Cómo borro mis datos?

- Web: **Settings > Account > Turn off Claude Duet**.
- iPhone y Android: **Settings > Turn off Claude Duet**.
- Mac: **Settings > Privacy and data**.

Después elige **Delete data** y deja la página abierta hasta que termine. Ojo: esto no borra la memoria guardada en tu cuenta de Claude; para que no busque en chats anteriores, apaga **Search and reference chats** en **Settings > Your Claude**.

## ¿Qué recomendamos antes de empezar?

Si tu correo es de trabajo, revisa primero con tu empresa: tendrá acceso a datos de clientes, y en México eso cae bajo la ley de protección de datos personales. Empieza con permisos de solo lectura donde se pueda. Esta recomendación es nuestra, no de Anthropic.`,
      en: `## Which plan do I need?

Pro, Max, Ultra or Team; Free isn't supported. On Team, an organization owner must turn it on. It's available in 153 countries based on where your plan is billed, but not the UK, Switzerland or the European Economic Area. Prices in our [launch story](/en/tools/claude-duet-anthropic-agent-price-and-availability/).

## Where do I open it?

On the web at claude.ai/duet, or with the iPhone, Android or Mac app from the product page on claude.com. Sign in with your Claude account.

## How do I connect my email and calendar?

Inside Duet, connect your email, calendar and other daily apps. Apps already connected to Claude carry over. You start each new connection yourself.

## How do I ask for something?

Type or record a voice message. Your main thread picks up where you left off.

## How do I approve actions?

When it needs a decision, it shows a card with its recommendation. Choose **Allow once** to approve just that action. For a standing rule, tell it, or go to **Settings > Rules**.

## How do I pause it?

In Duet's settings, choose **Pause all scheduled tasks**. Scheduled tasks, check-ins and the morning brief stop, and your data is kept.

## How do I delete my data?

- Web: **Settings > Account > Turn off Claude Duet**.
- iPhone and Android: **Settings > Turn off Claude Duet**.
- Mac: **Settings > Privacy and data**.

Then choose **Delete data** and keep the page open until it finishes. This doesn't erase memory saved to your Claude account; to stop it searching past chats, turn off **Search and reference chats** under **Settings > Your Claude**.

## What do we recommend first?

If it's a work inbox, check with your employer: it will see customer data. Start with read-only access where possible. This advice is ours, not Anthropic's.`,
      pt: `## Qual plano preciso?

Pro, Max, Ultra ou Team; o grátis não funciona. No Team, um proprietário da organização precisa ativar. Está em 153 países conforme o local de cobrança do plano, incluindo o Brasil, mas não no Reino Unido, Suíça e Espaço Econômico Europeu. Preços em reais na nossa [matéria de lançamento](/pt/ferramentas/claude-duet-agente-da-anthropic-preco-em-reais-e-disponibilidade/).

## Onde abro?

Na web, em claude.ai/duet, ou no app para iPhone, Android e Mac, baixado pela página do produto em claude.com. Entre com sua conta do Claude.

## Como conecto e-mail e agenda?

No Duet, conecte e-mail, agenda e os apps do dia a dia. Os apps já conectados ao Claude vêm junto. Cada conexão nova é você quem inicia.

## Como aprovo o que ele quer fazer?

Quando precisa de uma decisão, mostra um cartão com a recomendação. Escolha **Allow once** para aprovar só aquela ação. Para regra fixa, peça a ele ou vá em **Settings > Rules**.

## Como pauso?

Nas configurações do Duet, escolha **Pause all scheduled tasks**. Tarefas programadas, avisos e o resumo da manhã param, e os dados ficam guardados.

## Como apago meus dados?

- Web: **Settings > Account > Turn off Claude Duet**.
- iPhone e Android: **Settings > Turn off Claude Duet**.
- Mac: **Settings > Privacy and data**.

Depois escolha **Delete data** e deixe a página aberta até terminar. Isso não apaga a memória da sua conta do Claude.

## O que recomendamos antes?

Se o e-mail é do trabalho, combine antes com a empresa: o agente verá dados de clientes, protegidos pela LGPD. Comece com permissões só de leitura quando possível. A recomendação é nossa, não da Anthropic.`,
    },
    fuentes: [
      { nombre: 'Claude Help Center: Get started with Claude Duet (documentación oficial)', url: 'https://support.claude.com/en/articles/17631495-get-started-with-claude-duet' },
      { nombre: 'Anthropic: Claude Duet sin lista de espera (10 dic 2026)', url: 'https://claude.com/resources/articles/claude-duet-waitlist-lifted' },
    ],
    relacionados: [{ mx: true }, { pais: 'br' }, { pais: 'co' }, { pais: 'ar' }],
  },

  {
    id: 'tutorial-traduccion-de-voz-google-meet',
    seccion: 'tutoriales',
    tipo: 'TechArticle',
    presentacion: 'comparativa',
    fecha: '2026-12-15',
    slug: {
      es: 'como-activar-la-traduccion-de-voz-en-google-meet-y-que-plan-necesitas',
      en: 'how-to-turn-on-speech-translation-in-google-meet-and-which-plan-you-need',
      pt: 'como-ativar-a-traducao-de-voz-no-google-meet-e-qual-plano-precisa',
    },
    titulo: {
      es: 'Traducción de voz en Google Meet: cómo activarla en español y qué plan te da 90 minutos u 8 horas',
      en: 'Speech translation in Google Meet: how to turn it on and which plan gives you 90 minutes or 8 hours',
      pt: 'Tradução de voz no Google Meet: como ativar em português e qual plano dá 90 minutos ou 8 horas',
    },
    resumen: {
      es: 'Google Meet traduce tu voz en tiempo real al idioma de los demás, ahora con Gemini 4 Live Translate. El español y el portugués de Brasil están en la lista. Así se activa y esto es lo que permite cada plan, según la ayuda oficial de Google.',
      en: 'Google Meet translates your voice in real time into other participants\' language, now powered by Gemini 4 Live Translate. Spanish and Brazilian Portuguese are supported. Here\'s how to turn it on and what each plan allows, per Google\'s official help.',
      pt: 'O Google Meet traduz sua voz em tempo real para o idioma dos outros, agora com o Gemini 4 Live Translate. O português do Brasil e o espanhol estão na lista. Veja como ativar e o que cada plano permite, segundo a ajuda oficial do Google.',
    },
    cuerpo: {
      es: `Google mejoró la traducción de voz de Meet con Gemini 4 Live Translate, según su blog de novedades de Workspace del 3 de diciembre de 2026. La ayuda oficial de Meet confirma que el **español** y el **portugués de Brasil** están entre los idiomas.

## Cómo activarla en la computadora

1. Entra a la reunión. La traducción empieza apagada en cada junta.
2. Pasa el cursor sobre el botón de subtítulos y traducción, abajo de la pantalla.
3. Haz clic en **Translate speech** (Traducir voz).
4. La primera vez, elige el idioma en el que quieres escuchar y haz clic en **Next**.
5. Si quieres que los demás te escuchen traducido, haz clic en **Translate me**.

## Cuánto tiempo te da cada plan

| Plan | Minutos por reunión |
|---|---|
| Google AI Pro, Workspace Business Standard y Plus, Enterprise Standard y Plus, Frontline Plus, AI Pro for Education | 90 |
| Google AI Ultra, AI Expanded Access | 480 (8 horas) |
| Business Starter y cuentas personales gratis | No incluido |

En reuniones programadas, el anfitrión necesita un plan elegible. En llamadas directas, basta con que uno de los participantes lo tenga.

## Si eres administrador

En la Consola de administración: **Apps > Google Workspace > Google Meet > Gemini settings > Speech translation**, y marca la opción que permite activarla para todos. Esta ruta la reporta GPT Workspace, citando la ayuda de Google.

## Para qué sirve en la región

Una maquiladora de Juárez con clientes en Texas, un centro de llamadas en Colombia o un proveedor brasileño que vende a México pueden hacer juntas sin intérprete. Para negociaciones o contratos, conviene confirmar los puntos clave por escrito: una traducción automática puede equivocarse con cifras o términos técnicos. Este consejo es nuestro, no de Google.`,
      en: `Google upgraded Meet's speech translation with Gemini 4 Live Translate, according to its Workspace Updates blog on December 3, 2026. Meet's official help confirms **Spanish** and **Brazilian Portuguese** are supported.

## Turning it on (computer)

1. Join the meeting. Translation starts off in every meeting.
2. Hover over the captions & translation button at the bottom.
3. Click **Translate speech**.
4. The first time, choose the language you want to hear and click **Next**.
5. To have others hear you translated, click **Translate me**.

## Minutes per plan

| Plan | Minutes per meeting |
|---|---|
| Google AI Pro, Workspace Business Standard and Plus, Enterprise Standard and Plus, Frontline Plus, AI Pro for Education | 90 |
| Google AI Ultra, AI Expanded Access | 480 (8 hours) |
| Business Starter and free personal accounts | Not included |

For scheduled meetings the host needs an eligible plan; for direct calls, one participant does.

## For admins

Admin console: **Apps > Google Workspace > Google Meet > Gemini settings > Speech translation**, then check the option to allow it for everyone. This path is reported by GPT Workspace, citing Google's help.

## Cross-border use

A US company with a plant in Ciudad Juárez, a Colombian call center or a Brazilian supplier selling to Mexico can meet without an interpreter. For negotiations or contracts, confirm key points in writing; machine translation can get numbers or technical terms wrong. This advice is ours, not Google's.`,
      pt: `O Google melhorou a tradução de voz do Meet com o Gemini 4 Live Translate, segundo o blog de novidades do Workspace de 3 de dezembro de 2026. A ajuda oficial do Meet confirma o **português do Brasil** e o **espanhol** entre os idiomas.

## Como ativar no computador

1. Entre na reunião. A tradução começa desligada.
2. Passe o cursor sobre o botão de legendas e tradução, embaixo da tela.
3. Clique em **Translate speech** (Traduzir fala).
4. Na primeira vez, escolha o idioma em que quer ouvir e clique em **Next**.
5. Para que os outros ouçam você traduzido, clique em **Translate me**.

## Minutos por plano

| Plano | Minutos por reunião |
|---|---|
| Google AI Pro, Workspace Business Standard e Plus, Enterprise Standard e Plus, Frontline Plus, AI Pro for Education | 90 |
| Google AI Ultra, AI Expanded Access | 480 (8 horas) |
| Business Starter e contas pessoais grátis | Não incluído |

Em reuniões agendadas, o anfitrião precisa de plano elegível; em chamadas diretas, basta um participante.

## Para administradores

Console de administração: **Apps > Google Workspace > Google Meet > Gemini settings > Speech translation**, e marque a opção para liberar a todos. Caminho informado pelo GPT Workspace, citando a ajuda do Google.

## Uso no Brasil

Um fornecedor brasileiro que vende ao México ou uma empresa com clientes na Argentina pode fazer reuniões sem intérprete. Em negociações e contratos, confirme por escrito os pontos principais. A dica é nossa, não do Google.`,
    },
    fuentes: [
      { nombre: 'Google Meet Help: Speech translation (documentación oficial)', url: 'https://support.google.com/meet/answer/16221730?hl=en' },
      { nombre: 'Google Workspace Updates: Gemini 4 Live Translate en Meet (3 dic 2026)', url: 'https://workspaceupdates.googleblog.com/2026/12/faster-more-accurate-real-time-speech-translation-in-Google-Meet-with-Gemini-4-Live-Translate.html' },
      { nombre: 'GPT Workspace: Google Meet Translation With Gemini 4, Setup, Plans, and Limits', url: 'https://gpt.space/blog/google-meet-translation' },
    ],
    relacionados: [{ mx: true, estado: 'chihuahua' }, { pais: 'us', region: 'texas' }, { pais: 'co' }, { pais: 'br' }],
  },

  {
    id: 'tutorial-conectar-zapier-mcp-a-claude',
    seccion: 'tutoriales',
    tipo: 'TechArticle',
    presentacion: 'ficha',
    fecha: '2026-12-15',
    ficha: {
      titulo: { es: 'Requisitos', en: 'Requirements', pt: 'Requisitos' },
      filas: {
        es: [['Cuenta de Claude', 'Cualquier plan, incluido el gratis'], ['Cuenta de Zapier', 'Se puede crear durante el proceso'], ['Planes Team y Enterprise', 'Un propietario debe habilitar Zapier en la configuración de la organización'], ['Costo', 'Gratis hasta el 5 de enero de 2027; después, 1 tarea por llamada exitosa'], ['Tiempo', 'Unos 5 minutos']],
        en: [['Claude account', 'Any plan, including Free'], ['Zapier account', 'Can be created along the way'], ['Team and Enterprise', 'An owner must enable Zapier in organization settings'], ['Cost', 'Free until January 5, 2027; then 1 task per successful call'], ['Time', 'About 5 minutes']],
        pt: [['Conta do Claude', 'Qualquer plano, inclusive o grátis'], ['Conta Zapier', 'Pode ser criada no processo'], ['Planos Team e Enterprise', 'Um proprietário precisa habilitar o Zapier nas configurações da organização'], ['Custo', 'Grátis até 5 de janeiro de 2027; depois, 1 tarefa por chamada bem-sucedida'], ['Tempo', 'Cerca de 5 minutos']],
      },
    },
    slug: {
      es: 'como-conectar-zapier-a-claude-para-automatizar-sin-programar',
      en: 'how-to-connect-zapier-to-claude-to-automate-without-code',
      pt: 'como-conectar-o-zapier-ao-claude-para-automatizar-sem-programar',
    },
    titulo: {
      es: 'Cómo conectar Zapier a Claude para que tu asistente cree automatizaciones',
      en: 'How to connect Zapier to Claude so your assistant can build automations',
      pt: 'Como conectar o Zapier ao Claude para o assistente criar automações',
    },
    resumen: {
      es: 'Con Zapier MCP, Claude puede usar más de 10,000 apps y, desde diciembre de 2026, crear Zaps por ti. Esta guía, basada en la documentación oficial de Zapier, explica la conexión en cinco pasos y cuánto cuesta en tareas.',
      en: 'With Zapier MCP, Claude can use more than 10,000 apps and, since December 2026, build Zaps for you. This guide, based on Zapier\'s official docs, covers the five-step connection and its cost in tasks.',
      pt: 'Com o Zapier MCP, o Claude pode usar mais de 10 mil apps e, desde dezembro de 2026, criar Zaps por você. Este guia, baseado na documentação oficial da Zapier, explica a conexão em cinco passos e o custo em tarefas.',
    },
    cuerpo: {
      es: `Es el primer paso para usar los [Zaps creados por agentes](/es/herramientas/zapier-como-crear-automatizaciones-desde-tu-agente-de-ia/) que Zapier lanzó el 1 de diciembre de 2026.

## La conexión, en cinco pasos

1. En un chat de Claude, pídele que se conecte a Zapier MCP. Debe aparecer una tarjeta de Zapier.
2. Haz clic en **Connect** en esa tarjeta.
3. Haz clic en **Copy prompt** (el botón **Continue** no se activa hasta que lo hagas) y luego en **Continue**. Guarda el texto copiado.
4. Revisa los permisos que pide, elige la cuenta en el campo **Account** si tienes varias y haz clic en **Allow**.
5. Vuelves al chat con Zapier conectado. En Claude Desktop, tu navegador puede preguntar antes: haz clic en **Open Claude**. Pega el texto que copiaste para que arranque la configuración de Zapier.

Si en Claude Desktop no aparecen las herramientas de Zapier, cierra y vuelve a abrir la app.

## Cuánto cuesta

Según la documentación de Zapier, las llamadas exitosas por MCP no usan tareas hasta el 5 de enero de 2027 a las 12:00 (hora del este de EE. UU.); desde entonces, cada una usa 1 tarea. Las llamadas fallidas y las de autenticación y configuración no cuentan.

## Un primer ejemplo útil para una pyme

Pídele a Claude: "cuando llegue un correo con una factura en PDF, guárdala en mi carpeta de Google Drive y anota el monto en mi hoja de cálculo". Revisa lo que propone antes de aprobarlo. El ejemplo es nuestro, no de Zapier.`,
      en: `This is the first step to use the [agent-built Zaps](/en/tools/zapier-how-to-build-zaps-from-your-ai-agent/) Zapier launched on December 1, 2026.

## Connecting in five steps

1. In a Claude chat, ask Claude to connect to Zapier MCP. A Zapier card should appear.
2. Click **Connect** on the card.
3. Click **Copy prompt** (**Continue** stays disabled until you do), then **Continue**. Keep the copied text.
4. Review the requested access, pick an account in the **Account** field if you have several, and click **Allow**.
5. You return to the chat with Zapier connected. In Claude Desktop your browser may ask first; click **Open Claude**. Paste the copied text to start Zapier's onboarding.

If Zapier tools don't show up in Claude Desktop, quit and reopen the app.

## What it costs

According to Zapier's docs, successful MCP tool calls use no tasks until January 5, 2027 at 12 pm ET; after that, each uses 1 task. Failed calls and authentication or setup calls don't count.

## A first useful example

Ask Claude: "when an email arrives with a PDF invoice, save it to my Google Drive folder and log the amount in my spreadsheet." Review the proposal before approving. The example is ours, not Zapier's.`,
      pt: `É o primeiro passo para usar os [Zaps criados por agentes](/pt/ferramentas/zapier-como-criar-automacoes-a-partir-do-seu-agente-de-ia/) que a Zapier lançou em 1º de dezembro de 2026.

## A conexão em cinco passos

1. Num chat do Claude, peça para ele se conectar ao Zapier MCP. Deve aparecer um cartão da Zapier.
2. Clique em **Connect** no cartão.
3. Clique em **Copy prompt** (o **Continue** só libera depois disso) e em **Continue**. Guarde o texto copiado.
4. Revise as permissões, escolha a conta no campo **Account** se tiver mais de uma e clique em **Allow**.
5. Você volta ao chat com o Zapier conectado. No Claude Desktop, o navegador pode perguntar antes: clique em **Open Claude**. Cole o texto copiado para iniciar a configuração da Zapier.

Se as ferramentas não aparecerem no Claude Desktop, feche e abra o app de novo.

## Quanto custa

Segundo a documentação da Zapier, chamadas bem-sucedidas por MCP não usam tarefas até 5 de janeiro de 2027, ao meio-dia (horário do leste dos EUA); depois, cada uma usa 1 tarefa. Chamadas com falha e de autenticação e configuração não contam.

## Um primeiro exemplo útil

Peça ao Claude: "quando chegar um e-mail com nota fiscal em PDF, salve na minha pasta do Google Drive e anote o valor na planilha". Revise antes de aprovar. O exemplo é nosso, não da Zapier.`,
    },
    fuentes: [
      { nombre: 'Zapier Docs: Connect Zapier MCP to Claude (documentación oficial)', url: 'https://docs.zapier.com/mcp/get-started/connect/claude' },
      { nombre: 'Zapier Docs: MCP usage and billing (documentación oficial)', url: 'https://docs.zapier.com/mcp/overview/usage' },
      { nombre: 'Zapier: Agent-built Zaps (1 dic 2026)', url: 'https://zapier.com/blog/agent-built-zaps' },
    ],
    relacionados: [{ mx: true }, { pais: 'br' }, { pais: 'pe' }, { pais: 'cl' }],
  },

  {
    id: 'tutorial-cellgemma-en-colab',
    seccion: 'tutoriales',
    tipo: 'TechArticle',
    presentacion: 'tecnica',
    fecha: '2026-12-15',
    ficha: {
      titulo: { es: 'Lo que necesitas', en: 'What you need', pt: 'O que você precisa' },
      filas: {
        es: [['Modelo', 'google/cellgemma-e4b en Hugging Face'], ['Tamaño', '8,000 millones de parámetros (4,500 millones efectivos), en BF16'], ['Licencia', 'Apache 2.0'], ['Dónde correrlo', 'Cuaderno oficial de Colab o de Kaggle'], ['Instalación', 'pip install -U transformers torch accelerate safetensors huggingface_hub'], ['Uso permitido', 'Solo investigación']],
        en: [['Model', 'google/cellgemma-e4b on Hugging Face'], ['Size', '8B parameters (4.5B effective), BF16'], ['License', 'Apache 2.0'], ['Where to run', 'Official Colab or Kaggle notebook'], ['Install', 'pip install -U transformers torch accelerate safetensors huggingface_hub'], ['Allowed use', 'Research only']],
        pt: [['Modelo', 'google/cellgemma-e4b no Hugging Face'], ['Tamanho', '8 bilhões de parâmetros (4,5 bilhões efetivos), em BF16'], ['Licença', 'Apache 2.0'], ['Onde rodar', 'Notebook oficial do Colab ou do Kaggle'], ['Instalação', 'pip install -U transformers torch accelerate safetensors huggingface_hub'], ['Uso permitido', 'Só pesquisa']],
      },
    },
    slug: {
      es: 'como-probar-cellgemma-en-google-colab-para-investigacion',
      en: 'how-to-try-cellgemma-in-google-colab-for-research',
      pt: 'como-testar-o-cellgemma-no-google-colab-para-pesquisa',
    },
    titulo: {
      es: 'Cómo probar CellGemma en Google Colab: requisitos, formato de entrada y límites',
      en: 'How to try CellGemma in Google Colab: requirements, input format and limits',
      pt: 'Como testar o CellGemma no Google Colab: requisitos, formato de entrada e limites',
    },
    resumen: {
      es: 'Guía para laboratorios y estudiantes que quieren probar CellGemma, el modelo abierto de Google DeepMind que predice la respuesta de las células a fármacos. Se basa en la ficha oficial del modelo en Hugging Face e incluye el formato exacto de entrada y sus límites de uso.',
      en: 'A guide for labs and students who want to try CellGemma, Google DeepMind\'s open model that predicts how cells respond to drugs. Based on the official Hugging Face model card, with the exact input format and usage limits.',
      pt: 'Guia para laboratórios e estudantes que querem testar o CellGemma, o modelo aberto do Google DeepMind que prevê a resposta das células a fármacos. Baseado no cartão oficial do modelo no Hugging Face, com o formato exato de entrada e os limites de uso.',
    },
    cuerpo: {
      es: `Antes de empezar, lee nuestra [ficha de CellGemma](/es/investigacion/google-deepmind-cellgemma-modelo-abierto-investigacion-cancer/) para entender qué predice.

## Arranque rápido

1. Abre el cuaderno oficial de Colab desde la página del modelo en Hugging Face (también hay uno en Kaggle).
2. Instala las librerías con el comando de la tabla de arriba.
3. Carga el modelo google/cellgemma-e4b con device_map="auto" y dtype=torch.bfloat16.
4. Carga el decodificador del conjunto de datos que vas a usar, por ejemplo tahoe o k562.
5. Llama a la función predict() con un fármaco o con la inactivación de un gen. La ficha usa como ejemplos el fármaco Panobinostat y la inactivación de MYC.

## El formato de entrada importa

La ficha pide respetar un orden exacto: preámbulo, descripción del tratamiento, Source:, Mean Global prediction: y Target:. Hay que usar el preámbulo tal cual viene en el ejemplo, sin mensaje de sistema. Para un fármaco se piden Drug name:, Drug SMILES: y Concentration: con unidades. Para inactivar un gen se usa Gene knockdown: con la frase del gen que viene en el archivo kg_sentences.json. La configuración de muestreo recomendada es temperatura 0.7 y hasta 8,192 tokens nuevos.

## Qué devuelve

Una lista ordenada de genes que suben (+GENE) o bajan (-GENE). Con el decodificador, también vectores de expresión y de cambio.

## Límites que no se pueden ignorar

- Solo para investigación. No sirve para diagnóstico, atención a pacientes ni decisiones médicas.
- Toda predicción necesita validarse en laboratorio.
- Cada decodificador es de un conjunto de datos; no funciona con otra técnica de laboratorio sin reentrenarse.

## Sugerencia para universidades de la región

La ficha no da requisitos de memoria. Si el Colab gratis se queda corto, Kaggle ofrece cuadernos con GPU gratis por horas semanales. Esta sugerencia es nuestra, no de Google.`,
      en: `First, read our [CellGemma profile](/en/research/google-deepmind-cellgemma-open-model-cancer-research/) to understand what it predicts.

## Quick start

1. Open the official Colab notebook from the model's Hugging Face page (there's also a Kaggle one).
2. Install the libraries with the command in the table above.
3. Load google/cellgemma-e4b with device_map="auto" and dtype=torch.bfloat16.
4. Load the decoder for your dataset, for example tahoe or k562.
5. Call predict() with a drug or a gene knockdown. The card's examples are the drug Panobinostat and a MYC knockdown.

## Input format matters

The card requires a strict order: preamble, perturbation description, Source:, Mean Global prediction: and Target:. Use the example preamble verbatim, with no system prompt. Drugs need Drug name:, Drug SMILES: and Concentration: with units. Gene knockdowns use Gene knockdown: plus the gene sentence from kg_sentences.json. Recommended sampling is temperature 0.7 and up to 8,192 new tokens.

## What it returns

A ranked list of genes going up (+GENE) or down (-GENE). With the decoder, expression and fold-change vectors too.

## Limits you can't ignore

- Research only: not for diagnosis, patient care or medical decisions.
- Every prediction needs lab validation.
- Decoders are dataset-specific and don't transfer to other assays without retraining.

## A tip for university labs

The card lists no memory requirements. If free Colab falls short, Kaggle offers free GPU notebook hours each week. This tip is ours, not Google's.`,
      pt: `Antes, leia nossa [ficha do CellGemma](/pt/pesquisa/google-deepmind-cellgemma-modelo-aberto-pesquisa-cancer/) para entender o que ele prevê.

## Início rápido

1. Abra o notebook oficial do Colab pela página do modelo no Hugging Face (há também um no Kaggle).
2. Instale as bibliotecas com o comando da tabela acima.
3. Carregue google/cellgemma-e4b com device_map="auto" e dtype=torch.bfloat16.
4. Carregue o decodificador do conjunto de dados, por exemplo tahoe ou k562.
5. Chame predict() com um fármaco ou um knockdown de gene. Os exemplos do cartão são o Panobinostat e o knockdown de MYC.

## O formato de entrada importa

O cartão exige ordem exata: preâmbulo, descrição do tratamento, Source:, Mean Global prediction: e Target:. Use o preâmbulo do exemplo sem alterar e sem mensagem de sistema. Para fármacos: Drug name:, Drug SMILES: e Concentration: com unidade. Amostragem recomendada: temperatura 0,7 e até 8.192 tokens novos.

## O que devolve

Uma lista ordenada de genes que sobem (+GENE) ou descem (-GENE).

## Cuidados de uso

- Só pesquisa: nada de diagnóstico ou decisão médica.
- Toda previsão precisa de validação em laboratório.
- Cada decodificador vale para um conjunto de dados.

## Dica para universidades brasileiras

O cartão não informa requisitos de memória. Se o Colab gratuito não bastar, o Kaggle oferece horas semanais de GPU grátis. A dica é nossa, não do Google.`,
    },
    fuentes: [
      { nombre: 'Hugging Face: google/cellgemma-e4b (ficha oficial del modelo)', url: 'https://huggingface.co/google/cellgemma-e4b' },
      { nombre: 'Google: CellGemma (1 dic 2026)', url: 'https://blog.google/innovation-and-ai/models-and-research/google-deepmind/cellgemma/' },
    ],
    relacionados: [{ mx: true }, { pais: 'br' }, { pais: 'ar' }, { pais: 'cl' }],
  },

  {
    id: 'tutorial-como-probar-latam-gpt',
    seccion: 'tutoriales',
    tipo: 'TechArticle',
    presentacion: 'explicador',
    fecha: '2026-12-15',
    temas: ['Latam-GPT', 'Copuchat', 'Modelos abiertos'],
    sabemos: {
      es: ['Para conversar con él existe Copuchat, una app experimental en copuchat.latamgpt.org.', 'Copuchat usa LatamGPT-SFT, la versión ajustada para chat.', 'Esa versión está publicada en Hugging Face como latam-gpt/Llama-3.1-70B-LatamGPT-SFT-1.0.', 'El equipo también experimenta con modelos más chicos, de unos 8,000 millones de parámetros.'],
      en: ['To chat with it there is Copuchat, an experimental app at copuchat.latamgpt.org.', 'Copuchat runs LatamGPT-SFT, the chat-tuned version.', 'That version is on Hugging Face as latam-gpt/Llama-3.1-70B-LatamGPT-SFT-1.0.', 'The team is also experimenting with smaller models of about 8 billion parameters.'],
      pt: ['Para conversar existe o Copuchat, app experimental em copuchat.latamgpt.org.', 'O Copuchat usa o LatamGPT-SFT, versão ajustada para chat.', 'Essa versão está no Hugging Face como latam-gpt/Llama-3.1-70B-LatamGPT-SFT-1.0.', 'A equipe também testa modelos menores, de cerca de 8 bilhões de parâmetros.'],
    },
    noSabemos: {
      es: ['Qué licencia tiene: las preguntas frecuentes no la mencionan.', 'Cuándo sale el modelo base: no tiene fecha confirmada.', 'Qué equipo necesitas para correrlo: no se publican requisitos.'],
      en: ['Its license: the FAQ doesn\'t name one.', 'When the base model ships: no confirmed date.', 'What hardware you need: no requirements are published.'],
      pt: ['Qual é a licença: as perguntas frequentes não informam.', 'Quando sai o modelo base: sem data confirmada.', 'Que hardware é preciso: não há requisitos publicados.'],
    },
    slug: {
      es: 'como-probar-latam-gpt-copuchat-y-hugging-face',
      en: 'how-to-try-latam-gpt-copuchat-and-hugging-face',
      pt: 'como-testar-o-latam-gpt-copuchat-e-hugging-face',
    },
    titulo: {
      es: 'Cómo probar Latam-GPT hoy: conversar en Copuchat o descargarlo de Hugging Face',
      en: 'How to try Latam-GPT today: chat on Copuchat or download it from Hugging Face',
      pt: 'Como testar o Latam-GPT hoje: conversar no Copuchat ou baixar do Hugging Face',
    },
    resumen: {
      es: 'Latam-GPT, el modelo abierto coordinado por el CENIA de Chile, se puede probar de dos formas: en Copuchat, su app experimental de chat, o descargando la versión LatamGPT-SFT de Hugging Face. Esto dice su sitio oficial y esto todavía no aclara.',
      en: 'Latam-GPT, the open model coordinated by Chile\'s CENIA, can be tried two ways: on Copuchat, its experimental chat app, or by downloading LatamGPT-SFT from Hugging Face. Here is what its official site says, and what it doesn\'t yet.',
      pt: 'O Latam-GPT, modelo aberto coordenado pelo CENIA do Chile, pode ser testado de duas formas: no Copuchat, app experimental de chat, ou baixando o LatamGPT-SFT do Hugging Face. Veja o que diz o site oficial e o que ainda não esclarece.',
    },
    cuerpo: {
      es: `Si quieres saber qué es Latam-GPT y quién lo hace, lee primero [nuestra nota](/es/investigacion/latam-gpt-modelo-abierto-de-america-latina-con-apoyo-de-microsoft/).

## Opción 1: conversar en Copuchat

1. Entra a copuchat.latamgpt.org.
2. Escribe en español o en portugués.

Ten en cuenta que Copuchat es experimental: según el sitio, sirve para simular conversaciones y recoger interacciones reales que ayudan a mejorar el modelo. No escribas datos personales ni de tu empresa.

## Opción 2: descargarlo

1. Entra a la organización latam-gpt en Hugging Face.
2. Abre el modelo Llama-3.1-70B-LatamGPT-SFT-1.0.
3. Revisa la ficha y las condiciones antes de usarlo en un producto, porque el sitio oficial no menciona la licencia.

Un modelo de 70,000 millones de parámetros necesita varias tarjetas gráficas de gama alta; para la mayoría de las personas, Copuchat es la forma práctica de probarlo. Esta estimación es nuestra.

## Dónde preguntar

El CENIA recibe consultas en latam-gpt@cenia.cl y publica su código en github.com/latam-gpt.

## Análisis: pruébalo con lo que los otros no saben

La forma más útil de probarlo es preguntarle cosas locales que los modelos grandes suelen fallar: modismos de tu país, trámites, historia regional. Si lo comparas con ChatGPT o Claude en eso, sabrás si vale la pena para tu caso. Esta es nuestra sugerencia, no la del CENIA.`,
      en: `To learn what Latam-GPT is and who builds it, read [our story](/en/research/latam-gpt-latin-americas-open-model-gets-microsoft-backing/) first.

## Option 1: chat on Copuchat

1. Go to copuchat.latamgpt.org.
2. Write in Spanish or Portuguese.

Copuchat is experimental: per the site, it simulates conversations and collects real interactions to improve the model. Don't enter personal or company data.

## Option 2: download it

1. Go to the latam-gpt organization on Hugging Face.
2. Open Llama-3.1-70B-LatamGPT-SFT-1.0.
3. Review the model card and terms before using it in a product, since the official site doesn't name a license.

A 70-billion-parameter model needs several high-end GPUs; for most people Copuchat is the practical way to try it. That estimate is ours.

## Where to ask

CENIA takes questions at latam-gpt@cenia.cl and publishes code at github.com/latam-gpt.

## Our take: test it on what others miss

Ask it local things large models often get wrong: idioms, government procedures, regional history. Comparing it with ChatGPT or Claude there will tell you whether it fits your use. This is our suggestion, not CENIA's.`,
      pt: `Para saber o que é o Latam-GPT e quem o desenvolve, leia antes [nossa matéria](/pt/pesquisa/latam-gpt-modelo-aberto-da-america-latina-recebe-apoio-da-microsoft/).

## Opção 1: conversar no Copuchat

1. Acesse copuchat.latamgpt.org.
2. Escreva em português ou espanhol.

O Copuchat é experimental: segundo o site, simula conversas e coleta interações reais para melhorar o modelo. Não digite dados pessoais nem da empresa.

## Opção 2: baixar

1. Entre na organização latam-gpt no Hugging Face.
2. Abra o modelo Llama-3.1-70B-LatamGPT-SFT-1.0.
3. Revise o cartão e as condições antes de usar num produto, porque o site oficial não informa a licença.

Um modelo de 70 bilhões de parâmetros exige várias placas de vídeo de ponta; para a maioria, o Copuchat é o jeito prático. A estimativa é nossa.

## Onde perguntar

O CENIA atende em latam-gpt@cenia.cl e publica código em github.com/latam-gpt.

## Nossa análise: teste no que os outros erram

Pergunte coisas locais que modelos grandes costumam errar: gírias, burocracia, história regional. Compare com ChatGPT ou Claude. A sugestão é nossa, não do CENIA.`,
    },
    fuentes: [
      { nombre: 'LatamGPT: preguntas frecuentes (sitio oficial)', url: 'https://www.latamgpt.org/faq' },
      { nombre: 'Hugging Face: latam-gpt/Llama-3.1-70B-LatamGPT-SFT-1.0', url: 'https://huggingface.co/latam-gpt/Llama-3.1-70B-LatamGPT-SFT-1.0' },
    ],
    relacionados: [{ pais: 'cl' }, { mx: true }, { pais: 'br' }, { pais: 'pe' }],
  },
];
