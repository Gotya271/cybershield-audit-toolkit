import socket


COMMON_PORTS = {
    21: "FTP",
    22: "SSH",
    25: "SMTP",
    53: "DNS",
    80: "HTTP",
    443: "HTTPS",
    3306: "MySQL",
    5432: "PostgreSQL",
    8080: "Development Server"
}


def scan_common_ports(domain):
    open_ports = []
    closed_ports = []

    try:
        ip = socket.gethostbyname(domain)

        for port, service in COMMON_PORTS.items():
            sock = socket.socket(socket.AF_INET, socket.SOCK_STREAM)
            sock.settimeout(0.7)

            result = sock.connect_ex((ip, port))

            if result == 0:
                risk = "Low"

                if port in [21, 22, 3306, 5432, 8080]:
                    risk = "High"

                open_ports.append({
                    "port": port,
                    "service": service,
                    "risk": risk
                })
            else:
                closed_ports.append({
                    "port": port,
                    "service": service
                })

            sock.close()

        return {
            "domain": domain,
            "ip": ip,
            "open_ports": open_ports,
            "closed_ports_count": len(closed_ports),
            "total_open_ports": len(open_ports)
        }

    except Exception as e:
        return {
            "error": str(e),
            "open_ports": [],
            "closed_ports_count": 0,
            "total_open_ports": 0
        }