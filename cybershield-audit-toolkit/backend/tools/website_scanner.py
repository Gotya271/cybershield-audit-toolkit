import time
import requests
from urllib.parse import urlparse


def normalize_url(url):
    if not url.startswith("http://") and not url.startswith("https://"):
        url = "https://" + url
    return url


def extract_domain(url):
    parsed = urlparse(url)
    return parsed.netloc.replace("www.", "")


def scan_website(url):
    try:
        normalized_url = normalize_url(url)

        start_time = time.time()

        response = requests.get(
            normalized_url,
            timeout=8,
            allow_redirects=True,
            headers={
                "User-Agent": "CyberShieldAuditToolkit/1.0"
            }
        )

        end_time = time.time()

        final_url = response.url
        domain = extract_domain(final_url)
        response_time_ms = round((end_time - start_time) * 1000, 2)

        return {
            "input_url": url,
            "final_url": final_url,
            "domain": domain,
            "is_live": True,
            "status_code": response.status_code,
            "response_time_ms": response_time_ms,
            "https_enabled": final_url.startswith("https://"),
            "server": response.headers.get("Server", "Not disclosed"),
            "content_type": response.headers.get("Content-Type", "Unknown")
        }

    except requests.exceptions.SSLError:
        return {
            "error": "SSL certificate error. Website may have invalid HTTPS certificate."
        }

    except requests.exceptions.ConnectionError:
        return {
            "error": "Connection failed. Website may be down or domain may be incorrect."
        }

    except requests.exceptions.Timeout:
        return {
            "error": "Request timed out. Website is taking too long to respond."
        }

    except Exception as e:
        return {
            "error": str(e)
        }