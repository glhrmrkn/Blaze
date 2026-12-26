#!/usr/bin/env bash
# Script de bisseção para descobrir qual teste cria arquivos/estado indesejado
# Uso: bash find-polluter.sh <arquivo_ou_diretório_a_verificar> <padrão_de_test>
# Exemplo: bash find-polluter.sh '.git' 'src/**/*.teste.ts'

set -e

if [ $# -ne 2 ]; then
  echo "Uso: $0 <arquivo_a_verificar> <padrão_de_test>"
  echo "Exemplo: $0 '.git' 'src/**/*.teste.ts'"
  exit 1
fi

POLLUTION_CHECK="$1"
TEST_PATTERN="$2"

echo "Procurando o teste que cria: $POLLUTION_CHECK"
echo "Padrão de teste: $TEST_PATTERN"
echo ""

# Lista de arquivos de teste (o find emite caminhos com prefixo ./, então aceita o
# padrão escrito com ou sem ./ na frente)
TEST_PATTERN="${TEST_PATTERN#./}"
# O find -path não casa '**/' contra zero níveis de diretório, então um padrão
# como src/**/*.teste.ts ignoraria src/top.teste.ts; testa também o padrão com
# '**/' colapsado para cobrir arquivos direto sob o diretório base.
COLLAPSED_PATTERN=$(printf '%s\n' "$TEST_PATTERN" | sed 's|\*\*/||g')
TEST_FILES=$(find . \( -path "./$TEST_PATTERN" -o -path "./$COLLAPSED_PATTERN" \) | sort -u)
if [ -z "$TEST_FILES" ]; then
  TOTAL=0
else
  TOTAL=$(printf '%s\n' "$TEST_FILES" | wc -l | tr -d ' ')
fi

echo "Encontrados $TOTAL arquivos de teste"
echo ""

COUNT=0
for TEST_FILE in $TEST_FILES; do
  COUNT=$((COUNT + 1))

  # Pula se a poluição já existe
  if [ -e "$POLLUTION_CHECK" ]; then
    echo "[AVISO] Poluição já existia antes do teste $COUNT/$TOTAL"
    echo "   Pulando: $TEST_FILE"
    continue
  fi

  echo "[$COUNT/$TOTAL] Testando: $TEST_FILE"

  # Roda o teste
  npm teste "$TEST_FILE" > /dev/null 2>&1 || true

  # Verifica se a poluição apareceu
  if [ -e "$POLLUTION_CHECK" ]; then
    echo ""
    echo "[ALVO] POLLUTER ENCONTRADO!"
    echo "   Test: $TEST_FILE"
    echo "   Criou: $POLLUTION_CHECK"
    echo ""
    echo "Detalhes da poluição:"
    ls -la "$POLLUTION_CHECK"
    echo ""
    echo "Para investigar:"
    echo "  npm teste $TEST_FILE    # Roda apenas este teste"
    echo "  cat $TEST_FILE         # Revisa o código do teste"
    exit 1
  fi
done

echo ""
echo "[OK] Nenhum polluter encontrado - todos os testes limpos!"
exit 0

