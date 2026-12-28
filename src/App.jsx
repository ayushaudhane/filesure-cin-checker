
import { useMemo, useState } from "react";
import {
  ShieldCheck, Building2, Search, Upload, Download,
  Copy, Trash2, CheckCircle2, AlertCircle, Info,
  FileText, Sparkles, ArrowRight, RotateCcw
} from "lucide-react";
import "./App.css";


const STATES = {
  AN: "Andaman and Nicobar Islands",
  AP: "Andhra Pradesh",
  AR: "Arunachal Pradesh",
  AS: "Assam",
  BR: "Bihar",
  CH: "Chandigarh",
  CG: "Chhattisgarh",
  DD: "Daman and Diu (legacy territory)",
  DH: "Dadra and Nagar Haveli",
  DL: "Delhi",
  DN: "Dadra and Nagar Haveli (legacy code)",
  GA: "Goa",
  GJ: "Gujarat",
  HR: "Haryana",
  HP: "Himachal Pradesh",
  JK: "Jammu and Kashmir",
  JH: "Jharkhand",
  KA: "Karnataka",
  KL: "Kerala",
  LA: "Ladakh",
  LD: "Lakshadweep",
  MP: "Madhya Pradesh",
  MH: "Maharashtra",
  MN: "Manipur",
  ML: "Meghalaya",
  MZ: "Mizoram",
  NL: "Nagaland",
  OD: "Odisha",
  OR: "Odisha (legacy code)",
  PB: "Punjab",
  PY: "Puducherry",
  RJ: "Rajasthan",
  SK: "Sikkim",
  TN: "Tamil Nadu",
  TS: "Telangana",
  TR: "Tripura",
  UP: "Uttar Pradesh",
  UK: "Uttarakhand",
  WB: "West Bengal"
};

const COMPANY_TYPES = {
  PLC: "Public Limited Company",
  PTC: "Private Limited Company",
  GOI: "Union Government Company",
  SGC: "State Government Company",
  FLC: "Public Limited Foreign Company",
  FTC: "Private Limited Foreign Company",
  NPL: "Section 25 / Non-profit Company",
  GAP: "Guarantee and Association - Public",
  GAT: "Guarantee and Association - Private",
  OPC: "One Person Company",
  ULL: "Unlimited Liability - Public",
  ULT: "Unlimited Liability - Private"
};



