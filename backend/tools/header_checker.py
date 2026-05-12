import requests


SECURITY_HEADERS = {
    "Content-Security-Policy": {
        "risk": "High",
        "why": "Helps reduce Cross-Site Scripting attacks.",
        "fix": "Add a Content-Security-Policy header to control allowed resources."
    },
    "X-Frame-Options": {
        "risk": "Medium",
        "why": "Helps prevent clickjacking attacks.",
        "fix": "Add X-Frame-Options: DENY or SAMEORIGIN."
    },
    "X-Content-Type-Options": {
        "risk": "Medium",
        "why": "Prevents MIME-type sniffing by browsers.",
        "fix": "Add X-Content-Type-Options: nosniff."
    },
    "Strict-Transport-Security": {
        "risk": "High",
        "why": "Forces browsers to use HTTPS.",
        "fix": "Add Strict-Transport-Security header with max-age."
    },
    "Referrer-Policy": {
        "risk": "Low",
        "why": "Controls how much referrer information is shared.",
        "fix": "Add Referrer-Policy: strict-origin."
    },
    "Permissions-Policy": {
        "risk": "Low",
        "why": "Controls browser features like camera, microphone, location.",
        "fix": "Add Permissions-Policy header to restrict unused features."
    }
}


def check_security_headers(url):
    try:
        response = requests.get(
            url,
            timeout=8,
            allow_redirects=True,
            headers={
                "User-Agent": "CyberShieldAuditToolkit/1.0"
            }
        )

        present_headers = {}
        missing_headers = []

        for header, info in SECURITY_HEADERS.items():
            value = response.headers.get(header)

            if value:
                present_headers[header] = value
            else:
                missing_headers.append({
                    "name": header,
                    "risk": info["risk"],
                    "why": info["why"],
                    "fix": info["fix"]
                })

        return {
            "present": present_headers,
            "missing": missing_headers,
            "present_count": len(present_headers),
            "total_headers": len(SECURITY_HEADERS)
        }

    except Exception as e:
        return {
            "error": str(e),
            "present": {},
            "missing": [],
            "present_count": 0,
            "total_headers": len(SECURITY_HEADERS)
        }