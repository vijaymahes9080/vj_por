'use client';

import { create } from 'zustand';

export type LabZoneId =
  | 'identity'
  | 'identity-card'
  | 'capabilities'
  | 'projects'
  | 'journey'
  | 'contact';

interface LabState {
  activeZone: LabZoneId;
  scene3DEnabled: boolean;
  liteMode: boolean;
  reducedMotion: boolean;
  highContrast: boolean;
  soundEnabled: boolean;
  terminalOpen: boolean;
  activeProjectSlug: string | null;
  activeSkillCode: string | null;
  activeMetricId: string | null;
  scrollProgress: number;

  setActiveZone: (zone: LabZoneId) => void;
  setScrollProgress: (progress: number) => void;
  toggle3D: () => void;
  set3DEnabled: (enabled: boolean) => void;
  toggleLiteMode: () => void;
  toggleReducedMotion: () => void;
  toggleHighContrast: () => void;
  toggleSound: () => void;
  setTerminalOpen: (open: boolean) => void;
  openProject: (slug: string | null) => void;
  setActiveSkillCode: (code: string | null) => void;
  setActiveMetricId: (id: string | null) => void;
}

export const useLabStore = create<LabState>((set) => ({
  activeZone: 'identity',
  scene3DEnabled: true,
  liteMode: false,
  reducedMotion: false,
  highContrast: false,
  soundEnabled: false,
  terminalOpen: false,
  activeProjectSlug: null,
  activeSkillCode: null,
  activeMetricId: null,
  scrollProgress: 0,

  setActiveZone: (activeZone) => set({ activeZone }),
  setScrollProgress: (scrollProgress) => set({ scrollProgress }),
  toggle3D: () => set((s) => ({ scene3DEnabled: !s.scene3DEnabled })),
  set3DEnabled: (scene3DEnabled) => set({ scene3DEnabled }),
  toggleLiteMode: () => set((s) => ({ liteMode: !s.liteMode })),
  toggleReducedMotion: () =>
    set((s) => {
      const next = !s.reducedMotion;
      if (typeof document !== 'undefined') {
        document.documentElement.classList.toggle('reduced-motion', next);
      }
      return { reducedMotion: next };
    }),
  toggleHighContrast: () =>
    set((s) => {
      const next = !s.highContrast;
      if (typeof document !== 'undefined') {
        document.documentElement.classList.toggle('high-contrast', next);
      }
      return { highContrast: next };
    }),
  toggleSound: () => set((s) => ({ soundEnabled: !s.soundEnabled })),
  setTerminalOpen: (terminalOpen) => set({ terminalOpen }),
  openProject: (activeProjectSlug) => set({ activeProjectSlug }),
  setActiveSkillCode: (activeSkillCode) => set({ activeSkillCode }),
  setActiveMetricId: (activeMetricId) => set({ activeMetricId }),
}));