function validateIdentifier(raw) {
  const value = raw.trim().toUpperCase();

  // LLPIN format check
  if (/^[A-Z]{3}-\d{4}$/.test(value)) {
    return {
      input: raw,
      identifier: value,
      valid: true,
      entity: "LLP",
      listing: "Not applicable",
      state: "Not encoded in LLPIN",
      year: "Not encoded in LLPIN",
      companyType: "Limited Liability Partnership",
      industry: "Not encoded in LLPIN",
      registration: value,
      errors: [],
      warnings: [],
      note: "LLPIN format is valid. Actual MCA registration has not been verified."
    };
  }

  // CIN must contain exactly 21 characters
  if (value.length !== 21) {
    return {
      input: raw,
      identifier: value,
      valid: false,
      entity: "Unknown",
      errors: [
        `Incorrect length: expected 21 characters, received ${value.length}.`
      ],
      warnings: [],
      note: "Invalid CIN length."
    };
  }

  const errors = [];
  const warnings = [];

  // Decode CIN sections
  const listingCode = value[0];
  const industryCode = value.slice(1, 6);
  const stateCode = value.slice(6, 8);
  const yearCode = value.slice(8, 12);
  const typeCode = value.slice(12, 15);
  const registrationCode = value.slice(15, 21);

  // Listing status
  if (!["L", "U"].includes(listingCode)) {
    errors.push("Character 1 must be L (Listed) or U (Unlisted).");
  }

  // Industry code syntax
  if (!/^\d{5}$/.test(industryCode)) {
    errors.push("Characters 2–6 must contain a five-digit industry code.");
  } else {
    warnings.push(
      "Industry code format checked only. Official NIC classification has not been verified."
    );
  }

  // State code
  if (!STATES[stateCode]) {
    errors.push(`Characters 7–8 contain an unknown state code: ${stateCode}.`);
  }

  // Incorporation year
  const year = Number(yearCode);

  if (!/^\d{4}$/.test(yearCode)) {
    errors.push("Characters 9–12 must contain a four-digit year.");
  } else if (
    year < 1850 ||
    year > new Date().getFullYear()
  ) {
    errors.push(
      `Incorporation year ${yearCode} is outside the supported range.`
    );
  }

  // Company type
  if (!/^[A-Z]{3}$/.test(typeCode)) {
    errors.push("Characters 13–15 must contain a three-letter company type code.");
  } else if (!COMPANY_TYPES[typeCode]) {
    warnings.push(
      `Company type code ${typeCode} is not in the supported code list. Its meaning needs verification.`
    );
  }

  // ROC registration number
  if (!/^\d{6}$/.test(registrationCode)) {
    errors.push("Characters 16–21 must contain a six-digit registration number.");
  }

  const valid = errors.length === 0;

  return {
    input: raw,
    identifier: value,
    valid,
    entity: "Company",
    listing:
      listingCode === "L" ? "Listed" :
      listingCode === "U" ? "Unlisted" : "Unknown",
    state: STATES[stateCode] || "Unknown",
    year: /^\d{4}$/.test(yearCode) ? yearCode : "Unknown",
    companyType: COMPANY_TYPES[typeCode] || `Unrecognised (${typeCode})`,
    industry: industryCode,
    registration: registrationCode,
    errors,
    warnings,
    note: valid
      ? "CIN structure is valid. NIC classification and MCA registry existence/status have not been verified."
      : "CIN structure contains one or more errors."
  };
}

const SAMPLE_DATA = [
  "L17110MH1973PLC019786",
  "U72900MH2020PTC123456",
  "AAA-1234",
  "INVALID123",
  "U72900XX2020PTC123456"
];

