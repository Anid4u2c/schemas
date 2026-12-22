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
