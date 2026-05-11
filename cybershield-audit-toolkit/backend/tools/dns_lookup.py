import dns.resolver


def get_dns_records(domain):
    record_types = ["A", "AAAA", "MX", "NS", "TXT"]
    records = {}

    for record_type in record_types:
        try:
            answers = dns.resolver.resolve(domain, record_type)
            records[record_type] = [answer.to_text() for answer in answers]
        except Exception:
            records[record_type] = []

    has_records = any(len(value) > 0 for value in records.values())

    return {
        "domain": domain,
        "records": records,
        "has_records": has_records
    }