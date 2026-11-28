import { useEffect, useState } from "react";
import { Download, RefreshCw, ShieldCheck } from "lucide-react";
import PublicPageShell from "@/components/PublicPageShell";
import { startLogin } from "@/const";

type AdminRequest = {
  id: number;
  contactName: string;
  schoolName: string;
  role: string;
  phone: string;
  workEmail: string;
  note?: string | null;
  source: string;
  createdAt: string;
};

type AdminSummary = {
  totals: { pageViews: number; buttonClicks: number; demoRequests: number };
  channels: Array<{
    source: string;
    pageViews: number;
    buttonClicks: number;
    demoRequests: number;
  }>;
  clicks: Array<{ label: string; count: number }>;
  recentRequests: AdminRequest[];
  emailEnabled: false;
};

type ViewState =
  | "loading"
  | "signed-out"
  | "setup"
  | "not-owner"
  | "ready"
  | "error";

export default function Admin() {
  const [state, setState] = useState<ViewState>("loading");
  const [summary, setSummary] = useState<AdminSummary | null>(null);
  const [error, setError] = useState("");
  const [setupKey, setSetupKey] = useState("");
  const [setupMessage, setSetupMessage] = useState("");
  const [settingUp, setSettingUp] = useState(false);

  const load = async () => {
    setState("loading");
    setError("");
    try {
      const sessionResponse = await fetch("/api/admin/session", {
        credentials: "same-origin",
        cache: "no-store",
      });
      if (sessionResponse.status === 401) {
        setState("signed-out");
        return;
      }
      if (sessionResponse.status === 403) {
        const result = await sessionResponse.json();
        setState(result.setupRequired ? "setup" : "not-owner");
        return;
      }
      if (!sessionResponse.ok)
        throw new Error("Could not verify your admin session.");

      const summaryResponse = await fetch("/api/admin/summary", {
        credentials: "same-origin",
        cache: "no-store",
      });
      if (summaryResponse.status === 401) {
        setState("signed-out");
        return;
      }
      if (summaryResponse.status === 403) {
        setState("not-owner");
        return;
      }
      if (!summaryResponse.ok)
        throw new Error("Could not load the private summary.");
      const data = (await summaryResponse.json()) as AdminSummary;
      setSummary(data);
      setState("ready");
    } catch (cause) {
      setError(
        cause instanceof Error
          ? cause.message
          : "Something went wrong. Please try again."
      );
      setState("error");
    }
  };

  useEffect(() => {
    void load();
  }, []);

  const completeSetup = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSettingUp(true);
    setSetupMessage("");
    try {
      const response = await fetch("/api/admin/setup", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ key: setupKey.trim() }),
      });
      const result = await response.json();
      if (!response.ok || !result.ok) {
        setSetupMessage(result.message || "Could not finish setup.");
        return;
      }
      setSetupKey("");
      await load();
    } catch {
      setSetupMessage("Could not connect just now. Please try again.");
    } finally {
      setSettingUp(false);
    }
  };

  return (
    <PublicPageShell
      title="Private admin | HopeHeart"
      description="Private HopeHeart owner summary."
      noindex
      current="other"
    >
      <section
        className="outreach-info-content outreach-admin"
        aria-labelledby="admin-title"
      >
        <p className="hope-eyebrow">PRIVATE OWNER AREA</p>
        <h1 id="admin-title">HopeHeart enquiries</h1>
        <p className="outreach-info-lead">
          This summary is private. Only the authorized site owner can view
          requests or download the enquiry file.
        </p>
        <div className="outreach-admin-status" aria-live="polite">
          {state === "loading" && <p>Checking your secure session…</p>}
          {state === "signed-out" && (
            <div className="outreach-admin-notice">
              <ShieldCheck aria-hidden="true" />
              <div>
                <h2>Owner sign-in required</h2>
                <p>
                  Sign in with the authorized HopeHeart owner account to view
                  the private summary.
                </p>
                <button className="hope-button" onClick={() => startLogin()}>
                  Sign in securely
                </button>
              </div>
            </div>
          )}
          {state === "not-owner" && (
            <div className="outreach-admin-notice">
              <ShieldCheck aria-hidden="true" />
              <div>
                <h2>This account is not authorized</h2>
                <p>Sign out and use the HopeHeart site owner account.</p>
              </div>
            </div>
          )}
          {state === "setup" && (
            <div className="outreach-admin-notice">
              <ShieldCheck aria-hidden="true" />
              <div>
                <h2>One-time owner setup</h2>
                <p>
                  You are signed in. Paste the private setup key provided in the
                  Manus task to bind this account as the only HopeHeart admin.
                  Do not share the key.
                </p>
                <form onSubmit={completeSetup}>
                  <label className="outreach-field" htmlFor="owner-setup-key">
                    <span>Private setup key</span>
                    <input
                      id="owner-setup-key"
                      type="password"
                      autoComplete="off"
                      spellCheck={false}
                      value={setupKey}
                      onChange={event => setSetupKey(event.target.value)}
                      required
                      minLength={64}
                      maxLength={64}
                    />
                  </label>
                  <button
                    className="hope-button"
                    type="submit"
                    disabled={settingUp}
                    style={{ marginTop: 16 }}
                  >
                    {settingUp ? "Setting up…" : "Bind my account as owner"}
                  </button>
                  <p role="status" style={{ marginTop: 12 }}>
                    {setupMessage}
                  </p>
                </form>
              </div>
            </div>
          )}
          {state === "error" && (
            <div className="outreach-admin-notice">
              <div>
                <h2>We couldn’t load the summary</h2>
                <p>{error}</p>
                <button
                  className="hope-button outreach-refresh"
                  onClick={() => void load()}
                >
                  <RefreshCw size={16} aria-hidden="true" /> Try again
                </button>
              </div>
            </div>
          )}
        </div>

        {state === "ready" && summary && (
          <>
            <div className="outreach-admin-note" role="status">
              Demo requests are stored only for now. Outgoing email is not
              configured.
            </div>
            <div className="outreach-admin-totals" aria-label="Summary totals">
              <div>
                <span>Page views</span>
                <strong>{summary.totals.pageViews}</strong>
              </div>
              <div>
                <span>Button clicks</span>
                <strong>{summary.totals.buttonClicks}</strong>
              </div>
              <div>
                <span>Demo requests</span>
                <strong>{summary.totals.demoRequests}</strong>
              </div>
            </div>

            <div className="outreach-admin-panel">
              <div className="outreach-admin-panel-heading">
                <h2>By source</h2>
                <a
                  className="hope-button outreach-export"
                  href="/api/admin/export.csv"
                >
                  <Download size={16} aria-hidden="true" /> Export requests
                </a>
              </div>
              {summary.channels.length === 0 ? (
                <p>No tracked visits yet.</p>
              ) : (
                <div className="outreach-table-wrap">
                  <table>
                    <thead>
                      <tr>
                        <th>Source</th>
                        <th>Views</th>
                        <th>Clicks</th>
                        <th>Demo requests</th>
                      </tr>
                    </thead>
                    <tbody>
                      {summary.channels.map(channel => (
                        <tr key={channel.source}>
                          <th scope="row">{channel.source}</th>
                          <td>{channel.pageViews}</td>
                          <td>{channel.buttonClicks}</td>
                          <td>{channel.demoRequests}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>

            <div className="outreach-admin-panel">
              <h2>Recent demo requests</h2>
              {summary.recentRequests.length === 0 ? (
                <p>No requests have been received yet.</p>
              ) : (
                <div className="outreach-request-list">
                  {summary.recentRequests.map(request => (
                    <article className="outreach-request-card" key={request.id}>
                      <div className="outreach-request-heading">
                        <h3>{request.schoolName}</h3>
                        <time dateTime={request.createdAt}>
                          {new Date(request.createdAt).toLocaleString()}
                        </time>
                      </div>
                      <dl>
                        <div>
                          <dt>Name</dt>
                          <dd>{request.contactName}</dd>
                        </div>
                        <div>
                          <dt>Role</dt>
                          <dd>{request.role}</dd>
                        </div>
                        <div>
                          <dt>Phone / WhatsApp</dt>
                          <dd>
                            <a href={`tel:${request.phone}`}>{request.phone}</a>
                          </dd>
                        </div>
                        <div>
                          <dt>Email</dt>
                          <dd>
                            <a href={`mailto:${request.workEmail}`}>
                              {request.workEmail}
                            </a>
                          </dd>
                        </div>
                        <div>
                          <dt>Source</dt>
                          <dd>{request.source}</dd>
                        </div>
                        {request.note && (
                          <div className="outreach-request-note">
                            <dt>Message</dt>
                            <dd>{request.note}</dd>
                          </div>
                        )}
                      </dl>
                    </article>
                  ))}
                </div>
              )}
            </div>
            <button
              className="outreach-text-button"
              onClick={() => void load()}
            >
              <RefreshCw size={15} aria-hidden="true" /> Refresh summary
            </button>
          </>
        )}
      </section>
    </PublicPageShell>
  );
}
