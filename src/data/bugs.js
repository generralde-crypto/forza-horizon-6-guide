export const bugs = [
  {
    id: 'shader-cache-crash',
    title: 'PC Crash on First Launch (Shader Compilation)',
    severity: 'high',
    status: 'workaround',
    platforms: ['PC (Steam)', 'PC (Microsoft Store)'],
    description:
      'Some players experience crashes or long freezes during initial shader compilation, especially on older GPUs or when the cache folder is corrupted.',
    workaround: [
      'Let the first shader compilation complete without force-closing — it can take 10–20 minutes.',
      'Update GPU drivers to the latest version from NVIDIA, AMD, or Intel.',
      'Delete the local shader cache folder and relaunch the game to rebuild.',
      'Lower texture settings for the first session, then restore after cache is built.',
    ],
    patchNotes: 'Playground Games acknowledged the issue in the Day-One patch notes. A dedicated hotfix is expected in patch 1.1.',
  },
  {
    id: 'convoy-desync',
    title: 'Convoy Desync in Multiplayer',
    severity: 'medium',
    status: 'investigating',
    platforms: ['All platforms'],
    description:
      'Players in convoys occasionally see desynced positions, ghost collisions, or failed event launches when the host has high latency.',
    workaround: [
      'Recreate the convoy with the most stable connection as host.',
      'Disable cross-play temporarily if your party is same-platform only.',
      'Avoid starting EventLab routes until all members show as fully loaded.',
      'Use wired Ethernet instead of Wi-Fi for the host player.',
    ],
    patchNotes: 'Listed as a known issue on the official FH6 FAQ. Server-side improvements rolling out weekly.',
  },
  {
    id: 'photo-mode-freeze',
    title: 'Photo Mode Soft-Lock Near Water',
    severity: 'low',
    status: 'workaround',
    platforms: ['Xbox Series X|S', 'PC'],
    description:
      'Entering Photo Mode near certain waterfront areas in Tokyo City can cause a temporary UI freeze lasting 5–10 seconds.',
    workaround: [
      'Wait for the freeze to resolve — do not force-quit during the pause.',
      'Move slightly inland before opening Photo Mode in Tokyo City.',
      'Toggle Photo Mode off and on if the UI remains unresponsive after 15 seconds.',
    ],
    patchNotes: 'Not game-breaking. Fix targeted for the next minor patch.',
  },
  {
    id: 'wheel-fFB',
    title: 'Reduced Force Feedback on Select Wheels',
    severity: 'medium',
    status: 'workaround',
    platforms: ['PC'],
    description:
      'Logitech G923, Thrustmaster T248, and some Fanatec wheels report weaker FFB than in FH5 until custom profiles are applied.',
    workaround: [
      'Download the latest wheel driver package from the manufacturer website.',
      'In FH6 settings, set Force Feedback to 80–100 and disable auto-reduction.',
      'Check community wheel profiles on the Forza forums for per-device XML tweaks.',
      'Use in-game deadzone calibration before racing online.',
    ],
    patchNotes: 'Official wheel profile updates planned. FH5 profiles partially carry over but may need manual adjustment.',
  },
  {
    id: 'treasure-car-not-triggering',
    title: 'Treasure Car Clue Not Triggering',
    severity: 'low',
    status: 'workaround',
    platforms: ['All platforms'],
    description:
      'Some players report that driving near a Treasure Car location does not trigger the radio clue from Mei, preventing the entry from appearing in the Cars menu.',
    workaround: [
      'Drive the entire region road network to raise exploration percentage above 10%.',
      'Complete at least one story mission in the region before hunting Treasure Cars.',
      'Switch to a different car class and re-approach the location from a new direction.',
      'Fast travel to the nearest road node and drive the final 200 meters manually.',
    ],
    patchNotes: 'Community-confirmed fix. Official trigger-radius adjustment under review.',
  },
  {
    id: 'game-pass-delay',
    title: 'Game Pass Edition Not Appearing on Release Day',
    severity: 'medium',
    status: 'fixed',
    platforms: ['Xbox Game Pass', 'PC Game Pass'],
    description:
      'Some Game Pass subscribers could not see FH6 in the catalog for several hours after the May 19 global launch due to store propagation delays.',
    workaround: [
      'Search "Forza Horizon 6" directly in the store instead of browsing the Game Pass tab.',
      'Restart the Xbox app or console after the scheduled launch window.',
      'Clear Microsoft Store cache on PC: wsreset.exe in Run dialog.',
    ],
    patchNotes: 'Resolved within 6 hours of launch. No longer affects new subscribers.',
  },
  {
    id: 'hdr-overexposure',
    title: 'HDR Overexposure on OLED TVs',
    severity: 'low',
    status: 'workaround',
    platforms: ['Xbox Series X|S', 'PS5'],
    description:
      'HDR calibration can appear overexposed on some LG and Samsung OLED panels, washing out neon areas in Tokyo City at night.',
    workaround: [
      'Run the in-game HDR calibration in Settings → Video before playing.',
      'Lower peak brightness to 800–1,000 nits in the calibration slider.',
      'If issues persist, switch to SDR with brightness at 70% as a temporary fix.',
    ],
    patchNotes: 'Display-specific issue. Additional HDR presets expected in a future graphics update.',
  },
]

export const severityLabels = {
  high: { label: 'High', className: 'bg-red-100 text-red-800' },
  medium: { label: 'Medium', className: 'bg-amber-100 text-amber-800' },
  low: { label: 'Low', className: 'bg-slate-100 text-slate-700' },
}

export const statusLabels = {
  fixed: { label: 'Fixed', className: 'bg-green-100 text-green-800' },
  workaround: { label: 'Workaround', className: 'bg-blue-100 text-blue-800' },
  investigating: { label: 'Investigating', className: 'bg-purple-100 text-purple-800' },
}
