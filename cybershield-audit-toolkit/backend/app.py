from flask import Flask, request, jsonify
from flask_cors import CORS

from tools.website_scanner import scan_website
from tools.header_checker import check_security_headers
from tools.dns_lookup import get_dns_records
from tools.whois_lookup import get_whois_info
from tools.port_scanner import scan_common_ports
from tools.password_checker import check_password_strength
from tools.score_calculator import calculate_score

app = Flask(__name__)
CORS(app)


@app.route("/", methods=["GET"])
def home():
    return jsonify({
        "message": "CyberShield Audit Toolkit API is running",
        "status": "success"
    })


@app.route("/api/full-audit", methods=["POST"])
def full_audit():
    data = request.get_json()
    url = data.get("url", "").strip()

    if not url:
        return jsonify({"error": "Website URL is required"}), 400

    website_result = scan_website(url)

    if website_result.get("error"):
        return jsonify({
            "target": url,
            "error": website_result.get("error"),
            "message": "Website scan failed"
        }), 400

    domain = website_result.get("domain")

    headers_result = check_security_headers(website_result.get("final_url"))
    dns_result = get_dns_records(domain)
    whois_result = get_whois_info(domain)
    ports_result = scan_common_ports(domain)

    score_result = calculate_score(
        website_result,
        headers_result,
        dns_result,
        ports_result
    )

    return jsonify({
        "target": url,
        "domain": domain,
        "website": website_result,
        "headers": headers_result,
        "dns": dns_result,
        "whois": whois_result,
        "ports": ports_result,
        "score": score_result
    })


@app.route("/api/password-check", methods=["POST"])
def password_check():
    data = request.get_json()
    password = data.get("password", "")

    if not password:
        return jsonify({"error": "Password is required"}), 400

    result = check_password_strength(password)
    return jsonify(result)

import os

if __name__ == "__main__":
    port = int(os.environ.get("PORT", 5000))
    app.run(host="0.0.0.0", port=port)