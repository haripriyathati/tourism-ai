import { useState } from "react";
import "./DownloadDataset.css";

// ── Sample tourism dataset (replace with real API call) ──
const DATASET = [
  { country: "France",       region: "Europe",        year: 2024, visitors: 89500000, revenue_usd_bn: 73.2, avg_stay_days: 7.1, growth_pct: 8.4  },
  { country: "Spain",        region: "Europe",        year: 2024, visitors: 83200000, revenue_usd_bn: 68.5, avg_stay_days: 8.3, growth_pct: 11.2 },
  { country: "USA",          region: "Americas",      year: 2024, visitors: 79100000, revenue_usd_bn: 215.0,avg_stay_days: 9.0, growth_pct: 6.1  },
  { country: "China",        region: "Asia-Pacific",  year: 2024, visitors: 65400000, revenue_usd_bn: 44.8, avg_stay_days: 5.4, growth_pct: 22.3 },
  { country: "Italy",        region: "Europe",        year: 2024, visitors: 57300000, revenue_usd_bn: 51.6, avg_stay_days: 6.8, growth_pct: 9.7  },
  { country: "Turkey",       region: "Europe",        year: 2024, visitors: 51200000, revenue_usd_bn: 34.0, avg_stay_days: 7.5, growth_pct: 14.1 },
  { country: "Mexico",       region: "Americas",      year: 2024, visitors: 42300000, revenue_usd_bn: 28.9, avg_stay_days: 6.2, growth_pct: 7.8  },
  { country: "Thailand",     region: "Asia-Pacific",  year: 2024, visitors: 39800000, revenue_usd_bn: 26.3, avg_stay_days: 9.2, growth_pct: 18.5 },
  { country: "Germany",      region: "Europe",        year: 2024, visitors: 37200000, revenue_usd_bn: 43.1, avg_stay_days: 5.9, growth_pct: 5.3  },
  { country: "UAE",          region: "Middle East",   year: 2024, visitors: 22100000, revenue_usd_bn: 22.0, avg_stay_days: 4.8, growth_pct: 12.6 },
  { country: "Japan",        region: "Asia-Pacific",  year: 2024, visitors: 31500000, revenue_usd_bn: 35.8, avg_stay_days: 10.1,growth_pct: 45.2 },
  { country: "UK",           region: "Europe",        year: 2024, visitors: 38700000, revenue_usd_bn: 52.3, avg_stay_days: 6.4, growth_pct: 4.9  },
  { country: "Greece",       region: "Europe",        year: 2024, visitors: 32400000, revenue_usd_bn: 21.7, avg_stay_days: 8.8, growth_pct: 13.4 },
  { country: "India",        region: "Asia-Pacific",  year: 2024, visitors: 19800000, revenue_usd_bn: 18.6, avg_stay_days: 11.2,growth_pct: 16.9 },
  { country: "Brazil",       region: "Americas",      year: 2024, visitors: 14200000, revenue_usd_bn: 8.4,  avg_stay_days: 12.0,growth_pct: 9.2  },
  { country: "South Africa", region: "Africa",        year: 2024, visitors: 10100000, revenue_usd_bn: 5.9,  avg_stay_days: 8.6, growth_pct: 7.1  },
  { country: "Morocco",      region: "Africa",        year: 2024, visitors: 14500000, revenue_usd_bn: 9.1,  avg_stay_days: 6.3, growth_pct: 19.8 },
  { country: "Saudi Arabia", region: "Middle East",   year: 2024, visitors: 18300000, revenue_usd_bn: 15.2, avg_stay_days: 5.1, growth_pct: 28.4 },
  // 2023 data
  { country: "France",       region: "Europe",        year: 2023, visitors: 82600000, revenue_usd_bn: 68.1, avg_stay_days: 7.0, growth_pct: 5.2  },
  { country: "Spain",        region: "Europe",        year: 2023, visitors: 74800000, revenue_usd_bn: 61.6, avg_stay_days: 8.1, growth_pct: 7.3  },
  { country: "USA",          region: "Americas",      year: 2023, visitors: 74600000, revenue_usd_bn: 202.6,avg_stay_days: 8.8, growth_pct: 4.8  },
  { country: "Thailand",     region: "Asia-Pacific",  year: 2023, visitors: 33500000, revenue_usd_bn: 21.2, avg_stay_days: 9.0, growth_pct: 155.0},
  { country: "Japan",        region: "Asia-Pacific",  year: 2023, visitors: 21700000, revenue_usd_bn: 24.6, avg_stay_days: 9.8, growth_pct: 435.0},
  { country: "UAE",          region: "Middle East",   year: 2023, visitors: 17150000, revenue_usd_bn: 19.6, avg_stay_days: 4.6, growth_pct: 19.5 },
];

