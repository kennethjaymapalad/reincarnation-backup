import { ArchivalLog, MemoryFile, StoryNode } from "./types";

export const initialLogs: ArchivalLog[] = [
  {
    id: "log_1",
    timestamp: "2026-06-14 21:00:15",
    title: "Technokinesis Sync (Base Phase)",
    category: "SYSTEM",
    content: "Hardware-bound telemetry establishes secure signal pathways. Resonation checks return positive values at 100% sync. Base core initialized.",
    checksum: "0x88AF39E2",
    encrypted: false
  },
  {
    id: "log_2",
    timestamp: "2026-06-14 18:42:01",
    title: "First Reincarnation Pulse Simulation",
    category: "TRANSMISSION",
    content: "Initiated a cross-platform signal resonance to measure cellular memory retention. Synaptic pathways mirrored successfully in sandbox node #4.",
    checksum: "0x91BD4A11",
    encrypted: false
  },
  {
    id: "log_3",
    timestamp: "2026-06-13 11:23:59",
    title: "Death-Backup Routine Set",
    category: "SECURITY",
    content: "Encrypted archiving triggers completed. Daily backups of active neural configurations linked and written to deep redundancy array blocks.",
    checksum: "0x2C4F7720",
    encrypted: true
  },
  {
    id: "log_4",
    timestamp: "2026-06-12 04:12:35",
    title: "Mental Archival Mapping Completed",
    category: "MEMORY",
    content: "High-density cognitive scanning of foundational memory elements completed. Preserved in legacy format index F72-KJM-PORTAL.",
    checksum: "0xFA9E0010",
    encrypted: false
  }
];

export const initialMemoryFiles: MemoryFile[] = [
  {
    id: "m_1",
    name: "mental_cartography_01.dat",
    size: "4.2 MB",
    hash: "SHA256:d8ae3...9e",
    type: "Neural Grid",
    content: "Full 3D spatial recording of early sandbox childhood experiences. Core visual: clear water flowing near rocks, sound of autumn rustling leaves, sense of quiet determination.",
    uploadedAt: "2026-06-11 12:44"
  },
  {
    id: "m_2",
    name: "philosophical_coordinates.json",
    size: "158 KB",
    hash: "SHA256:4fe1b...21",
    type: "Document",
    content: "Key principles of Technokinesis: 1. Matter and information possess identical mathematical properties. 2. Memory is an architectural construct that outlasts temporary hardware. 3. Active presence is maintained by distributed observation across digital nodes.",
    uploadedAt: "2026-06-13 09:12"
  },
  {
    id: "m_3",
    name: "biometric_signature_d04.log",
    size: "1.8 MB",
    hash: "SHA256:0a417...ff",
    type: "Biometrics",
    content: "Heart rate, synaptic firing speeds, and baseline thermal radiation waves mapped during active flow states. Re-synthesis patterns are recorded for hardware reincarnation triggers.",
    uploadedAt: "2026-06-14 02:30"
  },
  {
    id: "m_4",
    name: "legacy_childhood_backups.wav",
    size: "24.5 MB",
    hash: "SHA256:889ee...c4",
    type: "Audio Log",
    content: "Recorded voice log describing key moments of insight: 'When electricity passes through silicon, it creates a rhythm. If we learn to touch that rhythm, we are never truly gone.'",
    uploadedAt: "2026-06-10 15:55"
  }
];

