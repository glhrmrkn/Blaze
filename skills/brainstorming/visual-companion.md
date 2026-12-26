# Guia do Visual Companion

Companion visual de brainstorm no navegador, para mostrar mockups, diagramas e opções.

## Quando usar

Decida por pergunta, não por sessão. O teste: **o usuário entenderia isso melhor vendo do que lendo?**

**Use o navegador** quando o conteúdo em si for visual:

- **Mockups de UI** — wireframes, layouts, estruturas de navegação, designs de componente
- **Diagramas de arquitetura** — componentes do sistema, fluxo de dados, mapas de relacionamento
- **Comparações visuais lado a lado** — comparando dois layouts, dois esquemas de cor, duas direções de design
- **Acabamento de design** — quando a pergunta é sobre aparência e sensação, espaçamento, hierarquia visual
- **Relações espaciais** — máquinas de estado, fluxogramas, relacionamentos entre entidades renderizados como diagramas

**Use o terminal** quando o conteúdo for texto ou tabela:

- **Perguntas de requisitos e escopo** — "o que X significa?", "quais features estão no escopo?"
- **Escolhas conceituais A/B/C** — escolher entre abordagens descritas em palavras
- **Listas de trade-offs** — prós e contras, tabelas de comparação
- **Decisões técnicas** — design de API, modelagem de dados, escolha de abordagem arquitetural
- **Perguntas de esclarecimento** — qualquer coisa em que a resposta sejam palavras, e não uma preferência visual

Uma pergunta *sobre* um tema de UI não é automaticamente uma pergunta visual. "Que tipo de wizard você quer?" é conceitual — use o terminal. "Qual destes layouts de wizard fica melhor?" é visual — use o navegador.

## Como funciona

O servidor observa um diretório em busca de arquivos HTML e serve o mais novo ao navegador. Você escreve conteúdo HTML em `screen_dir`, o usuário vê no navegador dele e pode clicar para selecionar opções. As seleções são gravadas em `state_dir/events`, que você lê no seu próximo turno.

**Fragmentos de conteúdo vs documentos completos:** se o arquivo HTML começar com `<!DOCTYPE` ou `<html>`, o servidor o serve como está (apenas injeta o script auxiliar). Caso contrário, o servidor envolve o seu conteúdo no frame template — acrescentando o cabeçalho, o tema CSS, o status de conexão e toda a infraestrutura interativa. **Escreva fragmentos de conteúdo por padrão.** Só escreva documentos completos quando precisar de controle total sobre a página.

## Iniciando uma sessão

```bash
# Start AFTER the user approves the companion. --open auto-opens their browser on
# the first screen; --project-dir persists mockups and enables same-port restart.
bash scripts/start-server.sh --project-dir "${QODER_PROJECT_DIR}" --open

# Returns: {"type":"server-started","port":52341,
#           "url":"http://localhost:52341/?key=ab12…",
#           "screen_dir":"${QODER_PROJECT_DIR}/.blaze/brainstorm/12345-1706000000/content",
#           "state_dir":"${QODER_PROJECT_DIR}/.blaze/brainstorm/12345-1706000000/state"}
```

Guarde o `screen_dir` e o `state_dir` da resposta. Com `--open`, o navegador se abre sozinho quando você envia a primeira tela — não precisa pedir ao usuário que abra —, mas compartilhe a URL mesmo assim como alternativa (ambientes headless/remotos não abrem automaticamente).

**A URL contém uma chave de sessão (`?key=…`).** O servidor rejeita qualquer requisição sem ela, então sempre entregue ao usuário a URL **completa** do campo `url` — nunca remova a query string e nunca passe um `http://host:port` pelado. A chave controla o acesso HTTP e WebSocket, para que uma aba de navegador perdida ou outra máquina da rede não consiga ler as telas nem injetar eventos. Depois do primeiro carregamento, o navegador lembra a chave por cookie, então recarregar e os assets em `/files/*` funcionam sem repetir a chave.

**Encontrando os dados de conexão:** o servidor grava seu JSON de inicialização em `$STATE_DIR/server-info`. Se você subiu o servidor em background e não capturou o stdout, leia esse arquivo para obter a URL e a porta. Ao usar `--project-dir`, olhe `<project>/.blaze/brainstorm/` para achar o diretório da sessão.

