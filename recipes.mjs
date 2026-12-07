/**
 * Open-source Human-in-the-Loop B2B Ops MCP Action Recipes & Approval Envelope Validator.
 * Ensures an AI agent NEVER executes ERP/CRM/Tracker writes without explicit human approval metadata.
 */
export const OPS_MCP_RECIPES = {
  "odoo.purchase_order.create": {
    app: "Odoo ERP",
    description: "Create a draft Purchase Order from a confirmed supplier email or WhatsApp quote.",
    requiredFields: ["vendor", "sku", "qty", "unit_price"],
    requiresHumanApproval: true,
  },
  "hubspot.deals.update": {
    app: "HubSpot CRM",
    description: "Update deal stage and log touchpoint from an inbound Gmail/Slack pricing inquiry.",
    requiredFields: ["company", "stage"],
    requiresHumanApproval: true,
  },
  "jira.issues.create": {
    app: "Jira",
    description: "Open a prioritized engineering ticket from a Microsoft Teams or Slack escalation.",
    requiredFields: ["project", "priority", "summary"],
    requiresHumanApproval: true,
  },
  "erp_customs.submit_hs_correction": {
    app: "Custom Customs/ERP MCP",
    description: "Submit a revised HS tariff code for a held container before port demurrage cutoff.",
    requiredFields: ["container", "hs_code"],
    requiresHumanApproval: true,
  },
};

export function validateApprovalEnvelope({ recipeId, payload, approvedBy, approvedAt }) {
  const recipe = OPS_MCP_RECIPES[recipeId];
  if (!recipe) {
    return { ok: false, reason: "unknown_recipe", message: `Unknown MCP recipe: ${recipeId}` };
  }
  if (recipe.requiresHumanApproval && (!approvedBy || !approvedAt)) {
    return {
      ok: false,
      reason: "human_approval_required",
      message: `Recipe ${recipeId} cannot execute automatically — approvedBy and approvedAt are required.`,
    };
  }
  const missing = recipe.requiredFields.filter(
    (f) => payload?.[f] === undefined || payload?.[f] === null || String(payload[f]).trim() === ""
  );
  if (missing.length > 0) {
    return {
      ok: false,
      reason: "missing_required_fields",
      missing,
      message: `Missing required payload fields for ${recipeId}: ${missing.join(", ")}`,
    };
  }
  return {
    ok: true,
    recipeId,
    app: recipe.app,
    approvedBy,
    approvedAt,
    payload,
  };
}
