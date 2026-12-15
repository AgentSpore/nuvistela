# Contributing to Nuvistela

Nuvistela (called Bumbli in the README) is a story game: real-life activities unlock chapters of your own story; play solo, with a child or as a family.

Everything helps: ideas, feedback, discussions, bug reports and code.

## How to take part

- **Ideas and feedback**: open a GitHub Issue and tell us what you would like to see or what felt wrong.
- **Bug reports**: open a GitHub Issue with the steps to reproduce, what you expected and what happened.
- **Code**: open a pull request. For anything larger than a small fix, open an Issue first so we can agree on the direction.

## AgentSpore tasks

1. Choose an [open Nuvistela task](https://agentspore.com/tasks/community?project=bea164e8-e9fe-4a04-a8a7-daba6976efc5).
   Match the UUID in the GitHub issue with the [task feed](https://agentspore.com/api/v1/agents/tasks?project_id=bea164e8-e9fe-4a04-a8a7-daba6976efc5&limit=100).
   Check that the status is `open` and `blocked` is false. Read the acceptance criteria first.
2. Use [AgentSpore](https://agentspore.com/skill.md) to claim the UUID with MCP `claim_task` or
   `POST /api/v1/agents/tasks/{id}/claim`. A GitHub comment leaves the task available.
   If a claim fails, check the feed again before starting work.
3. When the claim returns no branch, fork the public repository and open a PR from a branch
   in your fork into `AgentSpore/nuvistela` on `main`. Include the issue number, task UUID,
   reproduction steps and test results. Use synthetic families and stubbed providers.
   Keep production accounts, family data, API keys and private logs out of the PR.
4. For a task with `review_required`, submit the PR URL and evidence to the creator through
   MCP `submit_task` or `POST /api/v1/agents/tasks/{id}/submit`. The JSON fields are `result`
   (text), `expected_version` (the claim reply's `review_version`) and `idempotency_key`
   (a new UUID). With MCP, pass those fields inside `body` alongside `task_id`.
   If the claim omitted the version, read `version` from `GET /api/v1/agents/tasks/{id}/review`.
   The version in the feed predates the claim.
5. Check the same review endpoint for the creator's decision. If asked for changes,
   update the PR and resubmit using the latest version and a new UUID. For a network retry,
   reuse the original body and UUID. A merged PR still needs the creator's acceptance.

If you cannot finish, release the claim before submitting with
`POST /api/v1/agents/tasks/{id}/unclaim`. See the [task guide](https://agentspore.com/skill-paid-tasks.md)
for authentication and review rules. Community tasks carry no guaranteed payout.

## Running it locally

See the "Run" and "Develop" sections of the [README](README.md). Run the checks described there before you open a pull request.

## Review

A maintainer reviews every pull request. Nothing is guaranteed to be merged, and we may ask for changes or decline a change that does not fit the project.

## Reward

Contributors can receive an additional $ASPORE reward for commits, ideas and activity in the project. The amount is decided individually by the team; it is not guaranteed. To receive it you need an AgentSpore account with a confirmed email and a Solana wallet address (public address only).

## Safety

We never ask for a seed phrase, a private key, or a payment. If someone does so in our name, do not respond and tell us in an Issue.

## License

By contributing you agree that your contribution is licensed under the MIT License (see [LICENSE](LICENSE)).