const REGIONS   = ["All Regions", "Europe", "Asia-Pacific", "Americas", "Middle East", "Africa"];
const YEARS     = ["All Years", "2024", "2023"];
const FORMATS   = [
  { id: "csv",  label: "CSV",       icon: "📄", desc: "Comma-separated, works with Excel & Python" },
  { id: "json", label: "JSON",      icon: "{ }", desc: "Structured data for developers & APIs"      },
  { id: "tsv",  label: "TSV",       icon: "📊", desc: "Tab-separated, ideal for spreadsheets"       },
  { id: "md",   label: "Markdown",  icon: "📝", desc: "Formatted table for docs & reports"          },
];
const FIELDS = [
  { id: "country",        label: "Country" },
  { id: "region",         label: "Region" },
  { id: "year",           label: "Year" },
  { id: "visitors",       label: "Visitors" },
  { id: "revenue_usd_bn", label: "Revenue (USD bn)" },
  { id: "avg_stay_days",  label: "Avg Stay (days)" },
  { id: "growth_pct",     label: "Growth %" },
];

// ── File generators ──
function toCSV(rows, fields) {
  const header = fields.map(f => f.label).join(",");
  const body   = rows.map(r => fields.map(f => r[f.id]).join(",")).join("\n");
  return header + "\n" + body;
}
function toTSV(rows, fields) {
  const header = fields.map(f => f.label).join("\t");
  const body   = rows.map(r => fields.map(f => r[f.id]).join("\t")).join("\n");
  return header + "\n" + body;
}
function toJSON(rows, fields) {
  return JSON.stringify(rows.map(r => Object.fromEntries(fields.map(f => [f.id, r[f.id]]))), null, 2);
}
function toMarkdown(rows, fields) {
  const header = "| " + fields.map(f => f.label).join(" | ") + " |";
  const sep    = "| " + fields.map(() => "---").join(" | ") + " |";
  const body   = rows.map(r => "| " + fields.map(f => r[f.id]).join(" | ") + " |").join("\n");
  return header + "\n" + sep + "\n" + body;
}

function triggerDownload(content, filename, mime) {
  const blob = new Blob([content], { type: mime });
  const url  = URL.createObjectURL(blob);
  const a    = document.createElement("a");
  a.href     = url;
  a.download = filename;
  a.click();
  URL.revokeObjectURL(url);
}

