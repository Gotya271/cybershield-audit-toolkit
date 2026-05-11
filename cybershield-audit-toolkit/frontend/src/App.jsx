import { useState } from "react"
import { motion } from "framer-motion"
import {
  FaShieldAlt,
  FaGlobe,
  FaLock,
  FaServer,
  FaNetworkWired,
  FaKey,
  FaExclamationTriangle,
  FaCheckCircle,
  FaSearch,
  FaFileAlt,
} from "react-icons/fa"
import API from "./api"

function App() {
  const [url, setUrl] = useState("")
  const [password, setPassword] = useState("")
  const [auditResult, setAuditResult] = useState(null)
  const [passwordResult, setPasswordResult] = useState(null)
  const [loading, setLoading] = useState(false)
  const [passwordLoading, setPasswordLoading] = useState(false)
  const [error, setError] = useState("")

  const runAudit = async () => {
    if (!url.trim()) {
      setError("Please enter a website URL.")
      return
    }

    setLoading(true)
    setError("")
    setAuditResult(null)

    try {
      const response = await API.post("/api/full-audit", {
        url: url.trim(),
      })

      setAuditResult(response.data)
    } catch (err) {
      setError(
        err.response?.data?.error ||
          "Something went wrong while running the audit."
      )
    } finally {
      setLoading(false)
    }
  }

  const checkPassword = async () => {
    if (!password.trim()) {
      setPasswordResult(null)
      return
    }

    setPasswordLoading(true)

    try {
      const response = await API.post("/api/password-check", {
        password,
      })

      setPasswordResult(response.data)
    } catch (err) {
      setPasswordResult({
        strength: "Error",
        score: 0,
        risk: "Unknown",
        suggestions: ["Unable to check password right now."],
      })
    } finally {
      setPasswordLoading(false)
    }
  }

  const getRiskColor = (risk) => {
    if (risk === "Low") {
      return "text-green-400 border-green-400/30 bg-green-500/10"
    }

    if (risk === "Medium") {
      return "text-yellow-400 border-yellow-400/30 bg-yellow-500/10"
    }

    if (risk === "High") {
      return "text-red-400 border-red-400/30 bg-red-500/10"
    }

    return "text-cyan-400 border-cyan-400/30 bg-cyan-500/10"
  }

  const getScoreColor = (score) => {
    if (score >= 80) return "text-green-400"
    if (score >= 50) return "text-yellow-400"
    return "text-red-400"
  }

  return (
    <div className="min-h-screen bg-slate-950 text-white cyber-grid overflow-x-hidden">
      {/* Navbar */}
      <nav className="sticky top-0 z-50 bg-slate-950/80 backdrop-blur-xl border-b border-cyan-400/20 px-6 md:px-16 py-5 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <FaShieldAlt className="text-cyan-400 text-3xl" />
          <div>
            <h1 className="text-xl md:text-2xl font-bold text-cyan-400">
              CyberShield
            </h1>
            <p className="text-xs text-gray-400">Audit Toolkit</p>
          </div>
        </div>

        <div className="hidden md:flex gap-8 text-sm text-gray-300">
          <a href="#scanner" className="hover:text-cyan-400 transition">
            Scanner
          </a>
          <a href="#results" className="hover:text-cyan-400 transition">
            Results
          </a>
          <a href="#password" className="hover:text-cyan-400 transition">
            Password Check
          </a>
        </div>
      </nav>

      {/* Hero */}
      <section className="px-6 md:px-16 py-20 md:py-28 relative">
        <div className="absolute top-20 right-10 w-72 h-72 bg-cyan-500/10 rounded-full blur-3xl"></div>
        <div className="absolute bottom-10 left-10 w-72 h-72 bg-blue-500/10 rounded-full blur-3xl"></div>

        <motion.div
          initial={{ opacity: 0, y: 35 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="relative max-w-5xl mx-auto text-center"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-cyan-500/10 border border-cyan-400/30 text-cyan-400 text-sm mb-8">
            <FaShieldAlt />
            Educational & Authorized Security Testing Only
          </div>

          <h2 className="text-4xl md:text-7xl font-extrabold leading-tight">
            Real-World Website
            <span className="block text-cyan-400 drop-shadow-[0_0_25px_cyan]">
              Security Audit Toolkit
            </span>
          </h2>

          <p className="mt-8 text-gray-300 max-w-3xl mx-auto text-lg leading-8">
            Scan your own website for HTTPS status, missing security headers,
            DNS records, WHOIS information, common open ports, password strength
            and final security score.
          </p>

          <div className="mt-10 grid md:grid-cols-4 gap-4 max-w-4xl mx-auto">
            <MiniFeature icon={<FaGlobe />} title="Website Check" />
            <MiniFeature icon={<FaLock />} title="Header Analysis" />
            <MiniFeature icon={<FaNetworkWired />} title="DNS & Ports" />
            <MiniFeature icon={<FaFileAlt />} title="Security Score" />
          </div>
        </motion.div>
      </section>

      {/* Safety Warning */}
      <section className="px-6 md:px-16">
        <div className="max-w-5xl mx-auto bg-red-500/10 border border-red-400/30 rounded-3xl p-6 flex gap-4 glow-card">
          <FaExclamationTriangle className="text-red-400 text-3xl shrink-0 mt-1" />
          <div>
            <h3 className="text-red-400 font-bold text-lg">
              Ethical Use Notice
            </h3>
            <p className="text-gray-300 mt-2 leading-7">
              Use this tool only on websites, servers, or systems you own or
              have permission to test. Unauthorized scanning may be illegal.
            </p>
          </div>
        </div>
      </section>

      {/* Scanner */}
      <section id="scanner" className="px-6 md:px-16 py-20">
        <div className="max-w-5xl mx-auto bg-slate-900/90 border border-cyan-400/20 rounded-[32px] p-8 md:p-12 glow-card">
          <div className="flex items-center gap-4 mb-8">
            <div className="w-14 h-14 rounded-2xl bg-cyan-500/10 border border-cyan-400/30 flex items-center justify-center text-cyan-400 text-2xl">
              <FaSearch />
            </div>

            <div>
              <h2 className="text-3xl font-bold text-white">
                Run Website Security Audit
              </h2>
              <p className="text-gray-400 mt-1">
                Enter your website URL to start the audit.
              </p>
            </div>
          </div>

          <div className="flex flex-col md:flex-row gap-4">
            <input
              type="text"
              value={url}
              onChange={(e) => setUrl(e.target.value)}
              placeholder="https://example.com"
              className="flex-1 px-5 py-4 rounded-2xl bg-slate-950 border border-cyan-400/20 text-white outline-none focus:border-cyan-400"
            />

            <button
              onClick={runAudit}
              disabled={loading}
              className="px-8 py-4 rounded-2xl bg-cyan-500 text-black font-bold hover:bg-white transition disabled:opacity-60"
            >
              {loading ? "Scanning..." : "Run Audit"}
            </button>
          </div>

          {error && (
            <div className="mt-6 bg-red-500/10 border border-red-400/30 text-red-300 rounded-2xl p-4">
              {error}
            </div>
          )}

          {loading && (
            <div className="mt-8">
              <div className="h-3 bg-slate-800 rounded-full overflow-hidden">
                <motion.div
                  initial={{ width: "0%" }}
                  animate={{ width: "100%" }}
                  transition={{ duration: 2, repeat: Infinity }}
                  className="h-full bg-cyan-400"
                />
              </div>
              <p className="text-cyan-400 mt-4">
                Checking website, headers, DNS, WHOIS, ports and score...
              </p>
            </div>
          )}
        </div>
      </section>

      {/* Results */}
      {auditResult && (
        <section id="results" className="px-6 md:px-16 pb-20">
          <div className="max-w-6xl mx-auto">
            <div className="mb-10 text-center">
              <h2 className="text-4xl font-bold text-white">Audit Results</h2>
              <p className="text-gray-400 mt-3">
                Target:{" "}
                <span className="text-cyan-400">{auditResult.target}</span>
              </p>
            </div>

            <div className="bg-slate-900 border border-cyan-400/20 rounded-[32px] p-8 mb-10 glow-card">
              <div className="grid md:grid-cols-2 gap-8 items-center">
                <div>
                  <h3 className="text-2xl font-bold text-white">
                    Security Score
                  </h3>
                  <p className="text-gray-400 mt-2">
                    Final score based on HTTPS, headers, DNS, ports and website
                    health.
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-6">
                  <div
                    className={`text-6xl font-extrabold ${getScoreColor(
                      auditResult.score.score
                    )}`}
                  >
                    {auditResult.score.score}
                    <span className="text-2xl text-gray-400">/100</span>
                  </div>

                  <span
                    className={`px-4 py-2 rounded-full border font-bold ${getRiskColor(
                      auditResult.score.risk_level
                    )}`}
                  >
                    {auditResult.score.risk_level} Risk
                  </span>
                </div>
              </div>
            </div>

            <div className="grid lg:grid-cols-2 gap-8">
              <ResultCard
                icon={<FaGlobe />}
                title="Website Health"
                items={[
                  ["Domain", auditResult.website.domain],
                  ["Final URL", auditResult.website.final_url],
                  ["Live", auditResult.website.is_live ? "Yes" : "No"],
                  ["Status Code", auditResult.website.status_code],
                  [
                    "Response Time",
                    `${auditResult.website.response_time_ms} ms`,
                  ],
                  [
                    "HTTPS",
                    auditResult.website.https_enabled ? "Enabled" : "Disabled",
                  ],
                  ["Server", auditResult.website.server],
                ]}
              />

              <div className="bg-slate-900 border border-cyan-400/20 rounded-[28px] p-7 glow-card">
                <div className="flex items-center gap-3 mb-6">
                  <FaLock className="text-cyan-400 text-2xl" />
                  <h3 className="text-2xl font-bold">Security Headers</h3>
                </div>

                <p className="text-gray-400 mb-4">
                  Present:{" "}
                  <span className="text-green-400">
                    {auditResult.headers.present_count}
                  </span>{" "}
                  / {auditResult.headers.total_headers}
                </p>

                {Object.keys(auditResult.headers.present).length > 0 && (
                  <div className="mb-6">
                    <h4 className="text-green-400 font-bold mb-3">
                      Present Headers
                    </h4>

                    <div className="space-y-2">
                      {Object.keys(auditResult.headers.present).map(
                        (header) => (
                          <div
                            key={header}
                            className="flex items-center gap-2 text-sm text-gray-300 bg-green-500/10 border border-green-400/20 rounded-xl p-3"
                          >
                            <FaCheckCircle className="text-green-400" />
                            {header}
                          </div>
                        )
                      )}
                    </div>
                  </div>
                )}

                <h4 className="text-red-400 font-bold mb-3">
                  Missing Headers
                </h4>

                <div className="space-y-3 max-h-72 overflow-y-auto pr-2">
                  {auditResult.headers.missing.length > 0 ? (
                    auditResult.headers.missing.map((header, index) => (
                      <div
                        key={index}
                        className="bg-red-500/10 border border-red-400/20 rounded-xl p-4"
                      >
                        <div className="flex justify-between gap-3">
                          <h5 className="font-bold text-white">
                            {header.name}
                          </h5>
                          <span className="text-xs text-red-300">
                            {header.risk}
                          </span>
                        </div>

                        <p className="text-gray-400 text-sm mt-2">
                          {header.why}
                        </p>

                        <p className="text-cyan-300 text-sm mt-2">
                          Fix: {header.fix}
                        </p>
                      </div>
                    ))
                  ) : (
                    <p className="text-green-400 bg-green-500/10 border border-green-400/20 rounded-xl p-4">
                      All important security headers are present.
                    </p>
                  )}
                </div>
              </div>

              <DNSCard dns={auditResult.dns} />

              <ResultCard
                icon={<FaServer />}
                title="WHOIS Information"
                items={[
                  ["Domain Name", formatValue(auditResult.whois.domain_name)],
                  ["Registrar", formatValue(auditResult.whois.registrar)],
                  ["Created", formatValue(auditResult.whois.creation_date)],
                  ["Expires", formatValue(auditResult.whois.expiration_date)],
                  ["Name Servers", formatValue(auditResult.whois.name_servers)],
                ]}
              />

              <div className="bg-slate-900 border border-cyan-400/20 rounded-[28px] p-7 glow-card">
                <div className="flex items-center gap-3 mb-6">
                  <FaNetworkWired className="text-cyan-400 text-2xl" />
                  <h3 className="text-2xl font-bold">Common Ports</h3>
                </div>

                <p className="text-gray-400 mb-4">
                  IP:{" "}
                  <span className="text-cyan-400">
                    {auditResult.ports.ip || "Not available"}
                  </span>
                </p>

                {auditResult.ports.open_ports.length === 0 ? (
                  <p className="text-green-400 bg-green-500/10 border border-green-400/20 p-4 rounded-xl">
                    No common open ports detected.
                  </p>
                ) : (
                  <div className="space-y-3">
                    {auditResult.ports.open_ports.map((port, index) => (
                      <div
                        key={index}
                        className={`p-4 rounded-xl border ${getRiskColor(
                          port.risk
                        )}`}
                      >
                        <div className="flex justify-between">
                          <strong>
                            Port {port.port} - {port.service}
                          </strong>
                          <span>{port.risk}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              <div className="bg-slate-900 border border-cyan-400/20 rounded-[28px] p-7 glow-card">
                <div className="flex items-center gap-3 mb-6">
                  <FaExclamationTriangle className="text-cyan-400 text-2xl" />
                  <h3 className="text-2xl font-bold">Issues & Fixes</h3>
                </div>

                <h4 className="text-red-400 font-bold mb-3">Issues</h4>

                <ul className="space-y-2 mb-6">
                  {auditResult.score.issues.length > 0 ? (
                    auditResult.score.issues.map((issue, index) => (
                      <li
                        key={index}
                        className="bg-red-500/10 border border-red-400/20 rounded-xl p-3 text-gray-300"
                      >
                        {issue}
                      </li>
                    ))
                  ) : (
                    <li className="bg-green-500/10 border border-green-400/20 rounded-xl p-3 text-green-400">
                      No major issues found.
                    </li>
                  )}
                </ul>

                <h4 className="text-cyan-400 font-bold mb-3">
                  Recommendations
                </h4>

                <ul className="space-y-2">
                  {auditResult.score.recommendations.length > 0 ? (
                    auditResult.score.recommendations.map((rec, index) => (
                      <li
                        key={index}
                        className="bg-cyan-500/10 border border-cyan-400/20 rounded-xl p-3 text-gray-300"
                      >
                        {rec}
                      </li>
                    ))
                  ) : (
                    <li className="bg-green-500/10 border border-green-400/20 rounded-xl p-3 text-green-400">
                      No recommendations required.
                    </li>
                  )}
                </ul>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Password Checker */}
      <section id="password" className="px-6 md:px-16 pb-24">
        <div className="max-w-5xl mx-auto bg-slate-900 border border-cyan-400/20 rounded-[32px] p-8 md:p-12 glow-card">
          <div className="flex items-center gap-4 mb-8">
            <div className="w-14 h-14 rounded-2xl bg-cyan-500/10 border border-cyan-400/30 flex items-center justify-center text-cyan-400 text-2xl">
              <FaKey />
            </div>

            <div>
              <h2 className="text-3xl font-bold text-white">
                Password Strength Checker
              </h2>
              <p className="text-gray-400 mt-1">
                Password is not stored anywhere. It is only checked using the
                backend API.
              </p>
            </div>
          </div>

          <div className="flex flex-col md:flex-row gap-4">
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Enter password to check strength"
              className="flex-1 px-5 py-4 rounded-2xl bg-slate-950 border border-cyan-400/20 text-white outline-none focus:border-cyan-400"
            />

            <button
              onClick={checkPassword}
              disabled={passwordLoading}
              className="px-8 py-4 rounded-2xl bg-cyan-500 text-black font-bold hover:bg-white transition disabled:opacity-60"
            >
              {passwordLoading ? "Checking..." : "Check"}
            </button>
          </div>

          {passwordResult && (
            <div className="mt-8 bg-slate-950 border border-cyan-400/20 rounded-2xl p-6">
              <div className="flex flex-wrap items-center gap-4 mb-5">
                <h3 className="text-2xl font-bold">
                  Strength:{" "}
                  <span className={getScoreColor(passwordResult.score)}>
                    {passwordResult.strength}
                  </span>
                </h3>

                <span
                  className={`px-4 py-2 rounded-full border font-bold ${getRiskColor(
                    passwordResult.risk
                  )}`}
                >
                  {passwordResult.risk} Risk
                </span>
              </div>

              <div className="w-full h-4 bg-slate-800 rounded-full overflow-hidden mb-5">
                <div
                  className="h-full bg-cyan-400"
                  style={{ width: `${passwordResult.score}%` }}
                ></div>
              </div>

              <p className="text-gray-300 mb-4">
                Score:{" "}
                <span className="text-cyan-400 font-bold">
                  {passwordResult.score}/100
                </span>
              </p>

              {passwordResult.suggestions.length > 0 && (
                <div>
                  <h4 className="text-cyan-400 font-bold mb-3">
                    Suggestions
                  </h4>

                  <ul className="space-y-2">
                    {passwordResult.suggestions.map((suggestion, index) => (
                      <li
                        key={index}
                        className="bg-cyan-500/10 border border-cyan-400/20 rounded-xl p-3 text-gray-300"
                      >
                        {suggestion}
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          )}
        </div>
      </section>

      <footer className="border-t border-cyan-400/20 py-8 text-center text-gray-500">
        CyberShield Audit Toolkit — Built for Education & Authorized Security
        Testing
      </footer>
    </div>
  )
}

function MiniFeature({ icon, title }) {
  return (
    <div className="bg-slate-900/80 border border-cyan-400/20 rounded-2xl p-5 glow-card">
      <div className="text-cyan-400 text-3xl mb-3 flex justify-center">
        {icon}
      </div>
      <p className="font-bold text-white">{title}</p>
    </div>
  )
}

function ResultCard({ icon, title, items }) {
  return (
    <div className="bg-slate-900 border border-cyan-400/20 rounded-[28px] p-7 glow-card">
      <div className="flex items-center gap-3 mb-6">
        <div className="text-cyan-400 text-2xl">{icon}</div>
        <h3 className="text-2xl font-bold">{title}</h3>
      </div>

      <div className="space-y-3">
        {items.map(([label, value], index) => (
          <div
            key={index}
            className="flex flex-col md:flex-row md:items-start md:justify-between gap-2 border-b border-slate-800 pb-3"
          >
            <span className="text-gray-400">{label}</span>
            <span className="text-white md:text-right break-all">
              {String(value)}
            </span>
          </div>
        ))}
      </div>
    </div>
  )
}

function DNSCard({ dns }) {
  return (
    <div className="bg-slate-900 border border-cyan-400/20 rounded-[28px] p-7 glow-card">
      <div className="flex items-center gap-3 mb-6">
        <FaNetworkWired className="text-cyan-400 text-2xl" />
        <h3 className="text-2xl font-bold">DNS Records</h3>
      </div>

      <div className="space-y-4">
        {Object.entries(dns.records).map(([type, values]) => (
          <div
            key={type}
            className="bg-slate-950 rounded-xl p-4 border border-slate-800"
          >
            <h4 className="text-cyan-400 font-bold mb-2">{type} Records</h4>

            {values.length > 0 ? (
              <ul className="space-y-1">
                {values.map((value, index) => (
                  <li key={index} className="text-gray-300 break-all text-sm">
                    {value}
                  </li>
                ))}
              </ul>
            ) : (
              <p className="text-gray-500 text-sm">No records found.</p>
            )}
          </div>
        ))}
      </div>
    </div>
  )
}

function formatValue(value) {
  if (Array.isArray(value)) {
    return value.join(", ")
  }

  if (!value) {
    return "Not available"
  }

  return value
}

export default App