"""Ghost Hunter scanner powered by Playwright + axe-core.

Supports:
- scan_bundled_bank(variant): scans fixtures/haunted_bank/index.html?variant=...
- scan_public_url(url): scan-only public URL check guarded by agent.api.url_guard.check_url.
  Never clicks, types, logs in, or stores raw page content.
"""
from __future__ import annotations

import threading
from functools import partial
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from typing import Literal

from playwright.sync_api import sync_playwright

from agent.api.url_guard import MAX_SECONDS, check_url
from agent.keyboard_agent.runner import _executable_path, _launch_args

REPO_ROOT = Path(__file__).resolve().parents[2]
AXE_SCRIPT_PATH = REPO_ROOT / "dashboard" / "node_modules" / "axe-core" / "axe.min.js"
BUNDLED_AXE_SCRIPT_PATH = Path(__file__).resolve().parent / "axe.min.js"
FIXTURE_ROOT = REPO_ROOT / "fixtures" / "haunted_bank"
WCAG_TAGS = ["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"]


def _axe_source() -> str:
    for candidate in (AXE_SCRIPT_PATH, BUNDLED_AXE_SCRIPT_PATH):
        if candidate.is_file():
            return candidate.read_text(encoding="utf-8")
    raise RuntimeError(f"axe-core script not found at {AXE_SCRIPT_PATH} or {BUNDLED_AXE_SCRIPT_PATH}")


def _serve_bank_once(variant: str):
    class QuietHandler(SimpleHTTPRequestHandler):
        def log_message(self, format, *args) -> None:  # noqa: A002
            return

    handler = partial(QuietHandler, directory=str(FIXTURE_ROOT))
    server = ThreadingHTTPServer(("127.0.0.1", 0), handler)
    thread = threading.Thread(target=server.serve_forever, daemon=True)
    thread.start()
    url = f"http://127.0.0.1:{server.server_address[1]}/index.html?variant={variant}"
    return server, url


def _format_violations(violations: list[dict]) -> list[dict]:
    findings: list[dict] = []
    for v in violations:
        for node in v.get("nodes") or [{}]:
            targets = node.get("target") or []
            findings.append({
                "rule": v.get("id"),
                "impact": v.get("impact"),
                "description": v.get("description"),
                "help": v.get("help"),
                "element": targets[0] if targets else None,
                "failure_summary": node.get("failureSummary"),
            })
    return findings


