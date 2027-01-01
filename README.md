# n8n-nodes-qravate

[![CI](https://github.com/QRavate/n8n-nodes-qravate/actions/workflows/ci.yml/badge.svg)](https://github.com/QRavate/n8n-nodes-qravate/actions/workflows/ci.yml)
[![Contract test](https://github.com/QRavate/n8n-nodes-qravate/actions/workflows/contract.yml/badge.svg)](https://github.com/QRavate/n8n-nodes-qravate/actions/workflows/contract.yml)
[![npm](https://img.shields.io/npm/v/n8n-nodes-qravate)](https://www.npmjs.com/package/n8n-nodes-qravate)

n8n community nodes for [QRavate](https://www.qravate.com/en/integrations/n8n): dynamic QR codes, [GS1 Digital Link](https://www.qravate.com/en/gs1-digital-link) products with their [digital product passport](https://www.qravate.com/en/digital-product-passport) link, and [wine e-labels](https://www.qravate.com/en/wine-e-label). Create and update them from your data, and start workflows on QRavate events.

[n8n](https://n8n.io/) is a [fair-code licensed](https://docs.n8n.io/sustainable-use-license/) workflow automation platform.

[Installation](#installation) · [Operations](#operations) · [Credentials](#credentials) · [Compatibility](#compatibility) · [Usage](#usage) · [Resources](#resources)

## Installation

QRavate is a [verified community node](https://docs.n8n.io/integrations/community-nodes/installation-and-management/install-verified-community-nodes).

**n8n Cloud and self-hosted n8n**: open the nodes panel, search for **QRavate** and click **Install**. On n8n Cloud, the **Verified Community Nodes** option must be enabled in the [Admin Panel](https://app.n8n.cloud/dashboard).

**From npm, on a self-hosted n8n** (to choose the version): go to **Settings → Community nodes → Install** and enter `n8n-nodes-qravate`. If n8n answers that the package is not vetted for installation, set `N8N_UNVERIFIED_PACKAGES_ENABLED=true` and restart it.

## Operations

**QRavate** node, resource **QR Code**:

| Operation | What it does |
|---|---|
| Create | Create a dynamic QR code with a name and a destination URL |
| Get | Get a QR code by ID |
| Get Many | List QR codes, newest first, with search and state filters |
| Update | Change the destination or the name. The printed QR code stays the same. |
| Pause / Resume | Pause a QR code (scanners see a neutral page) or send scans to the destination again |
| Get Stats | Scans over a period: total, unique visitors, per day, countries, devices |
| Delete | Delete a QR code. It can be restored for 30 days from your QRavate account. |

Resource **GS1 Product** (every plan):

| Operation | What it does |
|---|---|
| Create or Update | Add a product by its GTIN and create its GS1 QR code, within your plan. Sending the same GTIN again updates it. |
| Get | Get a product by its GTIN, with its QR code as SVG and PNG |
| Get Many | List the products of your catalogue |
| Set Link | Add, replace or remove one GS1 link: digital product passport (`gs1:dpp`), instructions, recall… |

Resource **E-Label** (every plan):

| Operation | What it does |
|---|---|
| Create | Create a wine e-label (ingredients and nutrition, in the EU languages you sell in) with its regulatory QR code, published if you ask |
| Update | Change the draft: only the fields you set |
| Publish | Publish the draft as a new version, hosted for 10 years |
| Get / Get Many | Read e-labels, their publication state and what blocks publication |

The node can also be used as a tool by n8n AI agents.

**QRavate Products Trigger** node (Essential, Pro and Max plans) polls QRavate and starts a workflow when a GS1 product is added, a wine e-label is created, or an e-label is published (once per version).

**QRavate Trigger** node (Essential, Pro and Max plans), starts a workflow when:

- a QR code is created (`qr.created`);
- the destination of a QR code changes (`qr.destination_changed`);
- a QR code is paused or resumed (`qr.state_changed`);
- a QR code reaches a number of scans (`scans.threshold`).

The trigger registers its webhook in your QRavate workspace when the workflow is activated and removes it when the workflow is deactivated. Every call is checked against the webhook's signature (`X-Webhook-Signature`).

## Credentials

1. In your QRavate account, open **Integrations → API and webhooks** and create a key. It starts with `sk_` and is shown only once. Keys work on every plan: GS1 products and e-labels from the Free plan; QR codes and both triggers from the **Essential** plan. Automated creations and updates per month: 200 on Free, 2,000 on Essential, 20,000 on Pro, unlimited on Max ([pricing](https://www.qravate.com/en/pricing)).
2. In n8n, create a **QRavate API** credential and paste the key. Leave the API URL as it is.

The key gives access to one workspace. Revoke it from QRavate at any time.

## Compatibility

Requires n8n 2.46.1 or later.

## Usage

- QR code IDs come from **Create**, **Get Many** or the trigger output (`data.id`).
- Dates for **Get Stats** use the `YYYY-MM-DD` format, in Paris time. Without dates, you get the last 30 days.
- The API allows 120 requests per minute per key.

## Resources

- [QRavate API documentation](https://www.qravate.com/docs)
- [n8n community nodes documentation](https://docs.n8n.io/integrations/#community-nodes)
- Questions or bugs: [open an issue](https://github.com/QRavate/n8n-nodes-qravate/issues) or write to support@qravate.com.

## Version history

See [CHANGELOG.md](CHANGELOG.md).
