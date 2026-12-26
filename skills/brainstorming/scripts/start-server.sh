#!/usr/bin/env bash
# Sobe o servidor de brainstorm e mostra os dados de conexão
# Uso: start-server.sh [--project-dir <caminho>] [--host <host-de-bind>] [--url-host <host-exibido>] [--foreground] [--background]
#
# Sobe o servidor em uma porta alta aleatória e imprime o JSON com a URL.
# Cada sessão ganha o seu próprio diretório para evitar conflitos.
#
# Opções:
#   --project-dir <caminho>  Guarda os arquivos da sessão em <caminho>/.blaze/brainstorm/
#                            em vez do diretório temporário. Os arquivos persistem
#                            depois que o servidor para.
#   --host <host-de-bind>    Host/interface a amar (padrão: 127.0.0.1).
#                            Use 0.0.0.0 em ambientes remotos/containerizados.
#   --url-host <host>        Hostname exibido no JSON da URL retornada.
#   --idle-timeout-minutes <n>  Desliga após n minutos ocioso (padrão 240 = 4h).
#   --open                Abre o navegador automaticamente na primeira tela (use
#                         só depois que o usuário aprovar o visual companion).
#   --foreground          Roda o servidor no terminal atual (sem background).
#   --background          Força o modo background (sobrescreve o auto-foreground do Codex).

SCRIPT_DIR="$(cd "$(dirname "$0")" && pwd)"

require_flag_value() {
  if [[ $# -lt 2 || -z "${2:-}" || "${2:-}" == --* ]]; then
    echo "{\"error\": \"Valor ausente para $1\"}"
    exit 1
  fi
}

# Parse dos argumentos
PROJECT_DIR=""
FOREGROUND="false"
FORCE_BACKGROUND="false"
BIND_HOST="127.0.0.1"
URL_HOST=""
IDLE_TIMEOUT_MINUTES=""
while [[ $# -gt 0 ]]; do
  case "$1" in
    --project-dir)
      require_flag_value "$@"
      PROJECT_DIR="$2"
      shift 2
      ;;
    --host)
      require_flag_value "$@"
      BIND_HOST="$2"
      shift 2
      ;;
    --url-host)
      require_flag_value "$@"
      URL_HOST="$2"
      shift 2
      ;;
    --idle-timeout-minutes)
      require_flag_value "$@"
      IDLE_TIMEOUT_MINUTES="$2"
      shift 2
      ;;
    --open)
      export BRAINSTORM_OPEN=1
      shift
      ;;
    --foreground|--no-daemon)
      FOREGROUND="true"
      shift
      ;;
    --background|--daemon)
      FORCE_BACKGROUND="true"
      shift
      ;;
    *)
      echo "{\"error\": \"Argumento desconhecido: $1\"}"
      exit 1
      ;;
  esac
done

if [[ -z "$URL_HOST" ]]; then
  if [[ "$BIND_HOST" == "127.0.0.1" || "$BIND_HOST" == "localhost" ]]; then
    URL_HOST="localhost"
  else
    URL_HOST="$BIND_HOST"
  fi
fi

if [[ -n "$IDLE_TIMEOUT_MINUTES" ]]; then
  if ! [[ "$IDLE_TIMEOUT_MINUTES" =~ ^[0-9]+$ ]] || [[ "$IDLE_TIMEOUT_MINUTES" -lt 1 ]]; then
    echo "{\"error\": \"--idle-timeout-minutes precisa ser um inteiro positivo\"}"
    exit 1
  fi
  export BRAINSTORM_IDLE_TIMEOUT_MS=$(( IDLE_TIMEOUT_MINUTES * 60 * 1000 ))
fi

is_windows_like_shell() {
  case "${OSTYPE:-}" in
    msys*|cygwin*|mingw*) return 0 ;;
  esac
  if [[ -n "${MSYSTEM:-}" ]]; then
    return 0
  fi
  local uname_s
  uname_s="$(uname -s 2>/dev/null || true)"
  case "$uname_s" in
    MSYS*|MINGW*|CYGWIN*) return 0 ;;
  esac
  return 1
}

is_cursor_agent() {
  # O Cursor define estas variáveis no ambiente do Shell tool do agent. Filhos
  # desacoplados/nohup são recolhidos quando a chamada da ferramenta termina —
  # o mesmo modo de falha do Codex.
  if [[ -n "${CURSOR_AGENT:-}" ]]; then
    return 0
  fi
  if [[ "${CURSOR_EXTENSION_HOST_ROLE:-}" == "agent-exec" ]]; then
    return 0
  fi
  return 1
}

# Alguns ambientes recolhem processos desacoplados/em background. Entra em
# foreground automaticamente quando detectar.
if [[ -n "${CODEX_CI:-}" && "$FOREGROUND" != "true" && "$FORCE_BACKGROUND" != "true" ]]; then
  FOREGROUND="true"
fi

# O Cursor recolhe filhos nohup depois que a chamada do Shell tool termina.
# Entra em foreground automaticamente.
if [[ "$FOREGROUND" != "true" && "$FORCE_BACKGROUND" != "true" ]] && is_cursor_agent; then
  FOREGROUND="true"
fi

# Windows/Git Bash recolhe processos nohup em background. Entra em foreground
# automaticamente quando detectar.
if [[ "$FOREGROUND" != "true" && "$FORCE_BACKGROUND" != "true" ]]; then
  if is_windows_like_shell; then
    FOREGROUND="true"
  fi
fi

# Os arquivos da sessão (server.log, server-info, .last-token) embutem a chave de
# sessão — mantenha tudo que este script e o servidor criarem só para o dono.
umask 077

# Gera um diretório de sessão único
SESSION_ID="$$-$(date +%s)"

