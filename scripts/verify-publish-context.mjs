const requiredContext = {
  GITHUB_ACTIONS: "true",
  GITHUB_REPOSITORY: "fradelli/design-system",
  GITHUB_REF: "refs/heads/main",
};

for (const [name, expected] of Object.entries(requiredContext)) {
  if (process.env[name] !== expected) {
    console.error(`Publishing denied: ${name} does not match the release context.`);
    process.exit(1);
  }
}

if (!["push", "workflow_dispatch"].includes(process.env.GITHUB_EVENT_NAME)) {
  console.error("Publishing denied: only the Release workflow can publish.");
  process.exit(1);
}

// GitHub Packages receives a token on push; public npm exchanges a GitHub OIDC token on a manual run.
const credential =
  process.env.GITHUB_EVENT_NAME === "push"
    ? process.env.NODE_AUTH_TOKEN
    : process.env.ACTIONS_ID_TOKEN_REQUEST_URL && process.env.ACTIONS_ID_TOKEN_REQUEST_TOKEN;

if (!credential) {
  console.error("Publishing denied: ephemeral registry credential is missing.");
  process.exit(1);
}

console.log("Publishing context validated for main in fradelli/design-system.");
