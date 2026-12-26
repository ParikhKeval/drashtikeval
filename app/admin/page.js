"use client";

import { useEffect, useState, useCallback } from "react";
import Link from "next/link";
import { supabase } from "../../lib/supabase";
import { invitationGroups, rsvpEventOptions } from "../../lib/event-presets";

const rsvpEventColumns = rsvpEventOptions.map(({ eventId, label, reportLabel }) => ({
  id: eventId,
  label: reportLabel,
  rsvpLabel: label,
}));

const legacyInvitationGroupIds = {
  sangeet: "reception-only",
  "wedding-ganesh-sangeet": "wedding-ganesh-reception",
  "wedding-sangeet": "ganesh-reception",
};

const getInvitationGroup = (groupId) => {
  const currentGroupId = legacyInvitationGroupIds[groupId] || groupId;
  return (
    invitationGroups.find(({ id }) => id === currentGroupId) ||
    invitationGroups.find(({ id }) => id === "all")
  );
};

const getEventGuestCount = (rsvp, eventId) => {
  const savedCount = rsvp.event_guest_counts?.[eventId];
  if (savedCount !== undefined && savedCount !== null) return Number(savedCount) || 0;

  const event = rsvpEventColumns.find(({ id }) => id === eventId);
  const legacyEvents = rsvp.blessing_message?.match(/\[Events: ([^\]]*)\]/)?.[1]?.split(", ") || [];
  return legacyEvents.includes(event?.rsvpLabel) ? Number(rsvp.guests_count) || 1 : 0;
};