if [[ -n "$PROJECT_DIR" ]]; then
  # Torna o project dir absoluto agora: o script entra no próprio diretório
  # antes de subir o servidor, o que re-enraizaria um caminho relativo ali.
  # O mkdir -p mantém o comportamento de criar um project dir que não existe.
  if ! PROJECT_DIR="$(mkdir -p -- "$PROJECT_DIR" && CDPATH='' cd -- "$PROJECT_DIR" && pwd)"; then
    echo "{\"error\": \"Não foi possível criar ou entrar no --project-dir\"}"
    exit 1
  fi
  SESSION_DIR="${PROJECT_DIR}/.blaze/brainstorm/${SESSION_ID}"
  # Persiste a porta e a chave por projeto para que um restart as reutilize e uma
  # aba de navegador já aberta reconecte na mesma URL com um cookie válido.
  export BRAINSTORM_PORT_FILE="${PROJECT_DIR}/.blaze/brainstorm/.last-port"
  export BRAINSTORM_TOKEN_FILE="${PROJECT_DIR}/.blaze/brainstorm/.last-token"
else
  SESSION_DIR="/tmp/brainstorm-${SESSION_ID}"
fi

STATE_DIR="${SESSION_DIR}/state"
PID_FILE="${STATE_DIR}/server.pid"
LOG_FILE="${STATE_DIR}/server.log"
SERVER_ID_FILE="${STATE_DIR}/server-instance-id"

# Cria o diretório de sessão novo com os pares content e state
mkdir -p "${SESSION_DIR}/content" "$STATE_DIR"

SERVER_ID=""
if [[ -r /dev/urandom ]]; then
  SERVER_ID="$(od -An -N24 -tx1 /dev/urandom 2>/dev/null | tr -d ' \n' || true)"
fi
if ! [[ "$SERVER_ID" =~ ^[A-Za-z0-9_-]{32,64}$ ]]; then
  SERVER_ID="$(printf '%08x%08x%08x%08x' "$$" "$(date +%s)" "${RANDOM:-0}" "${RANDOM:-0}")"
fi
printf '%s\n' "$SERVER_ID" > "$SERVER_ID_FILE"
chmod 600 "$SERVER_ID_FILE" 2>/dev/null || true

# Mata qualquer servidor existente
if [[ -f "$PID_FILE" ]]; then
  old_pid=$(cat "$PID_FILE")
  kill "$old_pid" 2>/dev/null
  rm -f "$PID_FILE"
fi

cd "$SCRIPT_DIR" || exit 1

# Resolve o PID do harness (o avô deste script).
# $PPID é o shell efêmero que o harness criou para rodar a gente — ele morre
# quando este script sai. O harness em si é o pai do $PPID.
OWNER_PID="$(ps -o ppid= -p "$PPID" 2>/dev/null | tr -d ' ')"
if [[ -z "$OWNER_PID" || "$OWNER_PID" == "1" ]]; then
  OWNER_PID="$PPID"
fi

# Windows/MSYS2: o Node.js não enxerga PIDs POSIX do namespace do MSYS2.
# Passar um PID que o node não consegue verificar faz o servidor registrar
# owner-pid-invalid e se encerrar na checagem de lifecycle de 60 segundos. Limpa
# para que o watchdog fique desativado e o timeout ocioso seja o único gatilho
# de desligamento.
if is_windows_like_shell; then
  OWNER_PID=""
fi

# Modo foreground para ambientes que recolhem processos desacoplados/em background.
if [[ "$FOREGROUND" == "true" ]]; then
  env BRAINSTORM_DIR="$SESSION_DIR" BRAINSTORM_HOST="$BIND_HOST" BRAINSTORM_URL_HOST="$URL_HOST" BRAINSTORM_OWNER_PID="$OWNER_PID" node server.cjs "--brainstorm-server-id=$SERVER_ID" &
  SERVER_PID=$!
  echo "$SERVER_PID" > "$PID_FILE"
  wait "$SERVER_PID"
  exit $?
fi

# Sobe o servidor, capturando a saída no arquivo de log
# Usa nohup para sobreviver à saída do shell; disown remove da tabela de jobs
nohup env BRAINSTORM_DIR="$SESSION_DIR" BRAINSTORM_HOST="$BIND_HOST" BRAINSTORM_URL_HOST="$URL_HOST" BRAINSTORM_OWNER_PID="$OWNER_PID" node server.cjs "--brainstorm-server-id=$SERVER_ID" > "$LOG_FILE" 2>&1 &
SERVER_PID=$!
disown "$SERVER_PID" 2>/dev/null
echo "$SERVER_PID" > "$PID_FILE"

# Espera a mensagem server-started (checando o arquivo de log)
for _ in {1..50}; do
  if grep -q "server-started" "$LOG_FILE" 2>/dev/null; then
    # Verifica se o servidor ainda está vivo depois de uma janela curta (pega os
    # reapers de processo)
    alive="true"
    for _ in {1..20}; do
      if ! kill -0 "$SERVER_PID" 2>/dev/null; then
        alive="false"
        break
      fi
      sleep 0.1
    done
    if [[ "$alive" != "true" ]]; then
      echo "{\"error\": \"O servidor subiu mas foi morto. Tente de novo em um terminal persistente com: $SCRIPT_DIR/start-server.sh${PROJECT_DIR:+ --project-dir $PROJECT_DIR} --host $BIND_HOST --url-host $URL_HOST --foreground\"}"
      exit 1
    fi
    grep "server-started" "$LOG_FILE" | head -1
    exit 0
  fi
  sleep 0.1
done

# Timeout - o servidor não subiu
echo '{"error": "O servidor não subiu em 5 segundos"}'
exit 1

