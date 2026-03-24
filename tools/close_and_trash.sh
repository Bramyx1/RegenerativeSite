#!/bin/zsh

set -euo pipefail

REPO_ROOT="$(cd "$(dirname "$0")/.." && pwd)"
cd "$REPO_ROOT"

if ! git rev-parse --is-inside-work-tree >/dev/null 2>&1; then
  echo "Not inside a git repository."
  exit 1
fi

BRANCH="$(git branch --show-current)"
TIMESTAMP="$(date +"%Y-%m-%d %H:%M:%S")"
REPO_NAME="$(basename "$REPO_ROOT")"
TRASH_DIR="$HOME/.Trash"
TRASH_TARGET="$TRASH_DIR/${REPO_NAME}-$(date +"%Y%m%d-%H%M%S")"

if [ -n "$(git status --porcelain)" ]; then
  git add -A
  git commit -m "Session update $TIMESTAMP"
fi

git push origin "$BRANCH"

mkdir -p "$TRASH_DIR"
cd "$(dirname "$REPO_ROOT")"
mv "$REPO_ROOT" "$TRASH_TARGET"

echo "Pushed $BRANCH and moved working copy to $TRASH_TARGET"
