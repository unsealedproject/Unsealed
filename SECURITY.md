# Security policy

## Supported versions

There is one live site, **unsealed.is**, and its Tor address. The `site/` folder here is a copy of its public pages, updated in batches. The code that runs on the server, such as the submission form, isn't in this repository. The `.php` files in the top folder are from the first version and aren't what runs today.

## Reporting a vulnerability

If you discover a security issue — anything that could expose someone who shared a case, leak data or passwords, or let an attacker run code on the server — please **do NOT open a public GitHub issue.**

Instead, email **unsealedproject@proton.me** with:

1. A description of the vulnerability
2. Steps to reproduce (or a proof-of-concept — but do NOT attack real user data)
3. The potential impact as you see it
4. Your preferred contact / credit name (or "anonymous" if you prefer)

We'll acknowledge receipt within 72 hours. If the issue is verified and in scope, we'll work on a fix and coordinate disclosure with you. Public acknowledgment in release notes is offered if desired.

## Scope

### In scope
- Any server-side RCE, SQLi, SSRF, LFI, authentication bypass
- Any leak of submission data, private codes or locked case details
- Any way to deanonymize a submitter from released data
- Any page that makes a visitor's browser contact another company
- Any configuration flaw that bypasses the Tor hidden service's isolation
- CSP bypass, missing security header, insecure cookie (we don't set cookies, so any cookie header is a finding)
- Anything that stores a visitor's network address, browser details or referring page. The one exception is on the [privacy page](https://unsealed.is/privacy/): to stop abuse, the server counts requests for up to an hour using a scrambled form of the address
- Client-side fingerprinting surface we missed

### Out of scope
- Denial-of-service via sustained high-volume traffic 
- Social-engineering of the operator
- Physical access to the server
- Vulnerabilities in upstream dependencies that we have no reasonable mitigation for
- Self-XSS / local-only attacks
- Missing security headers that don't apply to our threat model (we deliberately don't set some — HPKP, etc.)

## Safe-harbor

Good-faith security research that follows this policy will not lead to legal action. We ask that you:

- Stay within the scope above
- Don't access submitter data beyond what's necessary to demonstrate the vulnerability
- Don't publicly disclose the issue before we've had a reasonable window to fix it (typically 90 days, or sooner if there's active exploitation)
- Don't monetize the finding (no paid bug-bounty program — this is a public-interest project)

## Hall of fame

We keep a short list of researchers who've reported verified issues. Ask for credit in your report if you'd like to be listed.

---

*Last updated: 2026-12-29*
