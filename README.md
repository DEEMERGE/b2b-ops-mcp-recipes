# `b2b-ops-mcp-recipes`

Open-source **human-in-the-loop MCP action schemas & approval-gate validators** for connecting unstructured workplace conversations (Slack, Microsoft Teams, Gmail, Outlook, WhatsApp) to business systems:

- `odoo.purchase_order.create` — Supplier quote → Draft Odoo Purchase Order
- `hubspot.deals.update` — Inbound pricing request → HubSpot deal update
- `jira.issues.create` — Customer escalation → Assigned Jira ticket
- `erp_customs.submit_hs_correction` — Customs hold notice → Custom ERP MCP filing

Every recipe enforces an explicit approval envelope (`approvedBy`, `approvedAt`) so AI agents **never write to ERPs, CRMs, or issue trackers without human sign-off**.

---

### Want the complete cross-channel board + approval UI out of the box?
See how DEEMERGE runs these exact recipes across Slack, Teams, Gmail, Outlook, and any custom MCP server at **https://www.deemerge.ai/demo**.

MIT License.
