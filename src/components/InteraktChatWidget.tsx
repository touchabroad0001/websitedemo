"use client";

import { useEffect } from "react";

interface KiwiFunction {
  (...args: unknown[]): void;
  q?: unknown[];
  l?: number;
  init?: (tokenOrEmpty: string, widgetId: string, options: Record<string, unknown>) => void;
  open?: () => void;
  openWidget?: () => void;
  show?: () => void;
}

declare global {
  interface Window {
    KiwiObject?: string;
    kiwi?: KiwiFunction;
    __kiwiInitialized?: boolean;
    __kiwiAutoOpened?: boolean;
  }
}

const KIWI_WIDGET_TOKEN = "SwiVHdXkrFHpTj11r4ThKzpD07hsXXOa";
const KIWI_SDK_BASE = "https://app.interakt.ai/kiwi-sdk/kiwi-sdk-17-prod-min.js";
const AUTO_OPEN_DELAY_MS = 3000;

/**
 * Triggers a click on the launcher button inside the same-origin Interakt iframe
 * if the widget is currently collapsed.
 */
function openKiwiWidgetIfCollapsed(): boolean {
  if (typeof document === "undefined" || window.__kiwiAutoOpened) return true;

  const iframe = document.getElementById("kiwi-big-iframe-wrapper") as HTMLIFrameElement | null;
  if (!iframe) return false;

  const rect = iframe.getBoundingClientRect();
  if (rect.width === 0 || rect.height === 0) return false;

  // Already expanded by the user — mark handled without toggling closed
  if (rect.height >= 140) {
    window.__kiwiAutoOpened = true;
    return true;
  }

  try {
    const doc = iframe.contentDocument || iframe.contentWindow?.document;
    if (!doc || !doc.body) return false;

    const launcher =
      doc.querySelector<HTMLElement>(
        'button, [role="button"], a, [class*="btn"], [class*="button"], [class*="chat"]'
      ) || (doc.body.firstElementChild as HTMLElement | null);

    if (!launcher) return false;

    launcher.click();
    window.__kiwiAutoOpened = true;
    return true;
  } catch {
    if (typeof window.kiwi?.openWidget === "function") {
      window.kiwi.openWidget();
      window.__kiwiAutoOpened = true;
      return true;
    }
    if (typeof window.kiwi?.open === "function") {
      window.kiwi.open();
      window.__kiwiAutoOpened = true;
      return true;
    }
    return false;
  }
}

/**
 * Loads, initializes, and auto-opens the Interakt Kiwi WhatsApp chat widget after 3 seconds.
 */
export function InteraktChatWidget() {
  useEffect(() => {
    if (typeof window === "undefined") return;

    let openTimer: number | undefined;
    let pollTimer: number | undefined;

    const scheduleAutoOpen = () => {
      if (window.__kiwiAutoOpened || openTimer !== undefined) return;
      openTimer = window.setTimeout(() => {
        if (openKiwiWidgetIfCollapsed()) return;

        // If the external SDK is still mounting the iframe DOM, poll briefly
        let attempts = 0;
        pollTimer = window.setInterval(() => {
          attempts += 1;
          if (openKiwiWidgetIfCollapsed() || attempts >= 20) {
            if (pollTimer !== undefined) window.clearInterval(pollTimer);
          }
        }, 250);
      }, AUTO_OPEN_DELAY_MS);
    };

    const tryInit = () => {
      if (!window.__kiwiInitialized && typeof window.kiwi?.init === "function") {
        window.__kiwiInitialized = true;
        window.kiwi.init("", KIWI_WIDGET_TOKEN, {});
      }
      if (window.__kiwiInitialized) {
        scheduleAutoOpen();
      }
    };

    if (!window.kiwi) {
      window.KiwiObject = "kiwi";
      const kiwiFn: KiwiFunction = function (...args: unknown[]) {
        (kiwiFn.q = kiwiFn.q || []).push(args);
      };
      kiwiFn.l = Number(new Date());
      window.kiwi = kiwiFn;

      const scriptEl = document.createElement("script");
      scriptEl.async = true;
      scriptEl.src = `${KIWI_SDK_BASE}?v=${Date.now()}`;
      scriptEl.addEventListener("load", tryInit, { once: true });

      const firstScript = document.getElementsByTagName("script")[0];
      if (firstScript?.parentNode) {
        firstScript.parentNode.insertBefore(scriptEl, firstScript);
      } else {
        document.head.appendChild(scriptEl);
      }
    }

    if (document.readyState === "complete") {
      tryInit();
    } else {
      window.addEventListener("load", tryInit, { once: true });
    }

    return () => {
      window.removeEventListener("load", tryInit);
      if (openTimer !== undefined) window.clearTimeout(openTimer);
      if (pollTimer !== undefined) window.clearInterval(pollTimer);
    };
  }, []);

  return null;
}
