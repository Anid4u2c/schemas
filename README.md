# Shared schemas

Reusable schemas are grouped by format:

- `json/` contains JSON Schema documents.

Consumers should reference the stable raw GitHub URL for a document under
`json/`, for example:

`https://raw.githubusercontent.com/Anid4u2c/schemas/main/json/project.schema.json`

The schemas use JSON Schema draft 2020-12.  Related schema references are
relative paths so that the set can be versioned or hosted together.

[Resource access grants](json/access-grant.schema.json) describe the shape of an
individual grant. Keep application roles, resource paths, and permission checks
in the consuming project. JSON Schema validates stored data. Firestore rules
or an authorized backend enforce access.

[Protected area policy v1](json/protected-area-policy/v1.schema.json) describes
requested application access, not active authorization or evidence of deployed
enforcement. PWA records may optionally reference it as `desiredAccess`.
JSON Schema rejects identical duplicate entries; consumers must additionally
validate unique area IDs, a trusted area manifest, and authorization boundaries.
Run the schema tests with `npm ci` and `npm test`.

## Workspace mapping

[Workspace mapping v1](json/workspace-mapping/v1.schema.json) describes local
`.codex/workspace.json` records with a lowercase workspace GUID and zero or more
GitHub repository mappings. Each mapping key is the exact GitHub repository
name. Its checkout path is derived as `repos/<key>`. A map has one entry per
exact key, so different entries cannot explicitly point to the same path.

Consumers should reject duplicate keys before JSON parsing can collapse them,
check case-folded name collisions, and verify that checkout real paths remain
inside the workspace's repository directory and match the expected Git remotes.
The schema validates JSON shape. Filesystem and Git checks belong to the local
consumer. Keep real workspace records local. The repository includes
[synthetic fixtures](examples/workspace-mapping/v1).
