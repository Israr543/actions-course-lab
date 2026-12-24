# GitHub Actions course lab

This repository contains the [workflow files](.github/workflows) for a practical GitHub Actions exercise.
The [Actions tab](https://github.com/Israr543/actions-course-lab/actions) shows the events, job graphs and logs.

| Module | Exercise | Evidence |
| --- | --- | --- |
| 1 | Inspect repository permissions | Settings → Actions → General (requires repository access) |
| 2A | Filter pushes and pull requests on main and dev | [Push](https://github.com/Israr543/actions-course-lab/actions/runs/51623544203) and [pull request](https://github.com/Israr543/actions-course-lab/actions/runs/51624235456) |
| 2B | Run a cron workflow on the default branch | [Schedule history](https://github.com/Israr543/actions-course-lab/actions/workflows/02b-schedule.yml) |
| 2C | Supply three inputs with workflow_dispatch | [CLI greeting](https://github.com/Israr543/actions-course-lab/actions/runs/51624015232) |
| 2D | Send a custom-webhook event by HTTP POST | [External dispatch](https://github.com/Israr543/actions-course-lab/actions/runs/51624024419) |
| 3 | Inspect contexts, step conditions and a dependent job | [Context checks](https://github.com/Israr543/actions-course-lab/actions/runs/51624053930) |
| 4 | Verify a variable, a masked secret and a read-only job token | [Repository and Git checks](https://github.com/Israr543/actions-course-lab/actions/runs/51624053858) |
| 5A | Run Ubuntu, Windows PowerShell with Chocolatey and macOS Swift | [Hosted jobs](https://github.com/Israr543/actions-course-lab/actions/runs/51624053903) |
| 5B | Restrict a manual job to a labeled self-hosted runner | [One-job runner](https://github.com/Israr543/actions-course-lab/actions/runs/51627196033) |
| 6A and 6B | Test Node 22 and 24 on two operating systems | [Cache save](https://github.com/Israr543/actions-course-lab/actions/runs/51624435394) and [cache restore](https://github.com/Israr543/actions-course-lab/actions/runs/51624641215) |
| 6C | Check PostgreSQL health, port mapping and a SQL assertion | [Service job](https://github.com/Israr543/actions-course-lab/actions/runs/51624435480) |
| 7 | Verify outputs from the [JavaScript action](https://github.com/Israr543/actions-course-greeting/tree/v1.0.0) | [Greeting and event](https://github.com/Israr543/actions-course-lab/actions/runs/51624829430) |

## Reproduce a run

The scheduled exercise requests a run every five minutes until GitHub delivers the event.
Once the default-branch check succeeds, the job uses its Actions write permission to disable only its own schedule.
Re-enable **02B - Scheduled check** in Actions to repeat it. The other workflows are unaffected.

Choose **02C - Manual greeting** in Actions, select **Run workflow**, and submit the three fields on main.
For a separate CLI demonstration, run this command with an authenticated GitHub CLI.

```sh
gh workflow run 02c-manual.yml -R Israr543/actions-course-lab --ref main -f name=Israr543 -f greeting=Welcome -f data=CLI
```

To repeat the external event in Bash, supply a repository-scoped token through the environment.
The dispatch endpoint requires Contents write access. Keep the token out of the terminal history and logs.

```sh
printf 'Authorization: Bearer %s\n' "$GH_TOKEN" | curl -sS -H @- \
  -X POST -H 'Accept: application/vnd.github+json' \
  -H 'Content-Type: application/json' -H 'X-GitHub-Api-Version: 2026-03-10' \
  --data '{"event_type":"custom-webhook","client_payload":{"source":"curl"}}' \
  -w 'HTTP %{http_code}\n' https://api.github.com/repos/Israr543/actions-course-lab/dispatches
```

The context and data jobs use a public configuration variable named COURSE_NAME and a disposable secret named MY_SECRET.
The self-hosted workflow is owner-only and manual. Use an isolated disposable runner without personal files or a Docker socket.
Run `npm ci` and `npm test` locally with Node 22 or later to repeat the runtime checks.
