# Changelog

## 0.2.1

- README: installation from the nodes panel, on n8n Cloud and self-hosted, now that QRavate is a verified community node. No change in the nodes.

## 0.2.0

- QRavate node, resource GS1 Product: create or update a product by GTIN, get, get many, set a GS1 link (digital product passport and the other GS1 link types).
- QRavate node, resource E-Label: create, update, publish, get and list wine e-labels.
- New QRavate Products Trigger node (polling, Essential plan and above): new GS1 product, new wine e-label, wine e-label published.
- The credential test reads the integrations API, so a key from the Free plan connects. QR codes and triggers need the Essential plan.

## 0.1.0

- QRavate node: create, get, list, update, pause, resume and delete QR codes; read scan stats.
- QRavate Trigger node: QR code created, destination changed, state changed, scan threshold reached. Webhook signatures are verified.
