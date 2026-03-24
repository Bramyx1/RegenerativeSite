#!/bin/zsh

set -euo pipefail

REPO_URL="${1:-https://github.com/Bramyx1/RegenerativeSite.git}"
TARGET_DIR="${2:-$HOME/Documents/Regenerative Website}"

if [ -d "$TARGET_DIR/.git" ]; then
  git -C "$TARGET_DIR" pull --ff-only
  echo "Updated existing checkout at $TARGET_DIR"
  exit 0
fi

if [ -e "$TARGET_DIR" ]; then
  echo "Target exists but is not a git checkout: $TARGET_DIR"
  exit 1
fi

git clone "$REPO_URL" "$TARGET_DIR"
echo "Cloned repo to $TARGET_DIR"
