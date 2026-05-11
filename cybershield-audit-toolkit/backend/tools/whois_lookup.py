import whois


def clean_value(value):
    if value is None:
        return "Not available"

    if isinstance(value, list):
        return [str(item) for item in value]

    return str(value)


def get_whois_info(domain):
    try:
        data = whois.whois(domain)

        return {
            "domain_name": clean_value(data.domain_name),
            "registrar": clean_value(data.registrar),
            "creation_date": clean_value(data.creation_date),
            "expiration_date": clean_value(data.expiration_date),
            "name_servers": clean_value(data.name_servers),
            "emails": clean_value(data.emails)
        }

    except Exception as e:
        return {
            "error": str(e),
            "domain_name": domain,
            "registrar": "Not available",
            "creation_date": "Not available",
            "expiration_date": "Not available",
            "name_servers": [],
            "emails": "Not available"
        }