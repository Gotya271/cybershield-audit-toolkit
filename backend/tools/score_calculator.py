def calculate_score(website, headers, dns, ports):
    score = 0
    issues = []
    recommendations = []

    if website.get("is_live"):
        score += 10
    else:
        issues.append("Website is not reachable.")
        recommendations.append("Check hosting, DNS, or server uptime.")

    if website.get("https_enabled"):
        score += 20
    else:
        issues.append("HTTPS is not enabled.")
        recommendations.append("Install and configure an SSL certificate.")

    status_code = website.get("status_code", 0)

    if 200 <= status_code < 400:
        score += 10
    else:
        issues.append(f"Website returned unhealthy status code: {status_code}")
        recommendations.append("Check server routing and application errors.")

    total_headers = headers.get("total_headers", 6)
    present_count = headers.get("present_count", 0)

    if total_headers:
        header_score = int((present_count / total_headers) * 35)
    else:
        header_score = 0

    score += header_score

    if present_count < total_headers:
        issues.append(f"{total_headers - present_count} security headers are missing.")
        recommendations.append("Add missing security headers like CSP, HSTS, X-Frame-Options.")

    if dns.get("has_records"):
        score += 10
    else:
        issues.append("DNS records were not found.")
        recommendations.append("Check DNS configuration.")

    open_ports = ports.get("open_ports", [])

    risky_ports = [
        port for port in open_ports
        if port.get("port") in [21, 22, 3306, 5432, 8080]
    ]

    if not risky_ports:
        score += 15
    else:
        issues.append("Risky ports are open.")
        recommendations.append("Restrict sensitive ports using firewall rules.")

    score = min(score, 100)

    if score >= 80:
        risk_level = "Low"
    elif score >= 50:
        risk_level = "Medium"
    else:
        risk_level = "High"

    return {
        "score": score,
        "risk_level": risk_level,
        "issues": issues,
        "recommendations": recommendations
    }