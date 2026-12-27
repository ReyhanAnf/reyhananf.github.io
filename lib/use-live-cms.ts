"use client";

import { useEffect, useState } from "react";
import {
  CMS_API_BASE,
  type LivePortfolioPayload,
  type LiveSkillsPayload,
} from "./cms-shared";

const FETCH_TIMEOUT_MS = 6000;
const DEDUPE_TTL_MS = 10000;

let portfolioCache: { at: number; promise: Promise<LivePortfolioPayload | null> } | null = null;
let skillsCache: { at: number; promise: Promise<LiveSkillsPayload | null> } | null = null;

async function fetchJsonWithTimeout<T>(url: string): Promise<T | null> {
  const controller = new AbortController();
  const timer = window.setTimeout(() => controller.abort(), FETCH_TIMEOUT_MS);
  try {
    const res = await fetch(url, {
      cache: "no-store",
      signal: controller.signal,
    });
    if (!res.ok) return null;
    return (await res.json()) as T;
  } catch {
    return null;
  } finally {
    window.clearTimeout(timer);
  }
}

export function fetchLivePortfolio(): Promise<LivePortfolioPayload | null> {
  const now = Date.now();
  if (portfolioCache && now - portfolioCache.at < DEDUPE_TTL_MS) {
    return portfolioCache.promise;
  }
  const promise = fetchJsonWithTimeout<LivePortfolioPayload>(
    `${CMS_API_BASE}/api/v1/portfolio`
  ).then((data) => {
    if (!data || typeof data !== "object") return null;
    return data;
  });
  portfolioCache = { at: now, promise };
  return promise;
}

export function fetchLiveSkills(): Promise<LiveSkillsPayload | null> {
  const now = Date.now();
  if (skillsCache && now - skillsCache.at < DEDUPE_TTL_MS) {
    return skillsCache.promise;
  }
  const promise = fetchJsonWithTimeout<LiveSkillsPayload>(
    `${CMS_API_BASE}/api/v1/skills/registry.json`
  ).then((data) => {
    if (!data || typeof data !== "object" || !Array.isArray(data.skills)) return null;
    return data;
  });
  skillsCache = { at: now, promise };
  return promise;
}

export function useLivePortfolio() {
  const [data, setData] = useState<LivePortfolioPayload | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;
    fetchLivePortfolio().then((payload) => {
      if (!active) return;
      if (payload) setData(payload);
      setLoading(false);
    });
    return () => {
      active = false;
    };
  }, []);

  return { live: data, loading };
}

export function useLiveSkills() {
  const [data, setData] = useState<LiveSkillsPayload | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;
    fetchLiveSkills().then((payload) => {
      if (!active) return;
      if (payload) setData(payload);
      setLoading(false);
    });
    return () => {
      active = false;
    };
  }, []);

  return { live: data, loading };
}
