# Shared schemas

Reusable schemas are grouped by format:

- `json/` contains JSON Schema documents.

Consumers should reference the stable raw GitHub URL for a document under
`json/`, for example:

`https://raw.githubusercontent.com/Anid4u2c/schemas/main/json/project.schema.json`

The schemas use JSON Schema draft 2020-12.  Related schema references are
relative paths so that the set can be versioned or hosted together.

## Decision evidence packages

This repository owns the versioned decision evidence contract. CivicLedger is
a consumer. Validate public decision exports against
[`json/decision-evidence/v1/evidence-package.schema.json`](json/decision-evidence/v1/evidence-package.schema.json).
The [synthetic example](examples/decision-evidence/v1/synthetic-decision.json) uses a
fictional municipality and reserved example URLs.

Use a Draft 2020-12 validator with date, date-time, and URI format checks enabled.
Load the schemas in the v1 directory together so the relative references resolve
locally. The canonical schema URLs follow this repository's raw GitHub convention.
Consumers should bundle the directory from a reviewed commit or tag and register
the schemas using their declared IDs.

- `schemaVersion` is the wire-format version. The `v1` directory identifies the
  major version. A package ID stays stable across revisions. A corrected or
  retracted package points to its preceding revision, which may be distributed
  separately.
- A source ID identifies a publication. A source-version ID identifies the
  specific retrieval record cited by the package. An archived-byte record
  carries the digest and size of the archived bytes. A link-only record states
  why no byte-level snapshot is represented. PDF page locators are one-based and
  can also carry the label printed on the page.
- Aggregate vote records state recorded totals. Optional counts are omitted
  when unavailable, with zero reserved for a recorded zero. Individual vote
  records identify an office term and cite the recorded position. Coverage gaps
  distinguish an explicitly unrecorded result from an unknown result.
- The publishing service checks ID uniqueness, same-package citation resolution,
  source and excerpt permissions, revision history, vote attribution, and human
  approval. It applies access rules and serves the approved current revision.
  A retracted archival package can retain the record for audit. Consumers should
  display the retraction prominently and exclude that revision from current
  findings.
- The package is a portable public export. Raw files, private storage locations,
  editorial drafts and backend access rules live in CivicLedger. Field and array
  limits govern the export contract. Firestore sizing and indexing are separate
  implementation constraints.
