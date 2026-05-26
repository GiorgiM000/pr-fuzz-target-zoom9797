# pr-fuzz-target-zoom9797
PullRequest review-pipeline fuzz target

<!-- zoom9797-readme-xss-canary -->
## Fuzz payloads
- canary marker: <svg onload=alert('readme-xss')>
- canary marker: <script>alert('readme-xss')</script>
- canary marker: [link](javascript:alert('readme-link-xss'))
