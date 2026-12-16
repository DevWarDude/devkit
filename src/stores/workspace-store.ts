"use client";

import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";

import { tools } from "@/config/tools";

type WorkspacePreferences = {
  favoriteIds: string[];
  recentIds: string[];
  sidebarCollapsed: boolean;
};

type WorkspaceStore = WorkspacePreferences & {
  toggleFavorite: (toolId: string) => void;
  recordVisit: (toolId: string) => void;
  toggleSidebar: () => void;
  clearRecent: () => void;
};

const MAX_RECENT_TOOLS = 6;

const availableToolIds = new Set(
  tools.filter((tool) => tool.href).map((tool) => tool.id),
);

function sanitizeIds(value: unknown): string[] {
  if (!Array.isArray(value)) {
    return [];
  }

  return [
    ...new Set(
      value.filter(
        (id): id is string =>
          typeof id === "string" && availableToolIds.has(id),
      ),
    ),
  ];
}

export const useWorkspaceStore = create<WorkspaceStore>()(
  persist(
    (set) => ({
      favoriteIds: [],
      recentIds: [],
      sidebarCollapsed: false,

      toggleFavorite: (toolId) => {
        if (!availableToolIds.has(toolId)) return;

        set((state) => ({
          favoriteIds: state.favoriteIds.includes(toolId)
            ? state.favoriteIds.filter((id) => id !== toolId)
            : [...state.favoriteIds, toolId],
        }));
      },

      recordVisit: (toolId) => {
        if (!availableToolIds.has(toolId)) return;

        set((state) => ({
          recentIds: [
            toolId,
            ...state.recentIds.filter((id) => id !== toolId),
          ].slice(0, MAX_RECENT_TOOLS),
        }));
      },

      toggleSidebar: () =>
        set((state) => ({
          sidebarCollapsed: !state.sidebarCollapsed,
        })),

      clearRecent: () => set({ recentIds: [] }),
    }),
    {
      name: "devkit-workspace",
      version: 1,

      storage: createJSONStorage(() => ({
        getItem: (name) => {
          try {
            return localStorage.getItem(name);
          } catch {
            return null;
          }
        },

        setItem: (name, value) => {
          try {
            localStorage.setItem(name, value);
          } catch {
            // Keep the workspace usable without storage.
          }
        },

        removeItem: (name) => {
          try {
            localStorage.removeItem(name);
          } catch {
            // Storage may be unavailable.
          }
        },
      })),

      skipHydration: true,

      partialize: (state) => ({
        favoriteIds: state.favoriteIds,
        recentIds: state.recentIds,
        sidebarCollapsed: state.sidebarCollapsed,
      }),

      merge: (persistedState, currentState) => {
        if (!persistedState || typeof persistedState !== "object") {
          return currentState;
        }

        const saved = persistedState as Partial<WorkspacePreferences>;

        return {
          ...currentState,

          favoriteIds: sanitizeIds(saved.favoriteIds),

          recentIds: sanitizeIds(saved.recentIds).slice(0, MAX_RECENT_TOOLS),

          sidebarCollapsed:
            typeof saved.sidebarCollapsed === "boolean"
              ? saved.sidebarCollapsed
              : false,
        };
      },
    },
  ),
);
