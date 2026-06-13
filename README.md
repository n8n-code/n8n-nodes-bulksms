# @n8n-dev/n8n-nodes-bulksms

![bulksms Banner](banner.svg)

[![npm version](https://img.shields.io/npm/v/@n8n-dev/n8n-nodes-bulksms.svg)](https://www.npmjs.com/package/@n8n-dev/n8n-nodes-bulksms)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)

---

**Stop writing bulksms API integrations by hand.**

Every time you connect n8n to bulksms, you waste hours mapping endpoints, defining parameters, and debugging schemas. You copy-paste from docs, fix edge cases, and pray nothing breaks.

**What if connecting n8n to bulksms took 5 minutes, not half a day?**

This node gives you **6+ resources** out of the box: **Blocked Numbers**, **Credits**, **Message**, **Profile**, **Attachments**, and 1 more: with full CRUD operations, typed parameters, and zero manual configuration.

---

## What You Get

- **Zero boilerplate**: Resources, operations, and fields are pre-configured and ready to use
- **Full CRUD**: Create, read, update, and delete support where the API allows it
- **Typed parameters**: No more guessing field types
- **Built-in auth**: API key authentication, ready to go
- **Declarative**: Native n8n performance, no custom execute() overhead

---

## Install

```bash
npm install @n8n-dev/n8n-nodes-bulksms
```

**Or in n8n:**
1. **Settings → Community Nodes → Install**
2. Search: `@n8n-dev/n8n-nodes-bulksms`
3. Click **Install**

---

## Quick Start

1. Install the node (above)
2. Add credentials: **bulksms API** → paste your API key
3. Drag the **bulksms** node into your workflow
4. Pick a resource → pick an operation → done.

That's it. No configuration files. No code. It just works.

---

## Resources

<details>
<summary><b>Blocked Numbers</b> (2 operations)</summary>

- Get List blocked numbers
- Post Create a blocked number

</details>

<details>
<summary><b>Credits</b> (1 operations)</summary>

- Post Transfer credits to another account

</details>

<details>
<summary><b>Message</b> (4 operations)</summary>

- Get Retrieve Messages
- Post Send Messages
- Get Send message by simple GET or POST
- Get List Related Messages

</details>

<details>
<summary><b>Profile</b> (1 operations)</summary>

- Get profile

</details>

<details>
<summary><b>Attachments</b> (1 operations)</summary>

- Post Upload an attachment via a signed URL

</details>

<details>
<summary><b>Webhooks</b> (3 operations)</summary>

- Get List webhooks
- Post Create a WEBHOOK
- Delete a WEBHOOK

</details>

---

## Why This Node?

**Without this node:**
- Hours of manual API integration
- Copy-pasting from bulksms docs
- Debugging auth, pagination, error handling
- Maintaining your own client code

**With this node:**
- Install → configure → use. 5 minutes.
- Auto-generated from the official bulksms OpenAPI spec
- Always up to date when the API changes
- Native n8n performance

---

## Auto-Generated
This node was auto-generated from the official **bulksms** OpenAPI specification using
[@n8n-dev/n8n-openapi-node-ultimate](https://github.com/kelvinzer0/n8n-openapi-node-ultimate),
then validated against the live API so you get accurate types and real parameters, not guesswork.

When the bulksms API updates, this node updates too.

---


## License

MIT © [kelvinzer0](https://github.com/n8n-code)