export default function DownloadDataset() {
  const [format,     setFormat]     = useState("csv");
  const [region,     setRegion]     = useState("All Regions");
  const [year,       setYear]       = useState("All Years");
  const [selFields,  setSelFields]  = useState(FIELDS.map(f => f.id));
  const [progress,   setProgress]   = useState(0);   // 0 = idle, 1-100 = loading, 101 = done
  const [dlHistory,  setDlHistory]  = useState([]);
  const [search,     setSearch]     = useState("");

  // ── Filtered preview data ──
  const filtered = DATASET.filter(r => {
    const matchRegion = region === "All Regions" || r.region === region;
    const matchYear   = year   === "All Years"   || r.year === parseInt(year);
    const matchSearch = !search || r.country.toLowerCase().includes(search.toLowerCase());
    return matchRegion && matchYear && matchSearch;
  });

  const activeFields = FIELDS.filter(f => selFields.includes(f.id));

  const toggleField = (id) => {
    if (selFields.includes(id) && selFields.length === 1) return; // keep at least 1
    setSelFields(prev =>
      prev.includes(id) ? prev.filter(f => f !== id) : [...prev, id]
    );
  };

  const handleDownload = async () => {
    if (progress > 0 && progress <= 100) return;
    setProgress(1);

    // Simulate progress
    for (let i = 10; i <= 90; i += 10) {
      await new Promise(r => setTimeout(r, 80));
      setProgress(i);
    }

    const rows = filtered;
    const fmt  = FORMATS.find(f => f.id === format);
    let content, ext, mime;

    if (format === "csv")  { content = toCSV(rows, activeFields);      ext = "csv";  mime = "text/csv"; }
    if (format === "json") { content = toJSON(rows, activeFields);      ext = "json"; mime = "application/json"; }
    if (format === "tsv")  { content = toTSV(rows, activeFields);       ext = "tsv";  mime = "text/tab-separated-values"; }
    if (format === "md")   { content = toMarkdown(rows, activeFields);  ext = "md";   mime = "text/markdown"; }

    const timestamp = new Date().toISOString().slice(0, 10);
    const filename  = `tourism_data_${region.replace(/\s+/g, "_")}_${year}_${timestamp}.${ext}`;

    setProgress(100);
    await new Promise(r => setTimeout(r, 300));
    triggerDownload(content, filename, mime);

    setDlHistory(prev => [{
      filename, format: fmt.label, rows: rows.length,
      fields: activeFields.length, time: new Date().toLocaleTimeString()
    }, ...prev.slice(0, 4)]);

    setProgress(101);
    setTimeout(() => setProgress(0), 2000);
  };

  const isLoading = progress > 0 && progress <= 100;
  const isDone    = progress === 101;

  return (
    <div className="dl-page">

      {/* ── HEADER ── */}
      <div className="dl-header">
        <div>
          <h2 className="dl-title">⬇ Download Dataset</h2>
          <p className="dl-subtitle">Filter, configure and export global tourism data</p>
        </div>
        <div className="dl-meta">
          <span className="dl-count-badge">{filtered.length} rows ready</span>
          <span className="dl-count-badge blue">{activeFields.length} fields selected</span>
        </div>
      </div>

      <div className="dl-grid">

        {/* ── LEFT COLUMN ── */}
        <div className="dl-left">

          {/* FORMAT PICKER */}
          <div className="dl-card">
            <div className="dl-card-title">📦 File Format</div>
            <div className="format-grid">
              {FORMATS.map(f => (
                <div
                  key={f.id}
                  className={`format-card${format === f.id ? " selected" : ""}`}
                  onClick={() => setFormat(f.id)}
                >
                  <div className="format-icon">{f.icon}</div>
                  <div className="format-label">{f.label}</div>
                  <div className="format-desc">{f.desc}</div>
                </div>
              ))}
            </div>
          </div>

          {/* FILTERS */}
          <div className="dl-card">
            <div className="dl-card-title">🔍 Filters</div>
            <div className="filters-row">
              <div className="filter-group">
                <label className="filter-label">Region</label>
                <select className="filter-select" value={region} onChange={e => setRegion(e.target.value)}>
                  {REGIONS.map(r => <option key={r}>{r}</option>)}
                </select>
              </div>
              <div className="filter-group">
                <label className="filter-label">Year</label>
                <select className="filter-select" value={year} onChange={e => setYear(e.target.value)}>
                  {YEARS.map(y => <option key={y}>{y}</option>)}
                </select>
              </div>
              <div className="filter-group">
                <label className="filter-label">Search Country</label>
                <input
                  className="filter-input"
                  placeholder="e.g. France..."
                  value={search}
                  onChange={e => setSearch(e.target.value)}
                />
              </div>
            </div>
          </div>

          {/* FIELD SELECTOR */}
          <div className="dl-card">
            <div className="dl-card-title">⚙ Select Fields</div>
            <div className="fields-grid">
              {FIELDS.map(f => (
                <label key={f.id} className={`field-chip${selFields.includes(f.id) ? " on" : ""}`}>
                  <input
                    type="checkbox"
                    checked={selFields.includes(f.id)}
                    onChange={() => toggleField(f.id)}
                    style={{ display: "none" }}
                  />
                  {selFields.includes(f.id) ? "✓ " : ""}{f.label}
                </label>
              ))}
            </div>
          </div>

          {/* DOWNLOAD BUTTON */}
          <button
            className={`dl-btn${isLoading ? " loading" : ""}${isDone ? " done" : ""}`}
            onClick={handleDownload}
            disabled={isLoading || filtered.length === 0}
          >
            {isLoading ? (
              <>
                <span className="dl-spinner" />
                Preparing... {progress}%
              </>
            ) : isDone ? (
              <> ✓ Downloaded!</>
            ) : (
              <> ⬇ Download {filtered.length} rows as {format.toUpperCase()}</>
            )}
          </button>

          {/* PROGRESS BAR */}
          {(isLoading || isDone) && (
            <div className="dl-progress-wrap">
              <div className="dl-progress-bar" style={{ width: `${Math.min(progress, 100)}%` }} />
            </div>
          )}

          {/* DOWNLOAD HISTORY */}
          {dlHistory.length > 0 && (
            <div className="dl-card">
              <div className="dl-card-title">🕓 Recent Downloads</div>
              <div className="dl-history">
                {dlHistory.map((h, i) => (
                  <div key={i} className="history-row">
                    <div className="history-name">{h.filename}</div>
                    <div className="history-meta">{h.rows} rows · {h.fields} fields · {h.format} · {h.time}</div>
                  </div>
                ))}
              </div>
            </div>
          )}

        </div>

        {/* ── RIGHT COLUMN — PREVIEW ── */}
        <div className="dl-right">
          <div className="dl-card preview-card">
            <div className="dl-card-title-row">
              <div className="dl-card-title">👁 Data Preview</div>
              <span className="preview-count">{filtered.length} rows</span>
            </div>
            <div className="preview-table-wrap">
              {filtered.length === 0 ? (
                <div className="preview-empty">No data matches your filters.</div>
              ) : (
                <table className="preview-table">
                  <thead>
                    <tr>
                      {activeFields.map(f => <th key={f.id}>{f.label}</th>)}
                    </tr>
                  </thead>
                  <tbody>
                    {filtered.map((r, i) => (
                      <tr key={i}>
                        {activeFields.map(f => (
                          <td key={f.id}>
                            {f.id === "visitors"
                              ? (r[f.id] / 1_000_000).toFixed(1) + "M"
                              : f.id === "growth_pct"
                              ? <span className={r[f.id] > 0 ? "pos" : "neg"}>{r[f.id] > 0 ? "+" : ""}{r[f.id]}%</span>
                              : r[f.id]}
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              )}
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}