**Nota:** passe a raiz do projeto em `--project-dir` para que os mockups persistam em `.blaze/brainstorm/` e sobrevivam a reinícios do servidor. Sem isso, os arquivos vão para `/tmp` e são limpos. Lembre o usuário de adicionar `.blaze/` ao `.gitignore`, caso ainda não esteja lá.

**Subindo o servidor por plataforma:**

**Qoder Desktop (Windows):**
```bash
# No Windows o servidor sobe direto com node, sem depender de bash.
# A chamada do Bash precisa rodar com run_in_background: true para o
# servidor sobreviver entre turnos da conversa.
node scripts/server.cjs

# Para persistir os mockups no projeto, defina BRAINSTORM_DIR antes:
BRAINSTORM_DIR="$PWD/.blaze/brainstorm/sessão-1" node scripts/server.cjs
```

O `server.cjs` imprime o JSON `server-started` com `port`, `url`, `screen_dir` e `state_dir`. Sem `BRAINSTORM_DIR`, a sessão fica em um diretório temporário (`%TEMP%`) e é apagada quando o servidor para. No turno seguinte, leia `<state_dir>/server-info` para pegar a URL, a porta e os diretórios.

**Qoder Desktop (Unix/macOS/Linux):**
```bash
# O modo padrão funciona — o script joga o servidor para background sozinho.
bash scripts/start-server.sh --project-dir "${QODER_PROJECT_DIR}" --open
```

Em Windows, o script detecta o ambiente e muda para o modo foreground (que bloqueia a chamada da ferramenta). Use `run_in_background: true` na chamada do Bash para que o servidor sobreviva entre turnos da conversa; então leia `$STATE_DIR/server-info` no turno seguinte para obter a URL e a porta.

**Codex:**
```bash
# Codex reaps background processes. The script auto-detects CODEX_CI and
# switches to foreground mode. Run it normally — no extra flags needed.
bash scripts/start-server.sh --project-dir "${QODER_PROJECT_DIR}" --open
```

**Gemini CLI:**
```bash
# Use --foreground and set is_background: true on your shell tool call
# so the process survives across turns
bash scripts/start-server.sh --project-dir "${QODER_PROJECT_DIR}" --open --foreground
```

**Copilot CLI:**
```bash
# Start it with Copilot CLI's non-blocking/background shell mechanism so the
# server survives across turns. Keep --foreground so the harness, not the
# script, owns backgrounding. The launcher is a .sh, so invoke it via bash
# (on Windows, call Git Bash's bash.exe from the PowerShell tool).
bash scripts/start-server.sh --project-dir "${QODER_PROJECT_DIR}" --open --foreground
```

**Cursor:**
```bash
# Cursor reaps detached processes. The script auto-detects Cursor and switches
# to foreground mode. Set block_until_ms: 0 on the Shell tool call so the
# server survives across turns, then read <project>/.blaze/brainstorm/<session>/state/server-info
# on the next turn (or capture server-started JSON if already emitted) for url, screen_dir, and state_dir.
bash scripts/start-server.sh --project-dir "${QODER_PROJECT_DIR}" --open
```

**Outros ambientes:** o servidor precisa continuar rodando em background entre turnos da conversa. Se o seu ambiente descarta processos desacoplados, use `--foreground` e suba o comando com o mecanismo de execução em background da sua plataforma.

Se a URL não estiver acessível pelo seu navegador (comum em setups remotos ou containerizados), vincule a um host que não seja loopback:

```bash
bash scripts/start-server.sh \
  --project-dir "${QODER_PROJECT_DIR}" \
  --host 0.0.0.0 \
  --url-host localhost
```

Use `--url-host` para controlar o hostname impresso no JSON da URL retornada.

## O loop

