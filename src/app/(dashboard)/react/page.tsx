export default function React() {
  return (
    <>
      <h1>Página para descrever conceitos do React</h1>
      <h2>O que é hydration?</h2>
      <p>
        Hydration (hidratação) é o processo pelo qual o React conecta a lógica do Javascript de seus
        componentes ao HTML previamente renderizado no servidor, tornando a interface interativa.
        Funciona assim:
      </p>
      <ol>
        <li>Server-side rendering: O servidor gera o HTML inicial.</li>
        <li>Browser: O navegador interpreta o HTML e constrói o DOM.</li>
        <li>Interface interativa: Eventos, estados e interações disponíveis.</li>
      </ol>
      <p>
        Para que esse processo funcione corretamente, o HTML interpretado pelo navegador precisa
        corresponder à estruutura esperada pelo React duurante a hidratação
      </p>
      <p>
        Ou seja: quando o navegador encontra uma combinação semântica de tags inválidas, (exemplo:
        {` <p><pre></pre></p> `}), ele automaticamente encerra o parágrafo tentando corrigir o HTML
        inválido. Isso gera uma divergência entre a estrutura que o React espera e aquela que o
        navegador efetivamente criou.
      </p>
      <p>O React espera:</p>
      <pre>
        <code>
          {`
p
├── Text
└── pre
    └── code
`}
        </code>
      </pre>
      <p>Mas o navegador interpreta:</p>
      <pre>
        <code>
          {`
p
└── Text
pre
└── code
p (empty)
`}
        </code>
      </pre>
      <p>Por serem estruturas diferentes, ocorre o chamado hydration mismatch.</p>
      <h2>Outras causas comuns de hydration errors</h2>
      <p>
        Além do aninhamento inválido de HTML: <br />- Utilizar Math.random() durante a renderização
        inicial. <br />- Utilizar Date.now() durante a renderização inicial. <br />- Acessar
        localStorage ou window diretamente durante a renderização no servidor. <br />- Renderizar
        datas com fusos horários diferentes no servidor e no cliente. <br />- Utilizar estados
        iniciais diferentes entre servidor e cliente.
      </p>
      <h3>Pergunta de entrevista em inglês</h3>
      <p>
        <strong>What is hydration in React, and what causes hydration errors?</strong>
      </p>{' '}
      <p>
        Hydration is the process of attaching React's interactive behavior to server-rendered HTML.
        Hydration errors occur when the server-rendered HTML, as interpreted by the browser, does
        not match the expected initial client-side render.
      </p>
    </>
  );
}