export default function AdminPage() {
  const [session, setSession] = useState(null);
  const [authLoading, setAuthLoading] = useState(true);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [authError, setAuthError] = useState("");
  const [signingIn, setSigningIn] = useState(false);

  // Dashboard data
  const [activeTab, setActiveTab] = useState("whatsapp");
  const [rsvps, setRsvps] = useState([]);
  const [lanterns, setLanterns] = useState([]);
  const [invites, setInvites] = useState([]);
  const [dataLoading, setDataLoading] = useState(false);
  const [dataError, setDataError] = useState("");

  // RSVP Filters
  const [rsvpFilter, setRsvpFilter] = useState("all");
  const [searchQuery, setSearchQuery] = useState("");

  // WhatsApp Sender State
  const [waName, setWaName] = useState("");
  const [waPhone, setWaPhone] = useState("");
  const [waLang, setWaLang] = useState("gu");
  const [waEventGroup, setWaEventGroup] = useState("all");
  const [waSending, setWaSending] = useState(false);
  const [copiedMsg, setCopiedMsg] = useState(false);
  const [siteOrigin, setSiteOrigin] = useState("https://drashtikeval.vercel.app");

  useEffect(() => {
    if (typeof window !== "undefined") {
      setSiteOrigin(window.location.origin);
    }

    supabase.auth.getSession().then(({ data: { session: currentSession } }) => {
      setSession(currentSession);
      setAuthLoading(false);
    });

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, newSession) => {
      setSession(newSession);
    });

    return () => subscription.unsubscribe();
  }, []);

  const fetchAllData = useCallback(async () => {
    setDataLoading(true);
    setDataError("");
    try {
      const [rsvpRes, lanternRes, inviteRes] = await Promise.all([
        supabase.from("rsvps").select("*").order("created_at", { ascending: false }),
        supabase.from("lantern_wishes").select("*").order("created_at", { ascending: false }),
        supabase.from("sent_invitations").select("*").order("sent_at", { ascending: false }),
      ]);

      if (rsvpRes.error) throw rsvpRes.error;
      if (lanternRes.error) throw lanternRes.error;
      if (inviteRes.error) throw inviteRes.error;

      setRsvps(rsvpRes.data || []);
      setLanterns(lanternRes.data || []);
      setInvites(inviteRes.data || []);
    } catch (err) {
      setDataError(
        err.message ||
          "Failed to load data. Make sure you have run supabase-schema.sql in your Supabase SQL Editor."
      );
    } finally {
      setDataLoading(false);
    }
  }, []);

  useEffect(() => {
    if (session) {
      fetchAllData();
    }
  }, [session, fetchAllData]);

  const handleLogin = async (e) => {
    e.preventDefault();
    setAuthError("");
    setSigningIn(true);
    const { error } = await supabase.auth.signInWithPassword({
      email: email.trim(),
      password,
    });
    if (error) {
      setAuthError(error.message);
    }
    setSigningIn(false);
  };

  const handleLogout = async () => {
    await supabase.auth.signOut();
    setSession(null);
  };

  // Format phone number for WhatsApp wa.me link
  const formatWaPhone = (raw) => {
    const digits = raw.replace(/\D/g, "");
    if (digits.length === 10) return `91${digits}`;
    return digits;
  };

  const buildPersonalizedUrl = (name, lang, eventGroup) => {
    const cleanName = (name || "").trim();
    const params = new URLSearchParams();
    if (cleanName) params.set("guest", cleanName);
    if (lang) params.set("lang", lang);
    const inviteToken = getInvitationGroup(eventGroup).token;
    params.set("invite", inviteToken);
    return `${siteOrigin}/?${params.toString()}`;
  };

  const buildWhatsAppMessage = (name, lang, eventGroup) => {
    const guestTitle = (name || "").trim() || (lang === "gu" ? "સ્નેહીશ્રી" : "Dear Guest");
    const inviteUrl = buildPersonalizedUrl(name, lang, eventGroup);
    const invitation = getInvitationGroup(eventGroup);
    const dateRangeGu = invitation.dateRangeGu;
    const dateRangeEn = invitation.dateRangeEn;

    if (lang === "gu") {
      return (
        `|| શ્રી ગણેશાય નમઃ ||\n\n` +
        `✨ *સ્નેહભર્યું આમંત્રણ* ✨\n\n` +
        `આદરણીય *${guestTitle}*,\n\n` +
        `દુબે અને શર્મા પરિવાર તરફથી *દ્રષ્ટિ અને કેવલ* ના શુભ પ્રસંગે પધારવા આપને હાર્દિક આમંત્રણ છે.\n\n` +
        `📅 *શુભ તારીખ:* ${dateRangeGu}\n` +
        `📍 *સ્થળ:* અમદાવાદ\n\n` +
        `👇 આપની ખાસ ડિજિટલ કંકોત્રી જોવા અને RSVP કરવા નીચેની લિંક ખોલો:\n` +
        `${inviteUrl}\n\n` +
        `આપની ઉપસ્થિતિ અમારા આનંદમાં વધારો કરશે. 🙏✨`
      );
    }

    return (
      `|| Shree Ganeshay Namah ||\n\n` +
      `✨ *Invitation — Drashti & Keval* ✨\n\n` +
      `Dear *${guestTitle}*,\n\n` +
      `With immense joy, the Dubey & Sharma families cordially invite you to celebrate with *Drashti & Keval*.\n\n` +
      `📅 *Dates:* ${dateRangeEn}\n` +
      `📍 *Location:* Ahmedabad, Gujarat\n\n` +
      `👇 Open your personalized fairytale invitation & RSVP here:\n` +
      `${inviteUrl}\n\n` +
      `We look forward to celebrating together! 🙏✨`
    );
  };

  const handleSendWhatsApp = async (e) => {
    e.preventDefault();
    if (!waName.trim() || !waPhone.trim()) return;

    const formattedPhone = formatWaPhone(waPhone);
    if (formattedPhone.length < 10) {
      alert("Please enter a valid 10+ digit WhatsApp phone number.");
      return;
    }

    setWaSending(true);
    try {
      const { data, error } = await supabase
        .from("sent_invitations")
        .insert([
          {
            guest_name: waName.trim(),
            phone_number: formattedPhone,
            language: waLang,
            event_group: waEventGroup,
          },
        ])
        .select();

      if (!error && data) {
        setInvites((prev) => [data[0], ...prev]);
      }
    } catch (err) {
      console.error("Failed to log invitation:", err);
    } finally {
      setWaSending(false);
    }

    const message = buildWhatsAppMessage(waName, waLang, waEventGroup);
    const waUrl = `https://wa.me/${formattedPhone}?text=${encodeURIComponent(message)}`;
    window.open(waUrl, "_blank", "noopener,noreferrer");

    setWaName("");
    setWaPhone("");
  };

  const handleCopyMessage = async () => {
    const msg = buildWhatsAppMessage(waName, waLang, waEventGroup);
    await navigator.clipboard.writeText(msg);
    setCopiedMsg(true);
    setTimeout(() => setCopiedMsg(false), 2000);
  };

  const handleDelete = async (table, id) => {
    if (!confirm("Are you sure you want to delete this entry?")) return;
    const { error } = await supabase.from(table).delete().eq("id", id);
    if (error) {
      alert("Error deleting: " + error.message);
      return;
    }
    if (table === "rsvps") setRsvps((prev) => prev.filter((r) => r.id !== id));
    if (table === "lantern_wishes") setLanterns((prev) => prev.filter((l) => l.id !== id));
    if (table === "sent_invitations") setInvites((prev) => prev.filter((i) => i.id !== id));
  };

  const exportRsvpsCsv = () => {
    const headers = [
      "Guest Name",
      "Attending",
      ...rsvpEventColumns.map(({ label }) => `${label} Guests`),
      "Events",
      "Submitted At",
    ];
    const rows = rsvps.map((r) => [
      `"${(r.guest_name || "").replace(/"/g, '""')}"`,
      r.attending === "yes" ? "Yes" : "No",
      ...rsvpEventColumns.map((event) => getEventGuestCount(r, event.id)),
      `"${(r.blessing_message || "").replace(/"/g, '""')}"`,
      new Date(r.created_at).toLocaleString(),
    ]);
    const csv = [headers.join(","), ...rows.map((row) => row.join(","))].join("\n");
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `drashti-keval-rsvps-${new Date().toISOString().slice(0, 10)}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  };

  // Stats calculations
  const attendingRsvps = rsvps.filter((r) => r.attending === "yes");
  const declinedRsvps = rsvps.filter((r) => r.attending === "no");
  const totalHeadcount = attendingRsvps.reduce((sum, r) => sum + (Number(r.guests_count) || 1), 0);
  const eventHeadcounts = rsvpEventColumns.map((event) => ({
    ...event,
    count: attendingRsvps.reduce((sum, r) => sum + getEventGuestCount(r, event.id), 0),
  }));

  const filteredRsvps = rsvps.filter((r) => {
    const matchesStatus = rsvpFilter === "all" || r.attending === rsvpFilter;
    const matchesSearch =
      !searchQuery.trim() ||
      (r.guest_name || "").toLowerCase().includes(searchQuery.toLowerCase()) ||
      (r.blessing_message || "").toLowerCase().includes(searchQuery.toLowerCase());
    return matchesStatus && matchesSearch;
  });

  if (authLoading) {
    return (
      <div className="adm-shell">
        <div className="adm-loader">✨ Loading Wedding Admin Portal...</div>
        <style jsx>{styles}</style>
      </div>
    );
  }

  if (!session) {
    return (
      <div className="adm-shell">
        <div className="adm-login-card">
          <div className="adm-sun-badge">☀️</div>
          <h1 className="adm-title">Drashti &amp; Keval</h1>
          <p className="adm-subtitle">Wedding Admin Portal • Family Access</p>

          <form onSubmit={handleLogin} className="adm-form">
            <div className="adm-field">
              <label htmlFor="adminEmail">Admin Email</label>
              <input
                id="adminEmail"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="admin@drashtikeval.com"
                required
              />
            </div>

            <div className="adm-field">
              <label htmlFor="adminPass">Password</label>
              <input
                id="adminPass"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter your password"
                required
              />
            </div>

            {authError && <div className="adm-error">{authError}</div>}

            <button type="submit" className="adm-btn-primary" disabled={signingIn}>
              {signingIn ? "Signing In..." : "✨ Enter Admin Dashboard"}
            </button>
          </form>

          <div className="adm-login-footer">
            <Link href="/" className="adm-back-link">
              ← Back to Wedding Invitation
            </Link>
          </div>
        </div>
        <style jsx>{styles}</style>
      </div>
    );
  }

  return (
    <div className="adm-shell adm-dashboard-shell">
      <div className="adm-container">
        {/* Top Header */}
        <header className="adm-header">
          <div>
            <div className="adm-kicker">✨ A Tale Written in Golden Light</div>
            <h1 className="adm-dash-title">Drashti &amp; Keval — Admin Dashboard</h1>
            <p className="adm-user-email">Signed in as {session.user.email}</p>
          </div>
          <div className="adm-header-actions">
            <button type="button" onClick={fetchAllData} className="adm-btn-outline" disabled={dataLoading}>
              {dataLoading ? "Refreshing..." : "↻ Refresh"}
            </button>
            <Link href="/" className="adm-btn-outline">
              🌸 View Site
            </Link>
            <button type="button" onClick={handleLogout} className="adm-btn-danger-outline">
              Sign Out
            </button>
          </div>
        </header>

        {dataError && <div className="adm-error-banner">{dataError}</div>}

        {/* Stats Summary Grid */}
        <section className="adm-stats-grid">
          <div className="adm-stat-card">
            <div className="adm-stat-icon">🎉</div>
            <div className="adm-stat-val">{totalHeadcount}</div>
            <div className="adm-stat-label">Confirmed Guests</div>
            <div className="adm-stat-sub">{attendingRsvps.length} families attending</div>
          </div>

          <div className="adm-stat-card">
            <div className="adm-stat-icon">💌</div>
            <div className="adm-stat-val">{rsvps.length}</div>
            <div className="adm-stat-label">Total RSVPs</div>
            <div className="adm-stat-sub">{declinedRsvps.length} declined</div>
          </div>

          <div className="adm-stat-card">
            <div className="adm-stat-icon">🏮</div>
            <div className="adm-stat-val">{lanterns.length}</div>
            <div className="adm-stat-label">Lantern Wishes</div>
            <div className="adm-stat-sub">Golden sky blessings</div>
          </div>

          <div className="adm-stat-card">
            <div className="adm-stat-icon">📲</div>
            <div className="adm-stat-val">{invites.length}</div>
            <div className="adm-stat-label">WhatsApp Invites Sent</div>
            <div className="adm-stat-sub">Personalized links</div>
          </div>
        </section>

        {/* Navigation Tabs */}
        <nav className="adm-tabs">
          <button
            type="button"
            className={`adm-tab ${activeTab === "whatsapp" ? "active" : ""}`}
            onClick={() => setActiveTab("whatsapp")}
          >
            📲 Send WhatsApp Invite
          </button>
          <button
            type="button"
            className={`adm-tab ${activeTab === "rsvps" ? "active" : ""}`}
            onClick={() => setActiveTab("rsvps")}
          >
            💌 RSVPs ({rsvps.length})
          </button>
          <button
            type="button"
            className={`adm-tab ${activeTab === "lanterns" ? "active" : ""}`}
            onClick={() => setActiveTab("lanterns")}
          >
            🏮 Golden Lanterns ({lanterns.length})
          </button>
        </nav>

        {/* TAB 1: WHATSAPP INVITE SENDER */}
        {activeTab === "whatsapp" && (
          <div className="adm-grid-2">
            <div className="adm-panel">
              <h2 className="adm-panel-title">📲 Send Personalized WhatsApp Invitation</h2>
              <p className="adm-panel-desc">
                Enter the guest&apos;s name and WhatsApp number, then choose which event cards they should receive. The invitation link greets them by name and shows that event group.
              </p>

              <form onSubmit={handleSendWhatsApp} className="adm-form">
                <div className="adm-field">
                  <label htmlFor="waGuestName">Guest Name (મહેમાનનું નામ) *</label>
                  <input
                    id="waGuestName"
                    type="text"
                    value={waName}
                    onChange={(e) => setWaName(e.target.value)}
                    placeholder="e.g. શ્રી રમેશભાઈ પટેલ or Rameshbhai Patel"
                    required
                  />
                </div>

                <div className="adm-field">
                  <label htmlFor="waGuestPhone">WhatsApp Phone Number *</label>
                  <input
                    id="waGuestPhone"
                    type="tel"
                    value={waPhone}
                    onChange={(e) => setWaPhone(e.target.value)}
                    placeholder="e.g. 9876543210 or +919876543210"
                    required
                  />
                  <small className="adm-hint">10-digit Indian numbers automatically get +91 prefix.</small>
                </div>

                <div className="adm-field">
                  <label>Invitation Language</label>
                  <div className="adm-lang-row">
                    <button
                      type="button"
                      className={`adm-lang-chip ${waLang === "gu" ? "active" : ""}`}
                      onClick={() => setWaLang("gu")}
                    >
                      ગુજરાતી (Gujarati)
                    </button>
                    <button
                      type="button"
                      className={`adm-lang-chip ${waLang === "en" ? "active" : ""}`}
                      onClick={() => setWaLang("en")}
                    >
                      English
                    </button>
                  </div>
                </div>

                <div className="adm-field">
                  <label htmlFor="waEventGroup">Event Group</label>
                  <select
                    id="waEventGroup"
                    value={waEventGroup}
                    onChange={(e) => setWaEventGroup(e.target.value)}
                  >
                    {invitationGroups.map(({ id, label }) => (
                      <option key={id} value={id}>{label}</option>
                    ))}
                  </select>
                </div>

                <div className="adm-wa-actions">
                  <button type="submit" className="adm-btn-whatsapp" disabled={waSending}>
                    {waSending ? "Preparing..." : "📲 Send on WhatsApp"}
                  </button>
                  <button type="button" className="adm-btn-outline" onClick={handleCopyMessage}>
                    {copiedMsg ? "✓ Copied!" : "📋 Copy Message"}
                  </button>
                </div>
              </form>
            </div>

            <div className="adm-panel">
              <h2 className="adm-panel-title">💬 Live Message Preview</h2>
              <div className="adm-wa-preview">
                <pre>{buildWhatsAppMessage(waName, waLang, waEventGroup)}</pre>
              </div>
              <div className="adm-url-preview">
                <span>Personalized Link:</span>
                <code>{buildPersonalizedUrl(waName, waLang, waEventGroup)}</code>
              </div>
            </div>

            {/* Sent Invitations History */}
            <div className="adm-panel adm-span-2">
              <h2 className="adm-panel-title">📋 Sent Invitations History ({invites.length})</h2>
              {invites.length === 0 ? (
                <p className="adm-empty">No WhatsApp invitations sent from the portal yet.</p>
              ) : (
                <div className="adm-table-wrap">
                  <table className="adm-table">
                    <thead>
                      <tr>
                        <th>Guest Name</th>
                        <th>Phone Number</th>
                        <th>Language</th>
                        <th>Event Group</th>
                        <th>Sent At</th>
                        <th>Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      {invites.map((inv) => (
                        <tr key={inv.id}>
                          <td><strong>{inv.guest_name}</strong></td>
                          <td>+{inv.phone_number}</td>
                          <td>
                            <span className="adm-badge-neutral">
                              {inv.language === "gu" ? "ગુજરાતી" : "English"}
                            </span>
                          </td>
                          <td>
                            {getInvitationGroup(inv.event_group || "all").label}
                          </td>
                          <td>{new Date(inv.sent_at).toLocaleString()}</td>
                          <td className="adm-td-actions">
                            <a
                              href={`https://wa.me/${inv.phone_number}?text=${encodeURIComponent(
                                buildWhatsAppMessage(inv.guest_name, inv.language, inv.event_group || "all")
                              )}`}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="adm-link-btn"
                            >
                              Resend ↗
                            </a>
                            <button
                              type="button"
                              onClick={() => handleDelete("sent_invitations", inv.id)}
                              className="adm-del-btn"
                            >
                              Delete
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          </div>
        )}

        {/* TAB 2: RSVPs & BLESSINGS */}
        {activeTab === "rsvps" && (
          <div className="adm-panel">
            <div className="adm-panel-bar">
              <h2 className="adm-panel-title">💌 Guest RSVPs</h2>
              <button type="button" onClick={exportRsvpsCsv} className="adm-btn-primary-sm" disabled={rsvps.length === 0}>
                ⬇ Export CSV / Excel
              </button>
            </div>

            <div className="adm-filter-bar">
              <input
                type="text"
                className="adm-search-input"
                placeholder="Search guest name or events..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
              <div className="adm-filter-pills">
                <button
                  type="button"
                  className={`adm-pill ${rsvpFilter === "all" ? "active" : ""}`}
                  onClick={() => setRsvpFilter("all")}
                >
                  All ({rsvps.length})
                </button>
                <button
                  type="button"
                  className={`adm-pill ${rsvpFilter === "yes" ? "active" : ""}`}
                  onClick={() => setRsvpFilter("yes")}
                >
                  Attending ({attendingRsvps.length})
                </button>
                <button
                  type="button"
                  className={`adm-pill ${rsvpFilter === "no" ? "active" : ""}`}
                  onClick={() => setRsvpFilter("no")}
                >
                  Declined ({declinedRsvps.length})
                </button>
              </div>
            </div>

            <div className="adm-event-totals" aria-label="Confirmed guests by event">
              {eventHeadcounts.map(({ id, label, count }) => (
                <div className="adm-event-total" key={id}>
                  <span>{label}</span>
                  <strong>{count}</strong>
                </div>
              ))}
            </div>

            {filteredRsvps.length === 0 ? (
              <p className="adm-empty">No RSVPs found matching your criteria.</p>
            ) : (
              <div className="adm-table-wrap">
                <table className="adm-table">
                  <thead>
                    <tr>
                      <th>Guest Name</th>
                      <th>Status</th>
                      <th>Guests by Event</th>
                      <th>Events</th>
                      <th>Submitted</th>
                      <th>Action</th>
                    </tr>
                  </thead>
                  <tbody>
                    {filteredRsvps.map((r) => (
                      <tr key={r.id}>
                        <td><strong>{r.guest_name}</strong></td>
                        <td>
                          <span className={r.attending === "yes" ? "adm-badge-yes" : "adm-badge-no"}>
                            {r.attending === "yes" ? "✓ Attending" : "✕ Declined"}
                          </span>
                        </td>
                        <td>
                          {r.attending === "yes" ? (
                            <div className="adm-event-count-list">
                              {rsvpEventColumns
                                .filter((event) => getEventGuestCount(r, event.id) > 0)
                                .map((event) => (
                                  <div key={event.id}>
                                    {event.label}: {getEventGuestCount(r, event.id)}
                                  </div>
                                ))}
                            </div>
                          ) : (
                            "—"
                          )}
                        </td>
                        <td className="adm-msg-cell">{r.blessing_message || "—"}</td>
                        <td>{new Date(r.created_at).toLocaleString()}</td>
                        <td>
                          <button
                            type="button"
                            onClick={() => handleDelete("rsvps", r.id)}
                            className="adm-del-btn"
                          >
                            Delete
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        )}

        {/* TAB 3: GOLDEN LANTERN WISHES */}
        {activeTab === "lanterns" && (
          <div className="adm-panel">
            <h2 className="adm-panel-title">🏮 Golden Lantern Wishes ({lanterns.length})</h2>
            <p className="adm-panel-desc">
              Warm wishes and blessings sent by guests when releasing golden sky lanterns.
            </p>

            {lanterns.length === 0 ? (
              <p className="adm-empty">No lantern wishes recorded yet.</p>
            ) : (
              <div className="adm-lantern-grid">
                {lanterns.map((l) => (
                  <div key={l.id} className="adm-lantern-card">
                    <div className="adm-lantern-top">
                      <span>🏮 {l.guest_name ? l.guest_name : "Wedding Guest"}</span>
                      <button
                        type="button"
                        onClick={() => handleDelete("lantern_wishes", l.id)}
                        className="adm-del-btn"
                      >
                        Delete
                      </button>
                    </div>
                    <p className="adm-lantern-wish">“{l.wish_text}”</p>
                    <div className="adm-lantern-time">
                      {new Date(l.created_at).toLocaleString()}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}
      </div>
      <style jsx>{styles}</style>
    </div>
  );
}

const styles = `
  .adm-shell {
    min-height: 100vh;
    background: radial-gradient(circle at top center, #2d1b42 0%, #160c24 100%);
    color: #fff4e5;
    font-family: 'Jost', 'Noto Sans Gujarati', sans-serif;
    padding: 28px 18px;
    display: flex;
    justify-content: center;
    align-items: center;
  }
  .adm-dashboard-shell {
    align-items: flex-start;
  }
  .adm-loader {
    font-size: 1.2rem;
    color: #f8c96a;
  }
  .adm-login-card {
    width: 100%;
    max-width: 420px;
    background: rgba(36, 21, 56, 0.92);
    border: 1.5px solid #d9ad62;
    border-radius: 22px;
    padding: 36px 28px;
    box-shadow: 0 20px 60px rgba(0, 0, 0, 0.6), 0 0 30px rgba(248, 201, 106, 0.15);
    text-align: center;
  }
  .adm-sun-badge {
    font-size: 2.4rem;
    margin-bottom: 10px;
  }
  .adm-title {
    font-family: 'Great Vibes', cursive;
    font-size: 2.6rem;
    color: #f8c96a;
    margin: 0 0 4px;
    font-weight: 400;
  }
  .adm-subtitle {
    color: #e5d5f0;
    font-size: 0.95rem;
    margin: 0 0 24px;
  }
  .adm-form {
    display: flex;
    flex-direction: column;
    gap: 16px;
    text-align: left;
  }
  .adm-field {
    display: flex;
    flex-direction: column;
    gap: 6px;
  }
  .adm-field label {
    font-size: 0.88rem;
    font-weight: 600;
    color: #f8c96a;
  }
  .adm-field input,
  .adm-field select {
    background: rgba(20, 10, 32, 0.85);
    border: 1.2px solid rgba(217, 173, 98, 0.45);
    border-radius: 10px;
    padding: 11px 14px;
    color: #ffffff;
    font-size: 0.96rem;
    outline: none;
  }
  .adm-field select {
    color-scheme: dark;
    cursor: pointer;
  }
  .adm-field input:focus,
  .adm-field select:focus {
    border-color: #f8c96a;
    box-shadow: 0 0 0 3px rgba(248, 201, 106, 0.18);
  }
  .adm-hint {
    color: #b79fd0;
    font-size: 0.78rem;
  }
  .adm-error {
    background: rgba(220, 38, 38, 0.2);
    border: 1px solid #f87171;
    color: #fecaca;
    padding: 10px 12px;
    border-radius: 10px;
    font-size: 0.86rem;
  }
  .adm-error-banner {
    background: rgba(220, 38, 38, 0.2);
    border: 1px solid #f87171;
    color: #fecaca;
    padding: 14px 18px;
    border-radius: 12px;
    margin-bottom: 20px;
  }
  .adm-btn-primary {
    background: linear-gradient(135deg, #f8c96a, #d9ad62);
    color: #1a0f26;
    font-weight: 700;
    font-size: 1rem;
    border: none;
    border-radius: 12px;
    padding: 12px 20px;
    cursor: pointer;
    margin-top: 4px;
  }
  .adm-btn-primary:disabled {
    opacity: 0.6;
    cursor: not-allowed;
  }
  .adm-login-footer {
    margin-top: 22px;
  }
  .adm-back-link {
    color: #e5d5f0;
    text-decoration: none;
    font-size: 0.88rem;
  }
  .adm-back-link:hover {
    color: #f8c96a;
  }

  /* Dashboard Layout */
  .adm-container {
    width: 100%;
    max-width: 1180px;
    margin: 0 auto;
  }
  .adm-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    flex-wrap: wrap;
    gap: 16px;
    margin-bottom: 26px;
    padding-bottom: 18px;
    border-bottom: 1px solid rgba(217, 173, 98, 0.3);
  }
  .adm-kicker {
    color: #f8c96a;
    font-size: 0.86rem;
    letter-spacing: 0.06em;
  }
  .adm-dash-title {
    margin: 4px 0;
    font-size: 1.75rem;
    font-weight: 700;
    color: #ffffff;
  }
  .adm-user-email {
    margin: 0;
    color: #c5b0dc;
    font-size: 0.85rem;
  }
  .adm-header-actions {
    display: flex;
    gap: 10px;
    flex-wrap: wrap;
  }
  .adm-btn-outline {
    background: rgba(255, 255, 255, 0.06);
    border: 1px solid rgba(217, 173, 98, 0.5);
    color: #fff4e5;
    padding: 8px 15px;
    border-radius: 10px;
    font-size: 0.88rem;
    cursor: pointer;
    text-decoration: none;
    display: inline-flex;
    align-items: center;
    gap: 6px;
  }
  .adm-btn-outline:hover {
    background: rgba(248, 201, 106, 0.16);
    border-color: #f8c96a;
  }
  .adm-btn-danger-outline {
    background: rgba(239, 68, 68, 0.12);
    border: 1px solid rgba(248, 113, 113, 0.5);
    color: #fecaca;
    padding: 8px 15px;
    border-radius: 10px;
    font-size: 0.88rem;
    cursor: pointer;
  }
  .adm-stats-grid {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(210px, 1fr));
    gap: 16px;
    margin-bottom: 24px;
  }
  .adm-stat-card {
    background: rgba(36, 21, 56, 0.85);
    border: 1px solid rgba(217, 173, 98, 0.35);
    border-radius: 16px;
    padding: 18px 20px;
  }
  .adm-stat-icon {
    font-size: 1.5rem;
    margin-bottom: 6px;
  }
  .adm-stat-val {
    font-size: 2rem;
    font-weight: 700;
    color: #f8c96a;
    line-height: 1.1;
  }
  .adm-stat-label {
    font-size: 0.95rem;
    font-weight: 600;
    color: #ffffff;
    margin-top: 4px;
  }
  .adm-stat-sub {
    font-size: 0.8rem;
    color: #b79fd0;
    margin-top: 2px;
  }
  .adm-tabs {
    display: flex;
    gap: 10px;
    flex-wrap: wrap;
    margin-bottom: 20px;
  }
  .adm-tab {
    background: rgba(36, 21, 56, 0.75);
    border: 1px solid rgba(217, 173, 98, 0.3);
    color: #e5d5f0;
    padding: 10px 18px;
    border-radius: 12px;
    font-size: 0.94rem;
    font-weight: 600;
    cursor: pointer;
  }
  .adm-tab.active {
    background: linear-gradient(135deg, #f8c96a, #d9ad62);
    color: #1a0f26;
    border-color: #ffe292;
  }
  .adm-grid-2 {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 20px;
  }
  .adm-span-2 {
    grid-column: span 2;
  }
  @media (max-width: 860px) {
    .adm-grid-2 {
      grid-template-columns: 1fr;
    }
    .adm-span-2 {
      grid-column: span 1;
    }
  }
  .adm-panel {
    background: rgba(36, 21, 56, 0.88);
    border: 1px solid rgba(217, 173, 98, 0.35);
    border-radius: 18px;
    padding: 22px;
  }
  .adm-panel-title {
    margin: 0 0 8px;
    font-size: 1.2rem;
    color: #f8c96a;
  }
  .adm-panel-desc {
    margin: 0 0 18px;
    font-size: 0.88rem;
    color: #d0bee3;
    line-height: 1.5;
  }
  .adm-lang-row {
    display: flex;
    gap: 10px;
  }
  .adm-lang-chip {
    flex: 1;
    background: rgba(20, 10, 32, 0.85);
    border: 1px solid rgba(217, 173, 98, 0.35);
    color: #e5d5f0;
    padding: 9px 12px;
    border-radius: 10px;
    cursor: pointer;
    font-weight: 600;
  }
  .adm-lang-chip.active {
    background: rgba(248, 201, 106, 0.2);
    border-color: #f8c96a;
    color: #f8c96a;
  }
  .adm-wa-actions {
    display: flex;
    gap: 10px;
    flex-wrap: wrap;
    margin-top: 6px;
  }
  .adm-btn-whatsapp {
    flex: 1;
    background: linear-gradient(135deg, #25d366, #128c7e);
    color: #ffffff;
    border: none;
    border-radius: 12px;
    padding: 12px 18px;
    font-size: 0.98rem;
    font-weight: 700;
    cursor: pointer;
  }
  .adm-wa-preview {
    background: #0b141a;
    border: 1px solid rgba(255, 255, 255, 0.12);
    border-radius: 14px;
    padding: 16px;
    margin-top: 12px;
  }
  .adm-wa-preview pre {
    margin: 0;
    white-space: pre-wrap;
    font-family: inherit;
    font-size: 0.88rem;
    line-height: 1.5;
    color: #e9edef;
  }
  .adm-url-preview {
    margin-top: 12px;
    background: rgba(20, 10, 32, 0.7);
    padding: 10px 12px;
    border-radius: 10px;
    font-size: 0.8rem;
    word-break: break-all;
  }
  .adm-url-preview span {
    display: block;
    color: #b79fd0;
    margin-bottom: 4px;
  }
  .adm-url-preview code {
    color: #f8c96a;
  }
  .adm-panel-bar {
    display: flex;
    justify-content: space-between;
    align-items: center;
    flex-wrap: wrap;
    gap: 12px;
    margin-bottom: 16px;
  }
  .adm-btn-primary-sm {
    background: linear-gradient(135deg, #f8c96a, #d9ad62);
    color: #1a0f26;
    font-weight: 700;
    font-size: 0.85rem;
    border: none;
    border-radius: 10px;
    padding: 8px 14px;
    cursor: pointer;
  }
  .adm-filter-bar {
    display: flex;
    justify-content: space-between;
    align-items: center;
    flex-wrap: wrap;
    gap: 12px;
    margin-bottom: 16px;
  }
  .adm-event-totals {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(130px, 1fr));
    gap: 10px;
    margin-bottom: 18px;
  }
  .adm-event-total {
    display: flex;
    justify-content: space-between;
    gap: 8px;
    padding: 10px 12px;
    background: rgba(36, 21, 56, 0.65);
    border: 1px solid rgba(217, 173, 98, 0.25);
    border-radius: 10px;
    color: #e5d5f0;
    font-size: 0.85rem;
  }
  .adm-event-total strong {
    color: #f8c96a;
  }
  .adm-event-count-list {
    display: grid;
    gap: 4px;
    min-width: 140px;
  }
  .adm-search-input {
    flex: 1;
    min-width: 220px;
    background: rgba(20, 10, 32, 0.85);
    border: 1px solid rgba(217, 173, 98, 0.4);
    border-radius: 10px;
    padding: 9px 14px;
    color: #ffffff;
    font-size: 0.9rem;
  }
  .adm-filter-pills {
    display: flex;
    gap: 8px;
  }
  .adm-pill {
    background: rgba(20, 10, 32, 0.7);
    border: 1px solid rgba(217, 173, 98, 0.3);
    color: #e5d5f0;
    padding: 6px 12px;
    border-radius: 20px;
    font-size: 0.82rem;
    cursor: pointer;
  }
  .adm-pill.active {
    background: #f8c96a;
    color: #1a0f26;
    font-weight: 700;
  }
  .adm-table-wrap {
    overflow-x: auto;
  }
  .adm-table {
    width: 100%;
    border-collapse: collapse;
    font-size: 0.9rem;
  }
  .adm-table th,
  .adm-table td {
    text-align: left;
    padding: 12px 10px;
    border-bottom: 1px solid rgba(217, 173, 98, 0.16);
  }
  .adm-table th {
    color: #f8c96a;
    font-size: 0.82rem;
    text-transform: uppercase;
    letter-spacing: 0.05em;
  }
  .adm-msg-cell {
    max-width: 280px;
    color: #e5d5f0;
  }
  .adm-badge-yes {
    background: rgba(34, 197, 94, 0.2);
    color: #86efac;
    border: 1px solid rgba(34, 197, 94, 0.4);
    padding: 3px 9px;
    border-radius: 12px;
    font-size: 0.78rem;
    font-weight: 600;
  }
  .adm-badge-no {
    background: rgba(239, 68, 68, 0.2);
    color: #fca5a5;
    border: 1px solid rgba(239, 68, 68, 0.4);
    padding: 3px 9px;
    border-radius: 12px;
    font-size: 0.78rem;
    font-weight: 600;
  }
  .adm-badge-neutral {
    background: rgba(248, 201, 106, 0.16);
    color: #f8c96a;
    padding: 3px 9px;
    border-radius: 12px;
    font-size: 0.78rem;
  }
  .adm-td-actions {
    display: flex;
    gap: 10px;
    align-items: center;
  }
  .adm-link-btn {
    color: #4ade80;
    text-decoration: none;
    font-size: 0.82rem;
    font-weight: 600;
  }
  .adm-del-btn {
    background: none;
    border: 1px solid rgba(248, 113, 113, 0.4);
    color: #fca5a5;
    padding: 4px 8px;
    border-radius: 6px;
    font-size: 0.76rem;
    cursor: pointer;
  }
  .adm-del-btn:hover {
    background: rgba(239, 68, 68, 0.2);
  }
  .adm-empty {
    color: #b79fd0;
    font-style: italic;
    padding: 16px 0;
  }
  .adm-lantern-grid {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(260px, 1fr));
    gap: 14px;
  }
  .adm-lantern-card {
    background: rgba(20, 10, 32, 0.75);
    border: 1px solid rgba(248, 201, 106, 0.35);
    border-radius: 14px;
    padding: 14px 16px;
  }
  .adm-lantern-top {
    display: flex;
    justify-content: space-between;
    align-items: center;
    font-size: 0.85rem;
    font-weight: 600;
    color: #f8c96a;
    margin-bottom: 8px;
  }
  .adm-lantern-wish {
    margin: 0 0 10px;
    font-size: 0.95rem;
    line-height: 1.45;
    color: #ffffff;
  }
  .adm-lantern-time {
    font-size: 0.76rem;
    color: #9f87b8;
  }
`;
