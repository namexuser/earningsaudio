/* ==========================================================================
   earningsaudio — Interim Static App & Deep Playback Analytics Engine
   ========================================================================== */

(() => {
  "use strict";

  // Inline fallback catalog for direct file:// opening when fetch('episodes.json') is blocked by CORS
  const FALLBACK_EPISODES = [
    {
      id: "ep-01-ubs-inflation-rates",
      reference_id: "EA-2026-1215-01",
      title: "Disinflation Mechanics and Federal Reserve Rate Path Scenarios",
      category: "Macro & Rates",
      source: "UBS Global Research",
      source_type: "Institutional Research Note",
      published_date: "2026-12-15",
      duration_sec: null,
      filename: "UBS_Why_falling_inflation_forces_Fed_rate_hikes-121526.mp3",
      audio_url: "https://github.com/user-attachments/files/36484291/UBS_Why_falling_inflation_forces_Fed_rate_hikes-121526.mp3",
      summary: "Review of UBS macroeconomic commentary examining how real policy rates tighten passively during disinflation and the conditions under which central banks adjust nominal targets.",
      highlights: [
        "Distinguishes headline disinflation from persistent core services components in recent CPI releases.",
        "Outlines the arithmetic of real federal funds rates when inflation declines faster than nominal policy adjustments.",
        "Summarizes stated central bank reaction functions from recent FOMC minutes and Summary of Economic Projections."
      ]
    },
    {
      id: "ep-02-2027-ai-blueprint",
      reference_id: "EA-2026-1215-02",
      title: "2027 Capital Allocation Frameworks for Artificial Intelligence Infrastructure",
      category: "AI & Capex",
      source: "Multi-Institution Research Synthesis",
      source_type: "Annual Outlook Compilation",
      published_date: "2026-12-15",
      duration_sec: null,
      filename: "2027_Investment_Blueprint_for_the_AI_Era.mp3",
      audio_url: "https://github.com/user-attachments/files/36484293/2027_Investment_Blueprint_for_the_AI_Era.mp3",
      summary: "Factual overview of 2027 institutional capital-allocation frameworks covering hyperscaler capital expenditure, power-grid constraints, and enterprise software adoption timelines.",
      highlights: [
        "Breaks down disclosed 2026–2027 capex guidance across major cloud infrastructure providers.",
        "Details reported depreciation schedules for GPU clusters and data center facilities.",
        "Notes enterprise IT budget reallocation trends cited in public quarterly filings."
      ]
    },
    {
      id: "ep-03-vanguard-ai-handoff",
      reference_id: "EA-2026-1214-03",
      title: "Market Concentration and Sector Rotation Dynamics in the AI Cycle",
      category: "Market Structure & Strategy",
      source: "Vanguard Investment Strategy Group",
      source_type: "Institutional Research Note",
      published_date: "2026-12-14",
      duration_sec: null,
      filename: "Vanguard_Surviving_the_AI_Market_Handoff-121426.mp3",
      audio_url: "https://github.com/user-attachments/files/36484560/Vanguard_Surviving_the_AI_Market_Handoff-121426.mp3",
      summary: "Examination of Vanguard's historical analysis of technology-driven market concentration and how earnings contribution has historically broadened from infrastructure builders to end-user industries.",
      highlights: [
        "Compares current top-10 index weightings against prior technology buildout cycles.",
        "Reviews historical valuation multiples during transitions from hardware capex to software monetization.",
        "Documents dispersion metrics between mega-cap technology and equal-weighted index constituents."
      ]
    },
    {
      id: "ep-04-rates-ai-capex",
      reference_id: "EA-2026-1214-04",
      title: "Elevated Borrowing Costs and Capital-Intensive AI Buildouts",
      category: "AI & Capex",
      source: "Fixed Income & Equity Research Review",
      source_type: "Cross-Asset Research Brief",
      published_date: "2026-12-14",
      duration_sec: null,
      filename: "High_Interest_Rates_Threaten_the_AI_Boom.mp3",
      audio_url: "https://github.com/user-attachments/files/36484562/High_Interest_Rates_Threaten_the_AI_Boom.mp3",
      summary: "Analysis of how sustained higher benchmark yields affect weighted average cost of capital (WACC), project hurdle rates, and debt-financed data center construction.",
      highlights: [
        "Contrasts cash-funded hyperscaler balance sheets with leveraged third-party data center operators.",
        "Quantifies sensitivity of long-duration infrastructure cash flows to 10-year Treasury yield shifts.",
        "Reviews refinancing schedules for infrastructure debt maturing between 2027 and 2029."
      ]
    },
    {
      id: "ep-05-earnings-valuation-mechanics",
      reference_id: "EA-2026-1213-05",
      title: "Forward Guidance, Margins, and Post-Earnings Price Reactions",
      category: "Market Structure & Strategy",
      source: "Corporate Filings & Earnings Transcripts",
      source_type: "SEC Form 10-Q / 8-K Review",
      published_date: "2026-12-13",
      duration_sec: null,
      filename: "Why_Wall_Street_Punishes_Record_Profits.mp3",
      audio_url: "https://github.com/user-attachments/files/36484564/Why_Wall_Street_Punishes_Record_Profits.mp3",
      summary: "Structural look at why equities can decline following record GAAP net income when forward margin guidance, free cash flow conversion, or capital intensity shifts.",
      highlights: [
        "Explains the divergence between trailing GAAP earnings and forward free cash flow projections.",
        "Reviews how gross-margin compression and rising R&D/capex ratios alter discounted cash flow inputs.",
        "Cites common disclosure items in Item 2 (MD&A) that signal decelerating organic revenue growth."
      ]
    },
    {
      id: "ep-06-lump-sum-vs-dca",
      reference_id: "EA-2026-1212-06",
      title: "Empirical Comparison: Immediate Deployment vs. Periodic Cost Averaging",
      category: "Market Structure & Strategy",
      source: "Historical Market Data Studies",
      source_type: "Quantitative Methodology Review",
      published_date: "2026-12-12",
      duration_sec: null,
      filename: "Why_Lump_Sum_Beats_Cost_Averaging.mp3",
      audio_url: "https://github.com/user-attachments/files/36484566/Why_Lump_Sum_Beats_Cost_Averaging.mp3",
      summary: "Factual walkthrough of published academic and institutional backtests comparing immediate capital deployment against staged periodic contributions across historical rolling periods.",
      highlights: [
        "Summarizes historical rolling-window frequency outcomes across U.S. and global equity/bond blends.",
        "Explains the cash-drag mechanics of uninvested balances during upward-trending markets.",
        "Notes drawdown variance and behavioral liquidity constraints documented in the underlying studies."
      ]
    },
    {
      id: "ep-07-schwab-inflation-bottlenecks",
      reference_id: "EA-2026-1211-07",
      title: "Persistent Inflation Components and Physical AI Supply Bottlenecks",
      category: "Macro & Rates",
      source: "Charles Schwab Center for Financial Research",
      source_type: "Institutional Research Note",
      published_date: "2026-12-11",
      duration_sec: null,
      filename: "Schwab-Sticky_Inflation_and_AI_Capex_Bottlenecks.mp3",
      audio_url: "https://github.com/user-attachments/files/36484693/Schwab-Sticky_Inflation_and_AI_Capex_Bottlenecks.mp3",
      summary: "Summary of Schwab research examining shelter and services inflation alongside physical constraints in transformers, electrical equipment, and specialized semiconductor packaging.",
      highlights: [
        "Tracks lead times for high-voltage utility transformers and power-generation turbines.",
        "Connects physical infrastructure supply constraints to industrial producer price indices (PPI).",
        "Reviews stated Federal Reserve commentary on supply-side vs. demand-side price pressures."
      ]
    },
    {
      id: "ep-08-gs-ai-credit-part1",
      reference_id: "EA-2026-1210-08",
      title: "AI Infrastructure Enters Its Credit Era — Part 1: Balance Sheets & Issuance",
      category: "AI & Capex",
      source: "Goldman Sachs Global Investment Research",
      source_type: "Credit & Equities Research Report",
      published_date: "2026-12-10",
      duration_sec: null,
      filename: "GS_AI_Enters_It_s_Credit_Era_part1.mp3",
      audio_url: "https://github.com/user-attachments/files/36484733/GS_AI_Enters_It_s_Credit_Era_part1.mp3",
      summary: "Part 1 of a review of Goldman Sachs credit research documenting the shift from purely cash-funded AI capex toward investment-grade bond issuance and private credit structures.",
      highlights: [
        "Catalogs recent investment-grade corporate bond issuance tied to data center expansion.",
        "Examines off-balance-sheet lease obligations and joint-venture financing structures in 10-K footnotes.",
        "Outlines credit-rating agency criteria for evaluating multi-year cloud capacity commitments."
      ]
    },
    {
      id: "ep-09-gs-ai-credit-part2",
      reference_id: "EA-2026-1210-09",
      title: "AI Infrastructure Enters Its Credit Era — Part 2: Covenants & Collateral",
      category: "AI & Capex",
      source: "Goldman Sachs Global Investment Research",
      source_type: "Credit & Equities Research Report",
      published_date: "2026-12-10",
      duration_sec: null,
      filename: "GS_AI_Enters_It_s_Credit_Era_part2.mp3",
      audio_url: "https://github.com/user-attachments/files/36484732/GS_AI_Enters_It_s_Credit_Era_part2.mp3",
      summary: "Part 2 examining asset-backed securitization (ABS) of data center leases, GPU collateralization risks, and covenant protections in private credit facilities.",
      highlights: [
        "Details how data center ABS structures underwrite tenant credit quality and power-purchase agreements.",
        "Reviews hardware obsolescence and residual-value assumptions used in GPU-backed lending.",
        "Summarizes spread differentials between traditional utility debt and AI infrastructure credit."
      ]
    }
  ];

  // Storage Keys
  const STORAGE_KEYS = {
    SESSIONS: "ea_playback_sessions_v1",
    EVENTS: "ea_playback_events_v1",
    WEBHOOK: "ea_telemetry_webhook_v1",
    CONSENT: "ea_telemetry_consent_v1",
    DURATIONS: "ea_episode_durations_v1"
  };

  const MILESTONES = [10, 25, 50, 75, 90, 100];
  const HEARTBEAT_MS = 15000;

  // App State
  let episodes = [];
  let activeCategory = "All";
  let searchQuery = "";
  let currentEpisode = null;
  let durationCache = loadJSON(STORAGE_KEYS.DURATIONS, {});

  // DOM References
  const el = {
    episodeList: document.getElementById("episodeList"),
    episodeCount: document.getElementById("episodeCount"),
    catalogSourceNote: document.getElementById("catalogSourceNote"),
    searchInput: document.getElementById("searchInput"),
    filterBtns: document.querySelectorAll(".filter-btn"),
    audio: document.getElementById("html5Audio"),
    playerBar: document.getElementById("audioPlayerBar"),
    playerRefId: document.getElementById("playerRefId"),
    playerStatusPill: document.getElementById("playerStatusPill"),
    playerTitle: document.getElementById("playerTitle"),
    playerError: document.getElementById("playerError"),
    playPauseBtn: document.getElementById("playPauseBtn"),
    skipBackBtn: document.getElementById("skipBackBtn"),
    skipFwdBtn: document.getElementById("skipFwdBtn"),
    scrubber: document.getElementById("scrubber"),
    currentTimeEl: document.getElementById("currentTimeEl"),
    durationEl: document.getElementById("durationEl"),
    rateSelect: document.getElementById("rateSelect"),
    muteBtn: document.getElementById("muteBtn"),
    volumeSlider: document.getElementById("volumeSlider"),
    openAnalyticsBtn: document.getElementById("openAnalyticsBtn"),
    closeAnalyticsBtn: document.getElementById("closeAnalyticsBtn"),
    analyticsModal: document.getElementById("analyticsModal"),
    analyticsSessionBadge: document.getElementById("analyticsSessionBadge"),
    analyticsKpis: document.getElementById("analyticsKpis"),
    analyticsTableBody: document.getElementById("analyticsTableBody"),
    recentEventsLog: document.getElementById("recentEventsLog"),
    exportJsonBtn: document.getElementById("exportJsonBtn"),
    exportCsvBtn: document.getElementById("exportCsvBtn"),
    clearAnalyticsBtn: document.getElementById("clearAnalyticsBtn"),
    webhookUrlInput: document.getElementById("webhookUrlInput"),
    saveWebhookBtn: document.getElementById("saveWebhookBtn"),
    webhookStatus: document.getElementById("webhookStatus"),
    telemetryConsentToggle: document.getElementById("telemetryConsentToggle")
  };

  /* ========================================================================
     Deep Playback Analytics Engine
     ======================================================================== */
  class PlaybackAnalyticsEngine {
    constructor(audioEl) {
      this.audio = audioEl;
      this.sessions = loadJSON(STORAGE_KEYS.SESSIONS, {});
      this.events = loadJSON(STORAGE_KEYS.EVENTS, []);
      this.webhookUrl = localStorage.getItem(STORAGE_KEYS.WEBHOOK) || "";
      this.consentEnabled = localStorage.getItem(STORAGE_KEYS.CONSENT) !== "false";

      this.activeSession = null;
      this.lastTickWallMs = null;
      this.lastKnownOffset = 0;
      this.heartbeatTimer = null;

      this.bindAudioEvents();
      this.bindPageLifecycleEvents();
    }

    setConsent(enabled) {
      this.consentEnabled = Boolean(enabled);
      localStorage.setItem(STORAGE_KEYS.CONSENT, String(this.consentEnabled));
      if (!this.consentEnabled) {
        this.stopHeartbeat();
        this.lastTickWallMs = null;
      }
    }

    setWebhook(url) {
      this.webhookUrl = (url || "").trim();
      if (this.webhookUrl) {
        localStorage.setItem(STORAGE_KEYS.WEBHOOK, this.webhookUrl);
      } else {
        localStorage.removeItem(STORAGE_KEYS.WEBHOOK);
      }
    }

    startSession(episode) {
      if (!this.consentEnabled) return;
      if (this.activeSession && this.activeSession.episode_id === episode.id) {
        return;
      }
      // Flush previous session if switching episodes
      if (this.activeSession) {
        this.flushActiveListening();
        this.recordEvent("session_switch", { exit_offset_sec: round2(this.lastKnownOffset) });
      }

      const nowIso = new Date().toISOString();
      const sessionId = `sess_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`;
      const knownDur = episode.duration_sec || durationCache[episode.id] || 0;

      this.activeSession = {
        session_id: sessionId,
        episode_id: episode.id,
        duration_sec: round2(knownDur),
        listened_sec: 0,
        max_offset_sec: 0,
        last_offset_sec: 0,
        playback_speed: this.audio.playbackRate || 1,
        speed_samples: [this.audio.playbackRate || 1],
        completed: false,
        milestones_hit: [],
        seek_count: 0,
        skip_back_count: 0,
        skip_forward_count: 0,
        replay_segments: [],
        play_count: 0,
        started_at: nowIso,
        updated_at: nowIso
      };

      this.lastKnownOffset = 0;
      this.lastTickWallMs = null;
      this.persistSession();
      updateAnalyticsBadge();
    }

    flushActiveListening() {
      if (!this.consentEnabled || !this.activeSession) return;
      const nowMs = Date.now();
      if (this.lastTickWallMs !== null && !this.audio.paused && !this.audio.ended) {
        const wallDeltaSec = Math.max(0, (nowMs - this.lastTickWallMs) / 1000);
        // Cap delta to guard against system sleep spikes
        const boundedWallDelta = Math.min(wallDeltaSec, 30);
        const speed = this.audio.playbackRate || 1;
        this.activeSession.listened_sec = round2(this.activeSession.listened_sec + boundedWallDelta * speed);
      }
      this.lastTickWallMs = this.audio.paused ? null : nowMs;

      const cur = Number.isFinite(this.audio.currentTime) ? this.audio.currentTime : 0;
      const dur = Number.isFinite(this.audio.duration) ? this.audio.duration : this.activeSession.duration_sec;

      if (dur > 0) {
        this.activeSession.duration_sec = round2(dur);
      }
      this.activeSession.last_offset_sec = round2(cur);
      if (cur > this.activeSession.max_offset_sec) {
        this.activeSession.max_offset_sec = round2(cur);
      }
      this.activeSession.playback_speed = this.audio.playbackRate || 1;
      this.activeSession.updated_at = new Date().toISOString();

      // Completion rule: max_offset_sec >= 0.90 * duration_sec
      if (this.activeSession.duration_sec > 0) {
        const pct = (this.activeSession.max_offset_sec / this.activeSession.duration_sec) * 100;
        if (this.activeSession.max_offset_sec >= 0.9 * this.activeSession.duration_sec) {
          this.activeSession.completed = true;
        }
        this.checkMilestones(pct);
      }

      this.persistSession();
    }

    checkMilestones(currentPct) {
      for (const m of MILESTONES) {
        if (currentPct >= m && !this.activeSession.milestones_hit.includes(m)) {
          this.activeSession.milestones_hit.push(m);
          this.recordEvent("milestone", { milestone_pct: m });
        }
      }
    }

    recordEvent(eventType, extra = {}) {
      if (!this.consentEnabled || !this.activeSession) return;
      const payload = {
        event_id: `evt_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`,
        event_type: eventType,
        timestamp: new Date().toISOString(),
        session_id: this.activeSession.session_id,
        episode_id: this.activeSession.episode_id,
        offset_sec: round2(this.audio.currentTime || 0),
        duration_sec: this.activeSession.duration_sec,
        listened_sec: this.activeSession.listened_sec,
        max_offset_sec: this.activeSession.max_offset_sec,
        playback_speed: this.activeSession.playback_speed,
        completed: this.activeSession.completed,
        ...extra
      };

      this.events.unshift(payload);
      if (this.events.length > 300) {
        this.events = this.events.slice(0, 300);
      }
      localStorage.setItem(STORAGE_KEYS.EVENTS, JSON.stringify(this.events));

      this.forwardWebhook(payload);
      if (!el.analyticsModal.hidden) {
        renderAnalyticsModal();
      }
    }

    forwardWebhook(payload) {
      if (!this.webhookUrl) return;
      try {
        const body = JSON.stringify(payload);
        if (navigator.sendBeacon && (payload.event_type === "page_hidden" || payload.event_type === "beforeunload")) {
          const blob = new Blob([body], { type: "application/json" });
          navigator.sendBeacon(this.webhookUrl, blob);
        } else {
          fetch(this.webhookUrl, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body,
            keepalive: true
          }).catch(() => {});
        }
      } catch (_) {
        // Silent fail so playback is never interrupted
      }
    }

    startHeartbeat() {
      this.stopHeartbeat();
      this.heartbeatTimer = setInterval(() => {
        if (!this.audio.paused && !this.audio.ended && this.activeSession) {
          this.flushActiveListening();
          this.recordEvent("heartbeat");
        }
      }, HEARTBEAT_MS);
    }

    stopHeartbeat() {
      if (this.heartbeatTimer) {
        clearInterval(this.heartbeatTimer);
        this.heartbeatTimer = null;
      }
    }

    persistSession() {
      if (!this.activeSession) return;
      this.sessions[this.activeSession.session_id] = { ...this.activeSession };
      localStorage.setItem(STORAGE_KEYS.SESSIONS, JSON.stringify(this.sessions));
    }

    bindAudioEvents() {
      this.audio.addEventListener("play", () => {
        if (!this.activeSession && currentEpisode) {
          this.startSession(currentEpisode);
        }
        if (!this.activeSession) return;
        this.activeSession.play_count += 1;
        this.lastTickWallMs = Date.now();
        this.flushActiveListening();
        this.recordEvent("play");
        this.startHeartbeat();
      });

      this.audio.addEventListener("pause", () => {
        if (!this.activeSession) return;
        this.flushActiveListening();
        this.lastTickWallMs = null;
        this.stopHeartbeat();
        this.recordEvent("pause");
      });

      this.audio.addEventListener("seeking", () => {
        if (!this.activeSession) return;
        this.flushActiveListening();
      });

      this.audio.addEventListener("seeked", () => {
        if (!this.activeSession) return;
        const fromSec = round2(this.lastKnownOffset);
        const toSec = round2(this.audio.currentTime || 0);
        const delta = round2(toSec - fromSec);

        this.activeSession.seek_count += 1;
        if (delta < -1) {
          this.activeSession.skip_back_count += 1;
          this.activeSession.replay_segments.push({ from_sec: fromSec, to_sec: toSec });
        } else if (delta > 1) {
          this.activeSession.skip_forward_count += 1;
        }

        this.lastKnownOffset = toSec;
        this.lastTickWallMs = this.audio.paused ? null : Date.now();
        this.flushActiveListening();
        this.recordEvent("seeked", { from_sec: fromSec, to_sec: toSec, delta_sec: delta });
      });

      this.audio.addEventListener("timeupdate", () => {
        if (!this.audio.seeking) {
          this.lastKnownOffset = this.audio.currentTime || 0;
        }
      });

      this.audio.addEventListener("ratechange", () => {
        if (!this.activeSession) return;
        this.flushActiveListening();
        const newRate = this.audio.playbackRate || 1;
        this.activeSession.playback_speed = newRate;
        this.activeSession.speed_samples.push(newRate);
        this.persistSession();
        this.recordEvent("ratechange", { new_speed: newRate });
      });

      this.audio.addEventListener("ended", () => {
        if (!this.activeSession) return;
        this.flushActiveListening();
        this.activeSession.completed = true;
        this.checkMilestones(100);
        this.stopHeartbeat();
        this.lastTickWallMs = null;
        this.persistSession();
        this.recordEvent("ended");
      });
    }

    bindPageLifecycleEvents() {
      document.addEventListener("visibilitychange", () => {
        if (document.visibilityState === "hidden" && this.activeSession) {
          this.flushActiveListening();
          this.recordEvent("page_hidden", { exit_offset_sec: round2(this.audio.currentTime || 0) });
        }
      });

      window.addEventListener("beforeunload", () => {
        if (this.activeSession) {
          this.flushActiveListening();
          this.recordEvent("beforeunload", { exit_offset_sec: round2(this.audio.currentTime || 0) });
        }
      });
    }

    clearAll() {
      this.sessions = {};
      this.events = [];
      this.activeSession = null;
      localStorage.removeItem(STORAGE_KEYS.SESSIONS);
      localStorage.removeItem(STORAGE_KEYS.EVENTS);
      updateAnalyticsBadge();
      renderAnalyticsModal();
    }

    getAllSessions() {
      return Object.values(this.sessions);
    }
  }

  const analytics = new PlaybackAnalyticsEngine(el.audio);

  /* ========================================================================
     Catalog Loading & Rendering
     ======================================================================== */
  async function loadEpisodes() {
    try {
      const res = await fetch("episodes.json", { cache: "no-store" });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      episodes = await res.json();
      el.catalogSourceNote.textContent = "CATALOG: episodes.json";
    } catch (_) {
      episodes = FALLBACK_EPISODES;
      el.catalogSourceNote.textContent = "CATALOG: inline fallback (file:// mode)";
    }

    // Hydrate cached durations
    episodes.forEach((ep) => {
      if (!ep.duration_sec && durationCache[ep.id]) {
        ep.duration_sec = durationCache[ep.id];
      }
    });

    renderEpisodes();
    updateAnalyticsBadge();
  }

  function getFilteredEpisodes() {
    const q = searchQuery.trim().toLowerCase();
    return episodes.filter((ep) => {
      const matchesCat = activeCategory === "All" || ep.category === activeCategory;
      if (!matchesCat) return false;
      if (!q) return true;
      const haystack = [
        ep.title,
        ep.category,
        ep.source,
        ep.source_type,
        ep.filename,
        ep.summary,
        ep.reference_id,
        ...(ep.highlights || [])
      ]
        .join(" ")
        .toLowerCase();
      return haystack.includes(q);
    });
  }

  function renderEpisodes() {
    const filtered = getFilteredEpisodes();
    el.episodeCount.textContent = `SHOWING ${filtered.length} OF ${episodes.length} EPISODES`;

    if (filtered.length === 0) {
      el.episodeList.innerHTML = `<div class="empty-state">No episodes match your current search and category filter.</div>`;
      return;
    }

    el.episodeList.innerHTML = filtered
      .map((ep) => {
        const isCurrent = currentEpisode && currentEpisode.id === ep.id;
        const isPlaying = isCurrent && !el.audio.paused;
        const durText = ep.duration_sec ? formatTime(ep.duration_sec) : "Duration on load";

        return `
          <article class="episode-card ${isCurrent ? "is-playing" : ""}" data-episode-id="${escapeHtml(ep.id)}">
            <div>
              <div class="episode-card__top">
                <span class="category-badge">${escapeHtml(ep.category)}</span>
                <span class="duration-badge" data-duration-for="${escapeHtml(ep.id)}">${durText}</span>
              </div>
              <h3 class="episode-card__title">${escapeHtml(ep.title)}</h3>
              <div class="episode-card__meta">
                <span>${escapeHtml(ep.source)}</span>
                <span>·</span>
                <span>${escapeHtml(ep.published_date)}</span>
                <span>·</span>
                <span>${escapeHtml(ep.reference_id)}</span>
              </div>
              <p class="episode-card__summary">${escapeHtml(ep.summary)}</p>
              <ul class="episode-card__highlights">
                ${(ep.highlights || []).map((h) => `<li>${escapeHtml(h)}</li>`).join("")}
              </ul>
            </div>
            <div class="episode-card__footer">
              <button type="button" class="btn btn--primary btn--sm js-play-episode" data-id="${escapeHtml(ep.id)}">
                ${isPlaying ? "Pause Episode" : isCurrent ? "Resume Episode" : "Play Episode"}
              </button>
              <a href="${escapeHtml(ep.audio_url)}" target="_blank" rel="noopener noreferrer" class="mp3-link" title="${escapeHtml(ep.filename)}">
                Direct .mp3 ↗
              </a>
            </div>
          </article>
        `;
      })
      .join("");
  }

  /* ========================================================================
     Audio Player Controller
     ======================================================================== */
  function selectAndPlayEpisode(episodeId) {
    const ep = episodes.find((item) => item.id === episodeId);
    if (!ep) return;

    if (currentEpisode && currentEpisode.id === ep.id) {
      if (el.audio.paused) {
        el.audio.play().catch(handleAudioPlayError);
      } else {
        el.audio.pause();
      }
      return;
    }

    currentEpisode = ep;
    el.playerError.hidden = true;
    el.playerError.textContent = "";

    el.playerRefId.textContent = `${ep.reference_id} · ${ep.source.toUpperCase()}`;
    el.playerTitle.textContent = ep.title;
    el.playerStatusPill.textContent = "LOADING";
    el.playerBar.classList.remove("is-idle");

    enablePlayerControls(true);
    el.scrubber.value = 0;
    el.currentTimeEl.textContent = "00:00";
    el.durationEl.textContent = ep.duration_sec ? formatTime(ep.duration_sec) : "--:--";

    el.audio.src = ep.audio_url;
    el.audio.playbackRate = parseFloat(el.rateSelect.value) || 1;
    el.audio.load();

    analytics.startSession(ep);
    el.audio.play().catch(handleAudioPlayError);
    renderEpisodes();
  }

  function enablePlayerControls(enabled) {
    [el.playPauseBtn, el.skipBackBtn, el.skipFwdBtn, el.scrubber, el.rateSelect, el.muteBtn, el.volumeSlider].forEach(
      (ctrl) => {
        ctrl.disabled = !enabled;
      }
    );
  }

  function handleAudioPlayError(err) {
    el.playerStatusPill.textContent = "ERROR";
    el.playerError.hidden = false;
    el.playerError.textContent = `Playback could not start (${err?.message || "network or stream error"}). Use the Direct .mp3 link to verify remote GitHub availability.`;
  }

  // Audio Element Listeners
  el.audio.addEventListener("loadedmetadata", () => {
    const dur = el.audio.duration;
    if (Number.isFinite(dur) && dur > 0 && currentEpisode) {
      el.durationEl.textContent = formatTime(dur);
      el.scrubber.max = dur;
      currentEpisode.duration_sec = round2(dur);
      durationCache[currentEpisode.id] = round2(dur);
      localStorage.setItem(STORAGE_KEYS.DURATIONS, JSON.stringify(durationCache));

      const cardDur = document.querySelector(`[data-duration-for="${CSS.escape(currentEpisode.id)}"]`);
      if (cardDur) cardDur.textContent = formatTime(dur);
    }
  });

  el.audio.addEventListener("timeupdate", () => {
    if (!Number.isFinite(el.audio.currentTime)) return;
    el.currentTimeEl.textContent = formatTime(el.audio.currentTime);
    if (!el.scrubber.matches(":active")) {
      el.scrubber.value = el.audio.currentTime;
    }
  });

  el.audio.addEventListener("play", () => {
    el.playPauseBtn.textContent = "Pause";
    el.playerStatusPill.textContent = "PLAYING";
    el.playerError.hidden = true;
    renderEpisodes();
  });

  el.audio.addEventListener("pause", () => {
    el.playPauseBtn.textContent = "Play";
    el.playerStatusPill.textContent = el.audio.ended ? "COMPLETED" : "PAUSED";
    renderEpisodes();
  });

  el.audio.addEventListener("ended", () => {
    el.playPauseBtn.textContent = "Replay";
    el.playerStatusPill.textContent = "COMPLETED";
    renderEpisodes();
  });

  el.audio.addEventListener("error", () => {
    const code = el.audio.error ? el.audio.error.code : "unknown";
    el.playerStatusPill.textContent = "LOAD FAILED";
    el.playerError.hidden = false;
    el.playerError.textContent = `Unable to load remote GitHub audio stream (MediaError code ${code}). The file may require direct download or be temporarily unavailable.`;
  });

  // Player UI Controls
  el.playPauseBtn.addEventListener("click", () => {
    if (!currentEpisode) return;
    if (el.audio.paused) {
      el.audio.play().catch(handleAudioPlayError);
    } else {
      el.audio.pause();
    }
  });

  el.skipBackBtn.addEventListener("click", () => {
    if (!currentEpisode) return;
    el.audio.currentTime = Math.max(0, (el.audio.currentTime || 0) - 15);
  });

  el.skipFwdBtn.addEventListener("click", () => {
    if (!currentEpisode) return;
    const dur = Number.isFinite(el.audio.duration) ? el.audio.duration : Infinity;
    el.audio.currentTime = Math.min(dur, (el.audio.currentTime || 0) + 15);
  });

  el.scrubber.addEventListener("input", () => {
    el.currentTimeEl.textContent = formatTime(parseFloat(el.scrubber.value) || 0);
  });

  el.scrubber.addEventListener("change", () => {
    if (!currentEpisode) return;
    el.audio.currentTime = parseFloat(el.scrubber.value) || 0;
  });

  el.rateSelect.addEventListener("change", () => {
    el.audio.playbackRate = parseFloat(el.rateSelect.value) || 1;
  });

  el.muteBtn.addEventListener("click", () => {
    el.audio.muted = !el.audio.muted;
    el.muteBtn.textContent = el.audio.muted ? "Muted" : "Vol";
  });

  el.volumeSlider.addEventListener("input", () => {
    el.audio.volume = parseFloat(el.volumeSlider.value);
    el.audio.muted = el.audio.volume === 0;
    el.muteBtn.textContent = el.audio.muted ? "Muted" : "Vol";
  });

  /* ========================================================================
     Analytics Drawer, Aggregation & Export
     ======================================================================== */
  function updateAnalyticsBadge() {
    el.analyticsSessionBadge.textContent = String(analytics.getAllSessions().length);
  }

  function aggregateEpisodeStats() {
    const sessions = analytics.getAllSessions();
    const byEp = {};

    episodes.forEach((ep) => {
      byEp[ep.id] = {
        episode_id: ep.id,
        title: ep.title,
        plays: 0,
        unique_sessions: 0,
        total_listened_sec: 0,
        completion_pcts: [],
        completed_count: 0,
        speed_counts: {},
        dropoff_offsets: []
      };
    });

    sessions.forEach((s) => {
      if (!byEp[s.episode_id]) {
        byEp[s.episode_id] = {
          episode_id: s.episode_id,
          title: s.episode_id,
          plays: 0,
          unique_sessions: 0,
          total_listened_sec: 0,
          completion_pcts: [],
          completed_count: 0,
          speed_counts: {},
          dropoff_offsets: []
        };
      }
      const row = byEp[s.episode_id];
      row.unique_sessions += 1;
      row.plays += s.play_count || 0;
      row.total_listened_sec += s.listened_sec || 0;
      if (s.completed) row.completed_count += 1;

      if (s.duration_sec > 0) {
        row.completion_pcts.push(Math.min(100, (s.max_offset_sec / s.duration_sec) * 100));
      }
      const spd = `${s.playback_speed || 1}x`;
      row.speed_counts[spd] = (row.speed_counts[spd] || 0) + 1;

      if (!s.completed && s.last_offset_sec > 0) {
        row.dropoff_offsets.push(s.last_offset_sec);
      }
    });

    return Object.values(byEp);
  }

  function renderAnalyticsModal() {
    const sessions = analytics.getAllSessions();
    const totalListened = sessions.reduce((acc, s) => acc + (s.listened_sec || 0), 0);
    const totalCompleted = sessions.filter((s) => s.completed).length;
    const totalSeeks = sessions.reduce((acc, s) => acc + (s.seek_count || 0), 0);

    el.analyticsKpis.innerHTML = `
      <div class="kpi-card">
        <div class="kpi-card__label">UNIQUE SESSIONS</div>
        <div class="kpi-card__value">${sessions.length}</div>
      </div>
      <div class="kpi-card">
        <div class="kpi-card__label">TOTAL LISTENED</div>
        <div class="kpi-card__value">${formatTime(totalListened)}</div>
      </div>
      <div class="kpi-card">
        <div class="kpi-card__label">COMPLETED (&ge;90%)</div>
        <div class="kpi-card__value">${totalCompleted}</div>
      </div>
      <div class="kpi-card">
        <div class="kpi-card__label">SEEK EVENTS</div>
        <div class="kpi-card__value">${totalSeeks}</div>
      </div>
    `;

    const stats = aggregateEpisodeStats();
    el.analyticsTableBody.innerHTML = stats
      .map((row) => {
        const avgComp = row.completion_pcts.length
          ? `${round2(row.completion_pcts.reduce((a, b) => a + b, 0) / row.completion_pcts.length)}%`
          : "—";
        const avgDrop = row.dropoff_offsets.length
          ? formatTime(row.dropoff_offsets.reduce((a, b) => a + b, 0) / row.dropoff_offsets.length)
          : "—";
        const speedDist = Object.entries(row.speed_counts)
          .map(([k, v]) => `${k}:${v}`)
          .join(", ") || "—";

        return `
          <tr>
            <td title="${escapeHtml(row.title)}">${escapeHtml(truncate(row.title, 34))}</td>
            <td class="mono">${row.plays}</td>
            <td class="mono">${row.unique_sessions}</td>
            <td class="mono">${formatTime(row.total_listened_sec)}</td>
            <td class="mono">${avgComp}</td>
            <td class="mono">${row.completed_count}</td>
            <td class="mono">${escapeHtml(speedDist)}</td>
            <td class="mono">${avgDrop}</td>
          </tr>
        `;
      })
      .join("");

    el.webhookUrlInput.value = analytics.webhookUrl;
    el.webhookStatus.textContent = analytics.webhookUrl
      ? `Active endpoint: ${analytics.webhookUrl}`
      : "No external webhook configured (local-only mode).";

    const recent = analytics.events.slice(0, 20);
    el.recentEventsLog.innerHTML = recent.length
      ? recent
          .map(
            (ev) =>
              `<div class="event-log__row">[${ev.timestamp.slice(11, 19)}] <strong>${ev.event_type}</strong> · ${ev.episode_id} · offset=${ev.offset_sec}s · listened=${ev.listened_sec}s · ${ev.playback_speed}x</div>`
          )
          .join("")
      : `<div class="event-log__row">No playback events recorded yet.</div>`;
  }

  function downloadFile(filename, content, mimeType) {
    const blob = new Blob([content], { type: mimeType });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
  }

  /* ========================================================================
     Event Wiring
     ======================================================================== */
  el.episodeList.addEventListener("click", (e) => {
    const btn = e.target.closest(".js-play-episode");
    if (!btn) return;
    selectAndPlayEpisode(btn.dataset.id);
  });

  el.searchInput.addEventListener("input", (e) => {
    searchQuery = e.target.value;
    renderEpisodes();
  });

  el.filterBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      el.filterBtns.forEach((b) => b.classList.remove("is-active"));
      btn.classList.add("is-active");
      activeCategory = btn.dataset.category;
      renderEpisodes();
    });
  });

  el.openAnalyticsBtn.addEventListener("click", () => {
    analytics.flushActiveListening();
    renderAnalyticsModal();
    el.analyticsModal.hidden = false;
  });

  el.closeAnalyticsBtn.addEventListener("click", () => {
    el.analyticsModal.hidden = true;
  });

  el.analyticsModal.addEventListener("click", (e) => {
    if (e.target === el.analyticsModal) {
      el.analyticsModal.hidden = true;
    }
  });

  el.saveWebhookBtn.addEventListener("click", () => {
    analytics.setWebhook(el.webhookUrlInput.value);
    renderAnalyticsModal();
  });

  el.exportJsonBtn.addEventListener("click", () => {
    const payload = {
      exported_at: new Date().toISOString(),
      publisher: "Royal Consultancy LLC (DBA earningsaudio)",
      sessions: analytics.getAllSessions(),
      events: analytics.events
    };
    downloadFile(`earningsaudio-telemetry-${Date.now()}.json`, JSON.stringify(payload, null, 2), "application/json");
  });

  el.exportCsvBtn.addEventListener("click", () => {
    const sessions = analytics.getAllSessions();
    const headers = [
      "session_id",
      "episode_id",
      "duration_sec",
      "listened_sec",
      "max_offset_sec",
      "last_offset_sec",
      "playback_speed",
      "completed",
      "play_count",
      "seek_count",
      "skip_back_count",
      "skip_forward_count",
      "started_at",
      "updated_at"
    ];
    const rows = sessions.map((s) => headers.map((h) => JSON.stringify(s[h] ?? "")).join(","));
    const csv = [headers.join(","), ...rows].join("\n");
    downloadFile(`earningsaudio-sessions-${Date.now()}.csv`, csv, "text/csv;charset=utf-8");
  });

  el.clearAnalyticsBtn.addEventListener("click", () => {
    if (window.confirm("Clear all locally stored playback sessions and events from this browser?")) {
      analytics.clearAll();
    }
  });

  el.telemetryConsentToggle.checked = analytics.consentEnabled;
  el.telemetryConsentToggle.addEventListener("change", (e) => {
    analytics.setConsent(e.target.checked);
  });

  /* ========================================================================
     Utilities
     ======================================================================== */
  function loadJSON(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch (_) {
      return fallback;
    }
  }

  function round2(num) {
    return Math.round((Number(num) || 0) * 100) / 100;
  }

  function formatTime(totalSec) {
    if (!Number.isFinite(totalSec) || totalSec < 0) return "00:00";
    const s = Math.floor(totalSec);
    const hrs = Math.floor(s / 3600);
    const mins = Math.floor((s % 3600) / 60);
    const secs = s % 60;
    const pad = (n) => String(n).padStart(2, "0");
    return hrs > 0 ? `${hrs}:${pad(mins)}:${pad(secs)}` : `${pad(mins)}:${pad(secs)}`;
  }

  function truncate(str, max) {
    return str.length > max ? `${str.slice(0, max - 1)}…` : str;
  }

  function escapeHtml(str) {
    return String(str ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  // Initialize
  loadEpisodes();
})();
