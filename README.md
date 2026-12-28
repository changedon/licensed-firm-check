# licensed-firm-check

[![licensed-firms](https://github.com/changedon/licensed-firm-check/actions/workflows/licensed-firms.yml/badge.svg)](https://github.com/changedon/licensed-firm-check/actions/workflows/licensed-firms.yml)

A supplier was licensed on the day you checked, and a licence can end without anyone telling you. This repository looks each firm up every day in the official registers. The run fails when a firm leaves the register you rely on or is named by a warning list.

[![Use this template](https://img.shields.io/badge/Use_this_template-1f883d)](https://github.com/changedon/licensed-firm-check/generate)

## Set up

1. Click **Use this template**, then **Create a new repository**.
2. List your firms in `firms.json`:

| Field | Content |
| --- | --- |
| `name` | The name shown in the log |
| `identifier` | The LEI or national number of the firm. Without it the name is searched, which can match a namesake |
| `topic` | `crypto-licences`, `banks`, `financial-firms`, `investment-funds`, `insurers` or `trust-services` |
| `register` | The register that must list the firm |

The check runs on each change of the list and every day at 06:35 UTC. GitHub emails you when a scheduled run fails. GitHub pauses scheduled workflows after 60 days without activity in a public repository.

## Find the register of a firm

```sh
npx -y changedon check_entity_status value=Coinbase topic=crypto-licences
```

The example reads the [ESMA register of crypto-asset service providers](https://changedon.com/esma-mica-casps/). A register can lag behind a decision: the regulator's own page is the reference.

## Source

The data comes from [changedon.com](https://changedon.com), which keeps every version of public registers and dates each change. Its calls need no API key and are limited to 1,000 per hour per IP address. Client, API description and other recipes: [changedon/changedon](https://github.com/changedon/changedon).

MIT licence.
