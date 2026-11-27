# WEB-ffpf.org

New site status: [![Netlify Status](https://api.netlify.com/api/v1/badges/a9809edf-f8fb-4d9a-9f95-dcd407e90aef/deploy-status)](https://app.netlify.com/sites/ffpf/deploys)

## Getting started

```bash
brew install git-flow-next   # once per machine
make this_dev_env            # once per clone: git hooks and dependencies
make it_run                  # development server with live reload
```

`make` on its own lists every target.

## Branches

Work on `develop`, never on `master`. `master` is the live site: Netlify publishes every push to it. Features, releases and hotfixes go through git flow and the Makefile, as described in [AGENTS.md, "Branches and releases"](AGENTS.md#branches-and-releases).