1. **Verifique se o servidor está vivo** e então **escreva HTML** em um arquivo novo em `screen_dir`:
   - **Obrigatório: confirme que o servidor está vivo antes de citar a URL ou enviar uma tela.** Verifique se `$STATE_DIR/server-info` existe e se `$STATE_DIR/server-stopped` não existe. Se ele tiver desligado, reinicie-o com `start-server.sh` usando o **mesmo `--project-dir`** — ele reutiliza a mesma porta, então a aba já aberta do usuário reconecta sozinha (ela mostra uma sobreposição de "pausado" enquanto o servidor está fora) e você não precisa mandar uma URL nova. O servidor sai sozinho depois de 4 horas ocioso (configurável com `--idle-timeout-minutes`).
   - Use nomes de arquivo semânticos: `platform.html`, `visual-style.html`, `layout.html`
   - **Nunca reutilize nomes de arquivo** — cada tela ganha um arquivo novo
   - Use a sua ferramenta de criação de arquivos — **nunca use cat/heredoc** (joga ruído no terminal)
   - O servidor serve automaticamente o arquivo mais novo

2. **Diga ao usuário o que esperar e encerre o turno:**
   - Lembre-o da URL (a cada passo, não só no primeiro)
   - Dê um resumo curto em texto do que está na tela (ex.: "Mostrando 3 opções de layout para a home")
   - Peça que ele responda no terminal: "Dê uma olhada e me diga o que achou. Clique para selecionar uma opção, se quiser."

3. **No seu próximo turno** — depois que o usuário responder no terminal:
   - Leia `$STATE_DIR/events`, se existir — contém as interações do usuário no navegador (cliques, seleções) como linhas JSON
   - Combine com o texto do usuário no terminal para ter o quadro completo
   - A mensagem no terminal é o feedback principal; `state_dir/events` fornece os dados de interação estruturados

4. **Itere ou avance** — se o feedback mudar a tela atual, escreva um arquivo novo (ex.: `layout-v2.html`). Só passe para a próxima pergunta quando o passo atual estiver validado.

5. **Descarregue ao voltar ao terminal** — quando o próximo passo não precisar do navegador (ex.: uma pergunta de esclarecimento, uma discussão de trade-off), envie uma tela de espera para limpar o conteúdo desatualizado:

   ```html
   <!-- filename: waiting.html (or waiting-2.html, etc.) -->
   <div style="display:flex;align-items:center;justify-content:center;min-height:60vh">
     <p class="subtitle">Continuing in terminal...</p>
   </div>
   ```

   Isso evita que o usuário fique olhando para uma escolha já resolvida enquanto a conversa avançou. Quando a próxima pergunta visual surgir, envie um arquivo de conteúdo novo como sempre.

6. Repita até terminar.

## Escrevendo fragmentos de conteúdo

Escreva só o conteúdo que vai dentro da página. O servidor o envolve no frame template automaticamente (cabeçalho, tema CSS, status de conexão e toda a infraestrutura interativa).

**Exemplo mínimo:**

```html
<h2>Which layout works better?</h2>
<p class="subtitle">Consider readability and visual hierarchy</p>

<div class="options">
  <div class="option" data-choice="a" onclick="toggleSelect(this)">
    <div class="letter">A</div>
    <div class="content">
      <h3>Single Column</h3>
      <p>Clean, focused reading experience</p>
    </div>
  </div>
  <div class="option" data-choice="b" onclick="toggleSelect(this)">
    <div class="letter">B</div>
    <div class="content">
      <h3>Two Column</h3>
      <p>Sidebar navigation with main content</p>
    </div>
  </div>
</div>
```

É só isso. Sem `<html>`, sem CSS, sem tags `<script>`. O servidor fornece tudo isso.

## Classes CSS disponíveis

O frame template oferece estas classes CSS para o seu conteúdo:

### Options (escolhas A/B/C)

```html
<div class="options">
  <div class="option" data-choice="a" onclick="toggleSelect(this)">
    <div class="letter">A</div>
    <div class="content">
      <h3>Title</h3>
      <p>Description</p>
    </div>
  </div>
</div>
```

**Multi-seleção:** adicione `data-multiselect` ao container para deixar o usuário selecionar várias opções. Cada clique alterna o estilo de selecionado do item.

```html
<div class="options" data-multiselect>
  <!-- same option markup — users can select/deselect multiple -->
</div>
```

### Cards (designs visuais)

