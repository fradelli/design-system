# Publish the design system on npm

The maintainer approved public npm distribution and the MIT license on 2026-12-01 for DS-E01-T06. This decision supersedes the private package distribution decision in [ADR 0001](0001-shared-design-system-foundation.md).

Publish `@fradelli/ui` to the public npm registry so consumers can install an exact version without a token. Keep the existing GitHub Packages channel for its current consumers.

The release workflow owns publication. Verify a clean installation of the exact public version and its lockfile integrity before closing the roadmap task.