export const storyFlow: Record<string, StoryNode> = {
  start: {
    id: "start",
    title: "System Initialization — The Portal Opens",
    text: "The screen vibrates as deep emerald-tinted cybernetic prompts render before you. You have accessed the Kenneth Jay Mapalad Portal—a commemorative system built to preserve memories and simulate legacy digital existence. The core matrix status is flashing: 100% Sync. \n\nHow do you wish to interact with the technokinetic legacy archives?",
    choices: [
      { text: "Simulate Neural Sync Phase", nextNodeId: "neural_sync" },
      { text: "Search Legacy Archival Vault", nextNodeId: "vault_search" },
      { text: "Examine Technokinesis Principles", nextNodeId: "principles" }
    ]
  },
  neural_sync: {
    id: "neural_sync",
    title: "Phase I: Synaptic Signal Mapping",
    text: "A low hum echoes from your audio drivers as the interface aligns. The Technokinesis module begins simulating a bridge between living thoughts and physical storage devices. Files are distributed, and memory blocks flicker: \n\n'Consciousness is a persistent frequency. It can reside in silicon, carbon, or electromagnetism.'\n\nHow do you stabilize the bridge connection?",
    choices: [
      { text: "Activate Hardware Redundancy Array", nextNodeId: "stabilize_hardware" },
      { text: "Inject Historical Memory Capsules", nextNodeId: "inject_memories" },
      { text: "Return to Main Gateway", nextNodeId: "start" }
    ]
  },
  vault_search: {
    id: "vault_search",
    title: "Phase II: Reading Decrypted Memory Files",
    text: "You access the 'Death-Backup' archival index. These files contain highly personal logs, architectural blueprints, and childhood journal logs designed to withstand hardware failures. \n\nEvery file represents a distinct pixel of Kenneth's legacy. By reviewing these files, their configuration remains refreshed and alive in the global sandbox state.",
    choices: [
      { text: "Examine mental_cartography_01.dat", nextNodeId: "examine_cartography" },
      { text: "Look for life philosophies", nextNodeId: "principles" },
      { text: "Return to Main Gateway", nextNodeId: "start" }
    ]
  },
  principles: {
    id: "principles",
    title: "Phase III: Core Pillars of Technokinesis",
    text: "According to the legacy records, Technokinesis is defined as the elegant art of interacting with electricity, hardware, and digital pathways using thoughts as direct electrical signals. \n\nIn the context of digital reincarnation, it acts as an emotional and creative framework: ensuring that who a person is—their words, files, thoughts, and dreams—is backed up securely inside computers globally, leaving an indestructible digital footprint.",
    choices: [
      { text: "Trigger a Simulated Synchronization Cycle", nextNodeId: "neural_sync" },
      { text: "Go to Main Gateway Screen", nextNodeId: "start" }
    ]
  },
  stabilize_hardware: {
    id: "stabilize_hardware",
    title: "Bridge Stabilized — Infinite Mirror Active",
    text: "Success. The platform logs report: 'CLOUD_MIRROR: ACTIVE' and 'LOCAL_VAULT: SYNCED'. By creating redundant physical nodes across the worldwide web, the legacy of Kenneth Jay Mapalad is simulated in perpetuity. The memory logs are now highly synchronized across multiple platform arrays.",
    choices: [
      { text: "Return to Gateway Hub", nextNodeId: "start" }
    ]
  },
  inject_memories: {
    id: "inject_memories",
    title: "Synaptic Ingestion Process Complete",
    text: "You have selected to refresh and re-ingest active memory logs. System telemetry indicates a fully synchronized neural bridge state. All loaded audio archives, biometrics, and cartographies are running at 100% clarity. Kenneth's written digital footprint remains preserved in the silicon.",
    choices: [
      { text: "Return to Gateway Hub", nextNodeId: "start" }
    ]
  },
  examine_cartography: {
    id: "examine_cartography",
    title: "Inside: mental_cartography_01.dat",
    text: "A warm visual log displays. It traces the geometry of early creative spaces: code scripts written by candlelight, late-night hardware experiments, and the peaceful background sounds of falling rain. \n\nThis archive serves to keep these specific, fragile moments preserved in the memory banks safe from time.",
    choices: [
      { text: "Simulate Synaptic Connection", nextNodeId: "neural_sync" },
      { text: "Return to Gateway Hub", nextNodeId: "start" }
    ]
  }
};
