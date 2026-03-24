# Repo Workflow

This project now treats GitHub as the source of truth.

Repository:

- [RegenerativeSite](https://github.com/Bramyx1/RegenerativeSite)

## Start a session

If the local folder does not exist, restore it from GitHub:

```bash
zsh tools/restore_from_github.sh
```

If you want to restore to a different path:

```bash
zsh tools/restore_from_github.sh https://github.com/Bramyx1/RegenerativeSite.git "/custom/path/Regenerative Website"
```

## End a session

Commit everything, push to `origin/main`, and move the working copy to Trash:

```bash
zsh tools/close_and_trash.sh
```

What it does:

- stages all changes
- creates a commit if there are uncommitted changes
- pushes the current branch to GitHub
- moves the local repository folder to `~/.Trash`

## Important limitation

This workflow is script-based, not conversation-lifecycle automation.

That means:

- GitHub push does not happen automatically when a chat window closes
- local cleanup does not happen automatically when a chat window closes
- the repo must be restored manually at the start of the next session, or I can do it in the next conversation

## Recommended usage with Codex

1. Start a new conversation.
2. Restore or pull the repo locally.
3. Make changes.
4. Before ending the session, run `zsh tools/close_and_trash.sh`.