def _probe_hidden_barriers(page) -> list[dict]:
    """Read-only checks on the live DOM for barriers static axe-core rules miss."""
    raw = page.evaluate(
        """() => {
            const findings = [];
            const seen = new Set();

            function selectorFor(el) {
                if (el.id) return '#' + el.id;
                const tag = el.tagName.toLowerCase();
                const cls = typeof el.className === 'string'
                    ? el.className.trim().split(/\\s+/).filter(Boolean).slice(0, 2).join('.')
                    : '';
                return cls ? tag + '.' + cls : tag;
            }

            function isVisible(el) {
                const style = getComputedStyle(el);
                if (style.display === 'none' || style.visibility === 'hidden' || style.opacity === '0') return false;
                const rect = el.getBoundingClientRect();
                return rect.width > 0 && rect.height > 0;
            }

            const NATIVE_INTERACTIVE = new Set(['A', 'BUTTON', 'INPUT', 'SELECT', 'TEXTAREA', 'SUMMARY']);
            for (const el of document.querySelectorAll('[onclick], [role="button"], [role="link"], div, span')) {
                if (findings.length >= 15) break;
                if (NATIVE_INTERACTIVE.has(el.tagName)) continue;
                if (el.tagName === 'DIV' || el.tagName === 'SPAN') {
                    const hasClick = el.hasAttribute('onclick') || el.getAttribute('role') === 'button' || getComputedStyle(el).cursor === 'pointer';
                    if (!hasClick) continue;
                }
                if (el.closest('a[href], button, label, [tabindex]')) continue;
                const tabAttr = el.getAttribute('tabindex');
                if (tabAttr !== null && Number(tabAttr) >= 0) continue;
                if (!isVisible(el)) continue;
                const sel = selectorFor(el);
                if (seen.has('kb:' + sel)) continue;
                seen.add('kb:' + sel);
                findings.push({
                    rule: 'hidden-keyboard-target',
                    impact: 'critical',
                    description: 'Clickable non-native control is missing keyboard focusability (tabindex / semantic button role).',
                    help: 'Use a native <button type="button"> or <a href> so keyboard Tab and Enter can reach and activate this control.',
                    element: sel,
                    failure_summary: 'Skipped in keyboard Tab order; axe-core does not verify keyboard reachability of onclick/pointer elements.'
                });
            }

            const prevActive = document.activeElement;
            const focusCandidates = Array.from(
                document.querySelectorAll('a[href], button, input:not([type="hidden"]), select, textarea, [tabindex]')
            ).filter((el) => !el.disabled && el.tabIndex >= 0 && isVisible(el)).slice(0, 20);

            for (const el of focusCandidates) {
                const before = getComputedStyle(el);
                const snapBefore = {
                    outlineStyle: before.outlineStyle,
                    outlineWidth: before.outlineWidth,
                    boxShadow: before.boxShadow,
                    borderColor: before.borderColor,
                    bg: before.backgroundColor
                };
                try {
                    el.focus({ preventScroll: true });
                } catch (_) {
                    continue;
                }
                if (document.activeElement !== el) continue;
                const after = getComputedStyle(el);
                const hasOutline = after.outlineStyle !== 'none' && after.outlineWidth !== '0px';
                const visualChanged = hasOutline
                    || after.boxShadow !== snapBefore.boxShadow
                    || after.borderColor !== snapBefore.borderColor
                    || after.backgroundColor !== snapBefore.bg;
                if (!visualChanged) {
                    const sel = selectorFor(el);
                    if (!seen.has('focus:' + sel)) {
                        seen.add('focus:' + sel);
                        findings.push({
                            rule: 'hidden-focus-indicator',
                            impact: 'serious',
                            description: 'Interactive control has no visible focus indicator when navigated via keyboard Tab.',
                            help: 'Restore a high-contrast :focus-visible outline or ring (WCAG 2.4.7) instead of suppressing outline.',
                            element: sel,
                            failure_summary: 'outline-style/box-shadow/border did not change on focus; axe-core does not evaluate focus styling.'
                        });
                    }
                }
            }
            if (prevActive && typeof prevActive.focus === 'function') {
                try { prevActive.focus({ preventScroll: true }); } catch (_) {}
            } else if (document.activeElement && typeof document.activeElement.blur === 'function') {
                try { document.activeElement.blur(); } catch (_) {}
            }

            const errorContainers = Array.from(
                document.querySelectorAll('[id*="error"], [class*="error"], [data-testid*="error"]')
            ).filter((el) => !el.hidden && !el.closest('[hidden]'));

            for (const errEl of errorContainers.slice(0, 10)) {
                const isLive = errEl.getAttribute('role') === 'alert'
                    || errEl.getAttribute('role') === 'status'
                    || Boolean(errEl.getAttribute('aria-live'))
                    || errEl.closest('[role="alert"], [aria-live]') !== null
                    || errEl.querySelector('[role="alert"], [aria-live]') !== null;
                if (!isLive) {
                    const sel = selectorFor(errEl);
                    if (!seen.has('status:' + sel)) {
                        seen.add('status:' + sel);
                        findings.push({
                            rule: 'hidden-status-announcement',
                            impact: 'moderate',
                            description: 'Status or error feedback container lacks role="alert" or aria-live for assistive technology.',
                            help: 'Add role="alert" or aria-live="polite" and link field errors with aria-invalid and aria-describedby.',
                            element: sel,
                            failure_summary: 'Error container has no role="alert", role="status", or aria-live.'
                        });
                    }
                }
            }

            if (errorContainers.length === 0) {
                for (const form of Array.from(document.querySelectorAll('form')).slice(0, 5)) {
                    if (!isVisible(form)) continue;
                    const hasInputs = form.querySelector('input:not([type="hidden"]), select, textarea') !== null;
                    if (!hasInputs) continue;
                    const hasVisibleLive = Array.from(
                        form.querySelectorAll('[role="alert"], [role="status"], [aria-live]')
                    ).some((el) => !el.hidden && !el.closest('[hidden]'));
                    if (!hasVisibleLive) {
                        const sel = selectorFor(form);
                        if (!seen.has('status:' + sel)) {
                            seen.add('status:' + sel);
                            findings.push({
                                rule: 'hidden-status-announcement',
                                impact: 'moderate',
                                description: 'Form status or validation area lacks an ARIA live region (role="alert" or aria-live).',
                                help: 'Add role="alert" (or aria-live="polite") and link errors via aria-describedby so screen readers announce feedback.',
                                element: sel,
                                failure_summary: 'No active [role="alert"], [role="status"], or [aria-live] region detected in form.'
                            });
                        }
                    }
                }
            }
            return findings;
        }"""
    )
    return raw or []


def _run_axe_on_url(target_url: str) -> tuple[list[dict], list[dict]]:
    axe_js = _axe_source()
    with sync_playwright() as p:
        browser = p.chromium.launch(
            executable_path=_executable_path(),
            headless=True,
            args=_launch_args(),
        )
        context = browser.new_context()
        page = context.new_page()
        page.set_default_timeout(MAX_SECONDS * 1000)
        page.goto(target_url, wait_until="domcontentloaded")
        page.wait_for_timeout(150)
        page.add_script_tag(content=axe_js)
        raw = page.evaluate(
            """async (tags) => {
                const res = await window.axe.run(document, {
                    runOnly: { type: 'tag', values: tags },
                    resultTypes: ['violations']
                });
                return res.violations;
            }""",
            WCAG_TAGS,
        )
        hidden_findings = _probe_hidden_barriers(page)
        context.close()
        browser.close()
    return _format_violations(raw or []), hidden_findings


def scan_bundled_bank(variant: Literal["broken", "fixed"] = "broken") -> dict:
    """Run axe-core and read-only hidden barrier probes against the bundled Haunted Bank fixture cleanly."""
    v = "fixed" if variant == "fixed" else "broken"
    server, url = _serve_bank_once(v)
    try:
        findings, hidden_findings = _run_axe_on_url(url)
    finally:
        server.shutdown()
        server.server_close()
    return {
        "target": f"fixtures/haunted_bank/index.html?variant={v}",
        "findings": findings,
        "count": len(findings),
        "hidden_findings": hidden_findings,
        "hidden_count": len(hidden_findings),
    }


def scan_public_url(url: str) -> dict:
    """Validate URL through url_guard.check_url, then perform read-only axe-core and hidden-barrier scan."""
    resolved = check_url(url)
    findings, hidden_findings = _run_axe_on_url(resolved.url)
    return {
        "target": resolved.url,
        "findings": findings,
        "count": len(findings),
        "hidden_findings": hidden_findings,
        "hidden_count": len(hidden_findings),
    }
