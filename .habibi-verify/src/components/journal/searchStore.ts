"use client";
// Tiny shared store so the search box in the hero can filter the grid further down the page.
import { useSyncExternalStore } from "react";

let query = "";
const subs = new Set<() => void>();

export const setQuery = (q: string) => {
  query = q;
  subs.forEach((f) => f());
};
const subscribe = (f: () => void) => {
  subs.add(f);
  return () => subs.delete(f);
};
export const useQuery = () => useSyncExternalStore(subscribe, () => query, () => "");
