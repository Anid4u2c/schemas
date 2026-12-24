# ApplicantAlpha account identity migration (proposal)

The v1 schemas are proposed shared contracts, not current Firestore document schemas or authorization rules. The opportunity identity schema is a reference envelope, not a replacement for the complete opportunity record. Contract ownership belongs to this repository; ApplicantAlpha must pin an approved version before consuming it.

## Identity and privacy

Allocate an opaque Firestore document ID once per organization. Names and aliases are mutable attributes, not identity. Keep shared account data minimal and public to authenticated users only as permitted by deployed rules. Opportunity records remain owner-scoped under `users/{firebaseAuthUid}/applications/{applicationId}`. Firebase Auth UID is the authorization key and remains stable for a linked Firebase user. A verified Google provider subject may be retained separately for an explicitly justified cross-project identity mapping; it must never replace `request.auth.uid` or silently relink existing users. Never derive identity from email or accept a client-supplied provider subject as proof. Firebase UID fallback is an identity-resolution policy, not a fallback for Firestore authorization.

## Dry run and migration gates

1. Inventory account documents and all application documents by document ID without filtering on optional fields. Include legacy records missing timestamps; collect only necessary fields in a protected local report.
2. Create a deterministic, reviewable old-key-to-new-ID mapping; detect normalized-name collisions, ambiguous aliases, missing accounts and unknown references. Stop for review, never guess or auto-merge.
3. Freeze the mapping, snapshot source records securely, and record versions/update times. Dry-run counts and proposed changes before writes. Define rollback and concurrent-edit handling, and stop on any stale record.
4. Preserve every application ID and all child activity, event and contact paths; preserve stored Gmail-follow references. Never delete/recreate an application or its parent as part of this migration. Rewrite only approved account references through version-checked transactions or bounded batches with checkpoints, idempotent replay and audit. Avoid deleting old accounts until all owners and consumers are reconciled.
5. Update account creation, imports, matching, duplicate detection, merge UI and owner-scoped Firestore rules together. Shared accounts must not let one user rewrite another user's private opportunities. Review provider linking and merge authorization separately.
6. Emulator fixtures: legacy random application ID missing updatedAt with activity, event, contact and Gmail follow; duplicate names; ambiguous mapping; multiple owners; concurrent edits; interrupted/replayed runs; renamed account; conflicting same-role requisitions; nonexistent/deleted account; access isolation. Verify exact parent IDs and child references remain unchanged and no silent match or overwrite occurs.
7. Test release/rollback on isolated synthetic data. Live census, migration and production rule changes require an explicitly reviewed, environment-specific execution plan; no live writes in this proposal.