function App() {
  const [input, setInput] = useState("");
  const [results, setResults] = useState([]);
  const [filter, setFilter] = useState("all");
  const [copied, setCopied] = useState(false);

  const validCount = results.filter(item => item.valid).length;
  const invalidCount = results.length - validCount;

  const filteredResults = useMemo(() => {
    if (filter === "valid") return results.filter(item => item.valid);
    if (filter === "invalid") return results.filter(item => !item.valid);
    return results;
  }, [results, filter]);

  function handleValidate() {
    const lines = input.split(/\r?\n/)
      .map(line => line.trim())
      .filter(Boolean);

    if (!lines.length) {
      setResults([]);
      return;
    }

    if (lines.length > 500) {
      alert("Please enter no more than 500 identifiers at a time.");
      return;
    }

    setResults(lines.map(validateIdentifier));
    setFilter("all");
  }

  function loadSamples() {
    setInput(SAMPLE_DATA.join("\n"));
    setResults([]);
  }

  function clearAll() {
    setInput("");
    setResults([]);
    setFilter("all");
  }

  async function copyResults() {
    const text = results.map(item =>
      `${item.identifier}: ${item.valid ? "Valid format" : "Invalid"}`
    ).join("\n");

    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      alert("Unable to copy. Please check browser clipboard permissions.");
    }
  }

  function downloadCSV() {
    const headers = [
      "Identifier", "Entity", "Validity", "Listing",
      "State", "Year", "Company Type", "Industry Code",
      "Registration Number", "Errors", "Warnings"
    ];

    const rows = results.map(item => [
      item.identifier,
      item.entity || "",
      item.valid ? "Valid format" : "Invalid",
      item.listing || "",
      item.state || "",
      item.year || "",
      item.companyType || "",
      item.industry || "",
      item.registration || "",
      (item.errors || []).join("; "),
      (item.warnings || []).join("; ")
    ]);

    const csv = [headers, ...rows]
      .map(row => row.map(value =>
        `"${String(value).replace(/"/g, '""')}"`
      ).join(","))
      .join("\n");

    const blob = new Blob(["\uFEFF" + csv], {
      type: "text/csv;charset=utf-8;"
    });

    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "filesure-cin-results.csv";
    link.click();
    URL.revokeObjectURL(url);
  }

  return (
    <div className="app">
      <header className="topbar">
        <div className="brand">
          <div className="brand-icon"><ShieldCheck size={23} /></div>
          <div>
            <div className="brand-name">FileSure<span>.</span></div>
            <div className="brand-caption">CORPORATE INTELLIGENCE</div>
          </div>
        </div>
        <div className="topbar-right">
          <span className="tool-label">FREE VALIDATION TOOL</span>
          <div className="secure-label"><ShieldCheck size={15} /> Browser-based</div>
        </div>
      </header>

      <main className="main-container">
        <div className="breadcrumb">
          <span>Tools</span><span>/</span><strong>CIN Checker</strong>
        </div>

        <section className="hero">
          <div className="hero-icon"><Building2 size={25} /></div>
          <div className="eyebrow">COMPANY IDENTIFICATION TOOL</div>
          <h1>Decode company identities.<br /><span>In seconds.</span></h1>
          <p>
            Validate and decode Indian Corporate Identity Numbers
            (CINs) and LLP Identification Numbers (LLPINs) in bulk.
          </p>
          <div className="hero-features">
            <span><CheckCircle2 size={15} /> Bulk validation</span>
            <span><CheckCircle2 size={15} /> Instant decoding</span>
            <span><CheckCircle2 size={15} /> CSV export</span>
          </div>
        </section>

        <section className="workspace">
          <div className="section-heading">
            <div>
              <div className="section-kicker">GET STARTED</div>
              <h2>Check your identifiers</h2>
              <p>Enter one CIN or LLPIN per line.</p>
            </div>
            <button className="text-button" onClick={loadSamples}>
              <Sparkles size={16} /> Try sample data
            </button>
          </div>

          <div className="input-card">
            <div className="input-label-row">
              <label htmlFor="identifiers">CIN / LLPIN INPUT</label>
              <span>UP TO 500 ENTRIES</span>
            </div>
            <textarea
              id="identifiers"
              value={input}
              onChange={e => setInput(e.target.value)}
              placeholder={"Paste your CINs or LLPINs here...\n\nExample:\nL17110MH1973PLC019786\nAAA-1234"}
              spellCheck="false"
            />
            <div className="input-footer">
              <span>
                <FileText size={14} />
                {input.split(/\r?\n/).filter(x => x.trim()).length} identifiers entered
              </span>
              <button className="clear-button" onClick={clearAll}>
                <Trash2 size={14} /> Clear all
              </button>
            </div>
            <button className="validate-button" onClick={handleValidate} disabled={!input.trim()}>
              <Search size={18} /> Validate identifiers <ArrowRight size={17} />
            </button>
          </div>

          {results.length > 0 ? (
            <section className="results-section">
              <div className="results-heading">
                <div>
                  <div className="section-kicker">ANALYSIS COMPLETE</div>
                  <h2>Validation results</h2>
                  <p>{results.length} identifiers processed</p>
                </div>
                <div className="result-actions">
                  <button className="outline-button" onClick={copyResults}>
                    <Copy size={15} /> {copied ? "Copied!" : "Copy"}
                  </button>
                  <button className="outline-button" onClick={downloadCSV}>
                    <Download size={15} /> Export CSV
                  </button>
                </div>
              </div>

              <div className="stats-grid">
                <div className="stat-card">
                  <span>Total checked</span><strong>{results.length}</strong><FileText size={19} />
                </div>
                <div className="stat-card success-stat">
                  <span>Valid formats</span><strong>{validCount}</strong><CheckCircle2 size={19} />
                </div>
                <div className="stat-card error-stat">
                  <span>Invalid formats</span><strong>{invalidCount}</strong><AlertCircle size={19} />
                </div>
              </div>

              <div className="filter-row">
                <div className="filter-tabs">
                  {["all", "valid", "invalid"].map(item => (
                    <button
                      key={item}
                      className={filter === item ? "filter-active" : ""}
                      onClick={() => setFilter(item)}
                    >
                      {item === "all" ? "All results" :
                       item === "valid" ? `Valid (${validCount})` :
                       `Invalid (${invalidCount})`}
                    </button>
                  ))}
                </div>
                <button className="text-button" onClick={() => setResults([])}>
                  <RotateCcw size={15} /> Reset results
                </button>
              </div>

              <div className="table-wrap">
                <table>
                  <thead>
                    <tr>
                      <th>IDENTIFIER</th><th>TYPE</th><th>STATUS</th>
                      <th>STATE</th><th>YEAR</th><th>COMPANY TYPE</th>
                    </tr>
                  </thead>
                  <tbody>
                    {filteredResults.map((item, index) => (
                      <tr key={`${item.identifier}-${index}`}>
                        <td className="identifier-cell">
                          {item.identifier}
                          {item.errors?.map((error, i) => (
                            <div className="error-detail" key={i}>{error}</div>
                          ))}
                          {item.warnings?.map((warning, i) => (
                            <div className="warning-detail" key={i}>{warning}</div>
                          ))}
                        </td>
                        <td>{item.entity || "—"}</td>
                        <td>
                          <span className={`status-pill ${item.valid ? "valid-pill" : "invalid-pill"}`}>
                            {item.valid ? <CheckCircle2 size={13} /> : <AlertCircle size={13} />}
                            {item.valid ? "Valid format" : "Invalid"}
                          </span>
                        </td>
                        <td>{item.state || "—"}</td>
                        <td>{item.year || "—"}</td>
                        <td>{item.companyType || "—"}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <div className="disclaimer">
                <Info size={17} />
                <div>
                  <strong>Important verification note</strong>
                  <p>
                    This tool checks identifier structure and decodes information
                    contained in the identifier. It does not confirm company existence,
                    active status, or official MCA registration records.
                  </p>
                </div>
              </div>
            </section>
          ) : (
            <div className="empty-state">
              <div className="empty-icon"><Upload size={23} /></div>
              <strong>Your results will appear here</strong>
              <p>Enter your identifiers above and select Validate.</p>
            </div>
          )}
        </section>

        <section className="info-section">
          <div className="section-kicker">UNDERSTAND THE FORMAT</div>
          <h2>What does a CIN tell you?</h2>
          <p className="info-description">
            A Corporate Identity Number contains 21 characters.
            Each section carries specific company information.
          </p>
          <div className="format-card">
            <div className="format-example">
              <span className="format-segment seg-one">L</span>
              <span className="format-segment seg-two">17110</span>
              <span className="format-segment seg-three">MH</span>
              <span className="format-segment seg-four">1973</span>
              <span className="format-segment seg-five">PLC</span>
              <span className="format-segment seg-six">019786</span>
            </div>
            <div className="format-legend">
              {[
                ["L", "Listing status"],
                ["17110", "Industry code"],
                ["MH", "State code"],
                ["1973", "Incorporation year"],
                ["PLC", "Company type"],
                ["019786", "ROC registration number"]
              ].map(([code, label]) => (
                <div className="legend-item" key={code}>
                  <strong>{code}</strong><span>{label}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        <footer>
          <div className="footer-brand">FileSure<span>.</span></div>
          <p>Corporate information, made simpler.</p>
          <span className="footer-note">CIN & LLPIN STRUCTURAL CHECKER</span>
        </footer>
      </main>
    </div>
  );
}

export default App;
