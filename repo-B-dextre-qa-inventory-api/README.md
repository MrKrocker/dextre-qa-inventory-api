# dextre-qa-inventory-api (QA fixture, repo B)

Deliberately conflicts with dextre-qa-orders-api:
- lodash 4.17.21 here vs 4.17.15 in orders-api
- express 4.21.2 here vs 4.18.2 in orders-api

Conventions: routes in `src/routes/<name>.route.js`, logic in `src/services/<name>.service.js`,
stock levels are keyed by SKU (e.g. `WIDGET-RED`), errors as `{ error: { code, message } }`.