```html
<div class="cards">
  <div class="card" data-choice="design1" onclick="toggleSelect(this)">
    <div class="card-image"><!-- mockup content --></div>
    <div class="card-body">
      <h3>Name</h3>
      <p>Description</p>
    </div>
  </div>
</div>
```

`.card-image` empilha os filhos na vertical (`min-height: 140px`) para que mockups com várias partes (ex.: `.mock-nav` + `.mock-content`) não sejam cortados na horizontal, enquanto filhos `img` e `svg` diretos continuam centralizados.

### Container de mockup

```html
<div class="mockup">
  <div class="mockup-header">Preview: Dashboard Layout</div>
  <div class="mockup-body"><!-- your mockup HTML --></div>
</div>
```

### Vista dividida (lado a lado)

```html
<div class="split">
  <div class="mockup"><!-- left --></div>
  <div class="mockup"><!-- right --></div>
</div>
```

### Prós/Contras

```html
<div class="pros-cons">
  <div class="pros"><h4>Pros</h4><ul><li>Benefit</li></ul></div>
  <div class="cons"><h4>Cons</h4><ul><li>Drawback</li></ul></div>
</div>
```

### Elementos de mock (blocos de wireframe)

```html
<div class="mock-nav">Logo | Home | About | Contact</div>
<div style="display: flex;">
  <div class="mock-sidebar">Navigation</div>
  <div class="mock-content">Main content area</div>
</div>
<button class="mock-button">Action Button</button>
<input class="mock-input" placeholder="Input field">
<div class="placeholder">Placeholder area</div>
```

### Tipografia e seções

- `h2` — título da página
- `h3` — título de seção
- `.subtitle` — texto secundário abaixo do título
- `.section` — bloco de conteúdo com margem inferior
- `.label` — texto de label pequeno em maiúsculas

## Formato dos eventos do navegador

Quando o usuário clica em opções no navegador, as interações dele são gravadas em `$STATE_DIR/events` (um objeto JSON por linha). O arquivo é limpo automaticamente quando você envia uma nova tela.

```jsonl
{"type":"click","choice":"a","text":"Option A - Simple Layout","timestamp":1706000101}
{"type":"click","choice":"c","text":"Option C - Complex Grid","timestamp":1706000108}
{"type":"click","choice":"b","text":"Option B - Hybrid","timestamp":1706000115}
```

O fluxo completo de eventos mostra o caminho de exploração do usuário — ele pode clicar em várias opções antes de se decidir. O último evento de `choice` costuma ser a seleção final, mas o padrão de cliques pode revelar hesitação ou preferências que valem uma pergunta.

Se `$STATE_DIR/events` não existir, o usuário não interagiu com o navegador — use apenas o texto dele no terminal.

## Dicas de design

- **Ajuste a fidelidade à pergunta** — wireframes para layout, acabamento para perguntas de acabamento
- **Explique a pergunta em cada página** — "Qual layout fica mais profissional?", e não só "Escolha um"
- **Itere antes de avançar** — se o feedback mudar a tela atual, escreva uma nova versão
- **No máximo 2-4 opções** por tela
- **Use conteúdo real quando importa** — para um portfólio de fotografia, use imagens de verdade (Unsplash). Conteúdo de preenchimento esconde problemas de design.
- **Mantenha os mockups simples** — foque em layout e estrutura, não em design pixel a pixel

## Nomes de arquivo

- Use nomes semânticos: `platform.html`, `visual-style.html`, `layout.html`
- Nunca reutilize nomes de arquivo — cada tela precisa ser um arquivo novo
- Para iterações: acrescente um sufixo de versão, como `layout-v2.html`, `layout-v3.html`
- O servidor serve o arquivo mais novo por data de modificação

## Limpando

```bash
# Pass the session directory (the parent of state_dir from server-info):
bash scripts/stop-server.sh "${QODER_PROJECT_DIR}/.blaze/brainstorm/12345-1706000000"
```

Se a sessão usou `--project-dir`, os arquivos de mockup persistem em `.blaze/brainstorm/` para referência posterior. Apenas sessões em `/tmp` são apagadas ao parar.

## Referência

- Frame template (referência de CSS): `scripts/frame-template.html`
- Script auxiliar (lado do cliente): `scripts/helper.js`
