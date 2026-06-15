import React, { useState, useEffect, useRef } from "react";
import { 
  Shield, 
  Activity, 
  FileText, 
  Plus, 
  Terminal, 
  Cpu, 
  Layers, 
  Wifi, 
  Globe, 
  RefreshCw, 
  Lock, 
  Unlock, 
  Download, 
  Trash2, 
  Compass, 
  BookOpen, 
  Heart, 
  Info,
  Sliders,
  Database
} from "lucide-react";
import { ArchivalLog, MemoryFile, StoryNode } from "./types";
import { initialLogs, initialMemoryFiles, storyFlow } from "./initialData";

export default function App() {
  // --- Persistent Storage State ---
  const [logs, setLogs] = useState<ArchivalLog[]>(() => {
    const saved = localStorage.getItem("kjm_archival_logs");
    return saved ? JSON.parse(saved) : initialLogs;
  });

  const [memoryFiles, setMemoryFiles] = useState<MemoryFile[]>(() => {
    const saved = localStorage.getItem("kjm_memory_files");
    return saved ? JSON.parse(saved) : initialMemoryFiles;
  });

  // --- UI Interactive State ---
  const [activeStoryNodeId, setActiveStoryNodeId] = useState<string>("start");
  const [storyInputText, setStoryInputText] = useState("");
  const [frequency, setFrequency] = useState<number>(428); // Dynamic slide amplitude
  const [selectedLogId, setSelectedLogId] = useState<string | null>(null);
  const [selectedFileId, setSelectedFileId] = useState<string | null>(null);
  const [selectedSectorIndex, setSelectedSectorIndex] = useState<number | null>(null);
  const [searchLogQuery, setSearchLogQuery] = useState("");
  
  // Custom Log Append Input
  const [newLogTitle, setNewLogTitle] = useState("");
  const [newLogCategory, setNewLogCategory] = useState<"SYSTEM" | "MEMORY" | "TRANSMISSION" | "SECURITY">("MEMORY");
  const [newLogContent, setNewLogContent] = useState("");
  const [isAddingLog, setIsAddingLog] = useState(false);

  // Custom Memory File Upload Sim Input
  const [newFileName, setNewFileName] = useState("");
  const [newFileContent, setNewFileContent] = useState("");
  const [newFileType, setNewFileType] = useState("Journal Entry");
  const [isAddingFile, setIsAddingFile] = useState(false);

  // Satellite Boot Loader Sim
  const [satelliteStatus, setSatelliteStatus] = useState<"OFFLINE" | "BOOTING" | "ONLINE">("OFFLINE");
  const [satelliteProgress, setSatelliteProgress] = useState(0);

  // Save to LocalStorage on changes
  useEffect(() => {
    localStorage.setItem("kjm_archival_logs", JSON.stringify(logs));
  }, [logs]);

  useEffect(() => {
    localStorage.setItem("kjm_memory_files", JSON.stringify(memoryFiles));
  }, [memoryFiles]);

  // Satellite Boot Simulation
  const handleBootSatellite = () => {
    if (satelliteStatus !== "OFFLINE") return;
    setSatelliteStatus("BOOTING");
    setSatelliteProgress(10);
    
    const interval = setInterval(() => {
      setSatelliteProgress(prev => {
        if (prev >= 100) {
          clearInterval(interval);
          setSatelliteStatus("ONLINE");
          return 100;
        }
        return prev + 15;
      });
    }, 450);
  };

  // Append new Archival Log
  const handleAddLog = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newLogTitle || !newLogContent) return;

    const randomHex = Math.floor(Math.random() * 0xFFFFFFFF).toString(16).toUpperCase();
    const cleanHex = `0x${randomHex.padStart(8, "0")}`;

    const newLog: ArchivalLog = {
      id: `log_${Date.now()}`,
      timestamp: new Date().toISOString().replace("T", " ").substring(0, 19),
      title: newLogTitle,
      category: newLogCategory,
      content: newLogContent,
      checksum: cleanHex,
      encrypted: false
    };

    setLogs([newLog, ...logs]);
    setNewLogTitle("");
    setNewLogContent("");
    setIsAddingLog(false);

    // Save dynamic activity status reflection
    const simulatedActivity: MemoryFile = {
      id: `m_${Date.now()}`,
      name: `log_verification_${randomHex.substring(0, 4).toLowerCase()}.log`,
      size: `${(newLogContent.length / 1024).toFixed(2)} KB`,
      hash: `SHA256:${randomHex.toLowerCase()}0af...b`,
      type: "System Verification",
      content: `Automatic checksum verification flag triggered for: ${newLogTitle}. Integrity rating excellent. Node synchronized across all connected sub-arrays.`,
      uploadedAt: new Date().toISOString().replace("T", " ").substring(0, 16)
    };
    setMemoryFiles([simulatedActivity, ...memoryFiles]);
  };

  // Create new memory file manually
  const handleAddFile = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newFileName || !newFileContent) return;

    const cleanName = newFileName.endsWith(".dat") || newFileName.endsWith(".json") || newFileName.endsWith(".log") 
      ? newFileName 
      : `${newFileName}.dat`;

    const randomHex = Math.floor(Math.random() * 0xFFFFFFFF).toString(16).toUpperCase();

    const newFile: MemoryFile = {
      id: `m_${Date.now()}`,
      name: cleanName,
      size: `${(newFileContent.length / 1024).toFixed(1)} KB`,
      hash: `SHA256:${randomHex.toLowerCase()}fed...5`,
      type: newFileType,
      content: newFileContent,
      uploadedAt: new Date().toISOString().replace("T", " ").substring(0, 16)
    };

    setMemoryFiles([newFile, ...memoryFiles]);
    setNewFileName("");
    setNewFileContent("");
    setIsAddingFile(false);
  };

  // Delete Log
  const handleDeleteLog = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    if (confirm("Are you sure you want to scrub this archival trace from local storage?")) {
      setLogs(logs.filter(log => log.id !== id));
      if (selectedLogId === id) setSelectedLogId(null);
    }
  };

  // Delete Memory File
  const handleDeleteFile = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    if (confirm("Confirm erasing this memory core file. This action cannot be undone.")) {
      setMemoryFiles(memoryFiles.filter(file => file.id !== id));
      if (selectedFileId === id) setSelectedFileId(null);
    }
  };

  // Toggle log decryption
  const handleToggleEncrypt = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    setLogs(logs.map(log => {
      if (log.id === id) {
        return { ...log, encrypted: !log.encrypted };
      }
      return log;
    }));
  };

  // Export encrypted backup archive
  const handleDownloadBackup = () => {
    const backupData = {
      app: "Kenneth Jay Mapalad - Perpetual Memory Matrix Core",
      timestamp: new Date().toISOString(),
      logsCount: logs.length,
      memoryFilesCount: memoryFiles.length,
      payload: {
        archivalLogs: logs,
        memoryCoreFiles: memoryFiles
      }
    };

    const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(backupData, null, 2));
    const downloadAnchor = document.createElement("a");
    downloadAnchor.setAttribute("href", dataStr);
    downloadAnchor.setAttribute("download", `KJM_PerpetualBackup_${Date.now()}.json`);
    document.body.appendChild(downloadAnchor);
    downloadAnchor.click();
    downloadAnchor.remove();
  };

  // Interactive story narrative choices
  const currentStoryNode: StoryNode = storyFlow[activeStoryNodeId] || storyFlow["start"];

  // Add customized reflection from the portal screen directly into the active logs!
  const handleSubmitReflection = (e: React.FormEvent) => {
    e.preventDefault();
    if (!storyInputText.trim()) return;

    const randomHex = Math.floor(Math.random() * 0xFFFFFFFF).toString(16).toUpperCase();
    const newLog: ArchivalLog = {
      id: `log_story_${Date.now()}`,
      timestamp: new Date().toISOString().replace("T", " ").substring(0, 19),
      title: `Reflection: ${currentStoryNode.title}`,
      category: "MEMORY",
      content: storyInputText,
      checksum: `0x${randomHex.padStart(8, "0")}`,
      encrypted: false
    };

    setLogs([newLog, ...logs]);
    setStoryInputText("");
    alert("Reflection captured & filed into Archival Logs securely!");
  };

  // Simulated sectors list for "MEMORY_CLUSTERS" block visualizer
  const totalSectors = 24;
  const activeSelectedSectorLog = selectedSectorIndex !== null 
    ? {
        address: `0x7F${(0xFF - selectedSectorIndex).toString(16).toUpperCase()}800${selectedSectorIndex}`,
        status: selectedSectorIndex % 3 === 0 ? "EXCELLENT" : "STABLE",
        integrity: (99.8 - (selectedSectorIndex * 0.1)).toFixed(1),
        payload: memoryFiles[selectedSectorIndex % memoryFiles.length]?.name || "System Base Fragment",
        description: memoryFiles[selectedSectorIndex % memoryFiles.length]?.content || "Dynamic sector mapping is operational."
      } 
    : null;

  return (
    <div className="w-full min-h-screen bg-[#020205] text-[#d1d5db] font-sans flex flex-col items-center justify-start overflow-x-hidden relative scanline-overlay pb-10">
      
      {/* Background Graphic Accents */}
      <div className="absolute top-1/4 -left-10 w-24 h-64 border border-cyan-500/10 rotate-12 pointer-events-none opacity-20"></div>
      <div className="absolute bottom-1/4 -right-10 w-32 h-80 border-r-4 border-cyan-500/5 -rotate-12 pointer-events-none"></div>

      {/* Outer wrapper to constrain UI nicely across wide screens */}
      <div className="w-full max-w-7xl px-4 md:px-8 mt-2 flex flex-col gap-4">
        
        {/* ================= HEADER ================= */}
        <header className="border-b border-cyan-900/40 py-4 flex flex-col md:flex-row items-center justify-between gap-4 bg-[#050508]/80 px-6 rounded-md backdrop-blur-md relative z-10">
          <div className="flex items-center gap-4">
            <div className="w-10 h-10 border-2 border-cyan-500 rounded flex items-center justify-center shadow-[0_0_12px_rgba(6,182,212,0.4)] bg-black">
              <span className="text-cyan-400 font-bold text-sm tracking-widest font-mono">KJM</span>
            </div>
            <div>
              <h1 className="text-xl md:text-2xl font-mono tracking-widest text-cyan-50 uppercase font-bold flex items-center gap-2">
                Kenneth Jay Mapalad <span className="text-cyan-500/70 text-xs font-normal normal-case hidden sm:inline">// Digital Continuation & Memory Archive</span>
              </h1>
              <p className="text-xs text-cyan-400/60 font-mono tracking-[0.15em] uppercase">SYSTEM_STATE: IMMUTABLE // CORE_MATRIX</p>
            </div>
          </div>

          <div className="flex gap-6 text-[11px] font-mono tracking-tight uppercase flex-wrap justify-center">
            <div className="flex flex-col items-center md:items-end border-r md:border-r-0 md:border-l border-cyan-500/20 px-4">
              <span className="text-cyan-500 font-semibold text-[9px] tracking-widest">Existence Status</span>
              <span className="text-white font-medium flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 bg-green-500 rounded-full animate-pulse shadow-[0_0_5px_#22c55e]"></span>
                Perpetual (100% Sync)
              </span>
            </div>
            <div className="flex flex-col items-center md:items-end border-r md:border-r-0 md:border-l border-cyan-500/20 px-4">
              <span className="text-cyan-500 font-semibold text-[9px] tracking-widest">Signal Strength</span>
              <span className="text-cyan-300 font-medium">{frequency} THz Flux</span>
            </div>
            <div className="flex flex-col items-center md:items-end px-4">
              <span className="text-cyan-500 font-semibold text-[9px] tracking-widest">Digital Footprint</span>
              <span className="text-white font-medium">{logs.length + memoryFiles.length} Records Vaulted</span>
            </div>
          </div>
        </header>

        {/* ================= MAIN INTERFACE GRID ================= */}
        <main className="grid grid-cols-1 lg:grid-cols-12 gap-4 relative z-10">

          {/* ================= LEFT SIDEBAR: ARCHIVAL RECORDS ================= */}
          <aside className="col-span-1 lg:col-span-4 flex flex-col gap-4 border border-cyan-900/30 bg-black/50 p-4 rounded-lg backdrop-blur-sm shadow-xl" id="archival-sidebar">
            
            <div className="flex items-center justify-between border-b border-cyan-500/20 pb-2 mb-1">
              <div className="flex items-center gap-2">
                <Terminal className="text-cyan-400 w-4 h-4" />
                <span className="text-xs font-bold text-cyan-400 tracking-widest font-mono">ARCHIVAL_LOGS.EXE</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-[10px] font-mono text-cyan-400/50">SEARCH DISK</span>
                <div className="w-2.5 h-2.5 rounded-full bg-cyan-500 animate-pulse shadow-[0_0_8px_#22d3ee]"></div>
              </div>
            </div>

            {/* Quick Search Log Input */}
            <input 
              type="text"
              placeholder="Filter logs by title/content..."
              value={searchLogQuery}
              onChange={(e) => setSearchLogQuery(e.target.value)}
              className="w-full text-xs font-mono bg-black/60 border border-cyan-900/50 rounded p-2 text-cyan-200 placeholder-cyan-900 focus:outline-none focus:border-cyan-400 transition-colors"
            />

            {/* Dynamic Logs Render */}
            <div className="space-y-3 font-mono text-xs max-h-80 overflow-y-auto pr-1">
              {logs
                .filter(log => 
                  log.title.toLowerCase().includes(searchLogQuery.toLowerCase()) || 
                  log.content.toLowerCase().includes(searchLogQuery.toLowerCase())
                )
                .map((log) => (
                  <div 
                    key={log.id} 
                    onClick={() => setSelectedLogId(log.id)}
                    className={`p-3 border rounded cursor-pointer transition-all duration-200 group ${
                      selectedLogId === log.id 
                        ? "border-cyan-400 bg-cyan-950/20 shadow-[0_0_10px_rgba(34,211,238,0.15)]" 
                        : "border-cyan-900/25 hover:border-cyan-700 hover:bg-cyan-950/5"
                    }`}
                  >
                    <div className="flex items-center justify-between text-[10px] mb-1.5 opacity-80">
                      <span className="text-cyan-400 font-semibold">[{log.timestamp}]</span>
                      <span className={`px-1.5 py-0.5 rounded text-[8px] tracking-wide ${
                        log.category === "SYSTEM" ? "bg-cyan-950 text-cyan-400 border border-cyan-800" :
                        log.category === "MEMORY" ? "bg-indigo-950 text-indigo-300 border border-indigo-800" :
                        log.category === "TRANSMISSION" ? "bg-emerald-950 text-emerald-400 border border-emerald-800" :
                        "bg-red-950 text-red-400 border border-red-800"
                      }`}>{log.category}</span>
                    </div>

                    <h4 className="text-cyan-100 font-bold tracking-wide group-hover:text-cyan-300 mb-1">
                      {log.title}
                    </h4>

                    {log.encrypted ? (
                      <div className="mt-2 p-1.5 bg-black/80 rounded border border-cyan-900/50 font-mono text-[10px] text-cyan-600 tracking-widest break-all select-none">
                        ◆◆ DECRYPT AT TESTBED CORE ◆◆
                      </div>
                    ) : (
                      <p className="text-cyan-100/70 text-[11px] leading-relaxed line-clamp-2">
                        {log.content}
                      </p>
                    )}

                    <div className="mt-2.5 flex items-center justify-between text-[9px] text-cyan-500/60 border-t border-cyan-950 pt-1.5">
                      <span className="font-mono">Hex: {log.checksum}</span>
                      <div className="flex items-center gap-3">
                        <button 
                          onClick={(e) => handleToggleEncrypt(log.id, e)}
                          title={log.encrypted ? "Simulate Decrypt" : "Simulate Encrypt"}
                          className="hover:text-cyan-300 transition-colors p-1"
                        >
                          {log.encrypted ? <Unlock className="w-3 h-3" /> : <Lock className="w-3 h-3" />}
                        </button>
                        <button 
                          onClick={(e) => handleDeleteLog(log.id, e)}
                          title="Erase Trace"
                          className="hover:text-red-400 transition-colors p-1"
                        >
                          <Trash2 className="w-3 h-3" />
                        </button>
                      </div>
                    </div>
                  </div>
                ))}

              {logs.length === 0 && (
                <div className="text-center py-6 text-cyan-700 italic">No archival logs exist currently.</div>
              )}
            </div>

            {/* Simulated Disk Operations - Add Archival Log */}
            <div className="border-t border-cyan-950 pt-3 mt-auto">
              {isAddingLog ? (
                <form onSubmit={handleAddLog} className="space-y-2 bg-cyan-950/15 p-3 rounded border border-cyan-900/30">
                  <div className="text-[10px] font-mono font-bold text-cyan-400 uppercase tracking-widest mb-1">
                    NEW_BACKUP_LOG.EXE
                  </div>

                  <input 
                    type="text" 
                    placeholder="Log Record Title" 
                    value={newLogTitle}
                    onChange={(e) => setNewLogTitle(e.target.value)}
                    required
                    className="w-full text-xs bg-black border border-cyan-900 rounded p-1.5 text-white focus:outline-none focus:border-cyan-400"
                  />

                  <div className="flex gap-2">
                    <select 
                      value={newLogCategory} 
                      onChange={(e: any) => setNewLogCategory(e.target.value)}
                      className="text-[10px] bg-black border border-cyan-900 text-cyan-300 rounded p-1 flex-1 focus:outline-none"
                    >
                      <option value="MEMORY">MEMORY CAP</option>
                      <option value="SYSTEM">SYS CONFIG</option>
                      <option value="TRANSMISSION">TELEMETRY</option>
                      <option value="SECURITY">CORE VAULT</option>
                    </select>
                  </div>

                  <textarea 
                    placeholder="Input memory contents or digital files backup data here..." 
                    value={newLogContent}
                    onChange={(e) => setNewLogContent(e.target.value)}
                    required
                    rows={3}
                    className="w-full text-xs bg-black border border-cyan-900 rounded p-1.5 text-white focus:outline-none focus:border-cyan-400"
                  />

                  <div className="flex gap-2 justify-end">
                    <button 
                      type="button" 
                      onClick={() => setIsAddingLog(false)}
                      className="px-2 py-1 text-[10px] text-gray-500 hover:text-white border border-transparent font-mono"
                    >
                      CANCEL
                    </button>
                    <button 
                      type="submit" 
                      className="px-3 py-1 text-[10px] bg-cyan-900/60 hover:bg-cyan-500 hover:text-black hover:shadow-[0_0_8px_#22d3ee] border border-cyan-500/40 text-cyan-200 transition-all font-mono font-semibold"
                    >
                      WRITE_CORE_RECORD
                    </button>
                  </div>
                </form>
              ) : (
                <div className="flex gap-2">
                  <button 
                    onClick={() => setIsAddingLog(true)}
                    className="flex-1 py-2 bg-cyan-950/20 hover:bg-cyan-500/10 border border-cyan-500/20 hover:border-cyan-400 text-xs font-mono text-cyan-300 rounded transition-all flex items-center justify-center gap-2 font-bold"
                  >
                    <Plus className="w-3.5 h-3.5" />
                    APPEND_MEMORY_LOG
                  </button>
                  <button 
                    onClick={handleDownloadBackup}
                    title="Export Encrypted Core Backup JSON"
                    className="p-2 bg-black hover:bg-cyan-950/40 border border-cyan-950 hover:border-cyan-500 text-cyan-400 rounded transition-all flex items-center justify-center"
                  >
                    <Download className="w-4 h-4" />
                  </button>
                </div>
              )}
            </div>

            {/* Custom Encryption static key footer info */}
            <div className="p-3 border border-cyan-500/10 bg-cyan-950/10 rounded mt-2">
              <span className="block text-[9px] uppercase opacity-70 mb-1 font-mono italic tracking-tight text-cyan-400">
                Legacy Encryption Standard
              </span>
              <div className="flex items-center justify-between">
                <code className="text-[10px] font-mono break-all text-cyan-300 select-all">F72-A9E-001-KJM-PORTAL-MASTER</code>
                <Info className="w-3 h-3 text-cyan-500/50" />
              </div>
            </div>

          </aside>

          {/* ================= CENTER PANEL: STORY PORTAL & TELEMETRY ================= */}
          <section className="col-span-1 lg:col-span-8 flex flex-col gap-4">
            
            {/* Top Interactive Hub: Central Portal visualization or Storytelling Gateway */}
            <div className="border border-cyan-900/30 bg-black/60 p-6 rounded-lg backdrop-blur-sm shadow-xl flex flex-col items-center justify-center min-h-[480px] relative overflow-hidden" id="central-matrix">
              
              {/* Dynamic decorative backdrop wave from frequency */}
              <div className="absolute inset-0 pointer-events-none opacity-[0.03] transition-all duration-300" 
                style={{
                  background: `repeating-linear-gradient(${frequency / 10}deg, rgba(6, 182, 212, 0) 0px, rgba(6, 182, 212, 0) ${400 / (frequency / 100)}px, rgba(6, 182, 212, 0.4) ${400 / (frequency / 100)}px, rgba(6, 182, 212, 0.4) ${(400 / (frequency / 100)) + 3}px)`
                }}>
              </div>

              {/* Portal visualization screen when story is minimized or starts */}
              <div className="relative z-10 w-full flex flex-col items-center justify-center">
                
                {/* Visual HUD grid decoration */}
                <div className="absolute top-0 left-0 text-[9px] font-mono text-cyan-500/30 font-bold select-none">
                  KJM_GATEWAY_V2.04 // POS: [{frequency}°/SEC]
                </div>
                <div className="absolute top-0 right-0 text-[9px] font-mono text-cyan-500/30 font-bold select-none">
                  INTEGRITY_INDEX: [99.98%]
                </div>

                <div className="w-72 h-72 lg:w-80 lg:h-80 border-[1px] border-cyan-500/20 rounded-full flex items-center justify-center relative my-4">
                  {/* Outer spinning ring */}
                  <div 
                    className="w-64 h-64 lg:w-72 lg:h-72 border-[4px] border-double border-cyan-500/20 rounded-full absolute animate-spin" 
                    style={{ animationDuration: "25s" }}
                  ></div>
                  
                  {/* Middle reverse spinning ring representing data lines */}
                  <div 
                    className="w-56 h-56 lg:w-64 lg:h-64 border border-dashed border-cyan-400/20 rounded-full absolute" 
                    style={{ 
                      animation: "spin 15s linear infinite reverse" 
                    }}
                  ></div>

                  {/* Deep glowing inner portal core */}
                  <div className="w-40 h-40 lg:w-44 lg:h-44 bg-gradient-to-tr from-cyan-950 via-black to-blue-950 rounded-full absolute flex flex-col items-center justify-center text-center p-4 border border-cyan-400/40 shadow-[inset_0_0_35px_rgba(6,182,212,0.5)] portal-pulse">
                    
                    <span className="text-[10px] text-cyan-400 font-mono tracking-[0.25em] font-bold mb-1">PORTAL_GATE</span>
                    <span className="text-[8px] text-cyan-500/60 font-mono tracking-widest uppercase mb-3">Sync Resonance: {frequency}THz</span>

                    <button 
                      onClick={() => {
                        setActiveStoryNodeId("start");
                        const element = document.getElementById("narrative-reader");
                        if (element) element.scrollIntoView({ behavior: 'smooth' });
                      }}
                      className="px-4 py-1.5 bg-cyan-900 border border-cyan-400/50 text-cyan-50 hover:bg-cyan-500 hover:text-black hover:scale-105 active:scale-95 text-xs font-mono font-bold tracking-widest transition-all rounded shadow-[0_0_15px_rgba(6,182,212,0.3)]"
                    >
                      ENTER_MEMORY
                    </button>

                    <div className="mt-3.5 text-[8px] text-cyan-400/40 uppercase font-mono tracking-tighter">
                      STORYTELLING ARCHIVE
                    </div>
                  </div>
                </div>

                {/* Narrative title details */}
                <div className="text-center max-w-lg mt-4 px-2">
                  <h3 className="text-xl font-light text-white tracking-[0.2em] mb-2 uppercase italic font-mono">
                    Technokinesis Memory Portal
                  </h3>
                  <p className="text-xs text-cyan-100/60 leading-relaxed font-mono">
                    An emotional framework that translates living thoughts, digital logs, and stories into persistent silicon configurations. Every byte endures; legacy memories remain forever accessible.
                  </p>
                </div>

                {/* Core Frequency Slider Controller */}
                <div className="w-full max-w-sm mt-6 p-3 border border-cyan-900/40 bg-black/80 rounded-md">
                  <div className="flex justify-between items-center text-[10px] font-mono text-cyan-400 mb-1.5">
                    <span className="flex items-center gap-1.5"><Sliders className="w-3" /> TECHNOKINETIC FLUX TUNER</span>
                    <span className="text-white font-bold">{frequency} THz</span>
                  </div>
                  <input 
                    type="range" 
                    min="100" 
                    max="900" 
                    value={frequency}
                    onChange={(e) => setFrequency(parseInt(e.target.value))}
                    className="w-full accent-cyan-400 bg-cyan-950 h-1 rounded-sm cursor-pointer" 
                  />
                  <div className="flex justify-between text-[8px] font-mono text-cyan-500/50 uppercase mt-1">
                    <span>Base Uplink (100THZ)</span>
                    <span className="text-cyan-400">Resonant Core</span>
                    <span>Deep Matrix (900THZ)</span>
                  </div>
                </div>

              </div>

            </div>

            {/* ================= PORTAL NARRATIVE READER PANEL ================= */}
            <div className="border border-cyan-900/30 bg-black/60 p-5 rounded-lg backdrop-blur-sm scroll-mt-4 shadow-xl" id="narrative-reader">
              
              <div className="flex items-center justify-between border-b border-cyan-500/20 pb-2 mb-3">
                <div className="flex items-center gap-2">
                  <BookOpen className="text-cyan-400 w-4.5 h-4.5" />
                  <span className="text-xs font-bold text-cyan-400 tracking-widest font-mono uppercase">INTERACTIVE_NARRATIVE.EXE</span>
                </div>
                <span className="text-[10px] font-mono text-cyan-100/40">NODE: {activeStoryNodeId.toUpperCase()}</span>
              </div>

              <div className="bg-[#040407] border border-cyan-950/80 p-5 rounded-md font-mono text-xs text-cyan-100/90 leading-relaxed space-y-4">
                <div className="flex items-center justify-between text-[10px] text-cyan-500/70 border-b border-cyan-950 pb-1 mr-1">
                  <span>CHAPTER ARCHIVE</span>
                  <span className="text-emerald-400">Decryption Verified</span>
                </div>

                <h3 className="text-sm font-bold text-white tracking-wider flex items-center gap-2">
                  <span className="w-1.5 h-1.5 bg-cyan-400 rounded-full"></span>
                  {currentStoryNode.title}
                </h3>

                <p className="whitespace-pre-line text-cyan-100/80">
                  {currentStoryNode.text}
                </p>

                {/* Multi-branch Choice Button Arrays */}
                <div className="pt-3 border-t border-cyan-950/80 flex flex-col gap-2">
                  <div className="text-[10px] uppercase text-cyan-500/60 mb-1">CHOOSE RESONANCE DIRECTION:</div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                    {currentStoryNode.choices.map((choice, idx) => (
                      <button
                        key={idx}
                        onClick={() => setActiveStoryNodeId(choice.nextNodeId)}
                        className="py-2.5 px-4 rounded text-left border border-cyan-900/30 bg-cyan-950/10 hover:bg-cyan-500/10 text-[11px] text-cyan-300 hover:text-white hover:border-cyan-400 transition-all active:scale-[0.98]"
                      >
                        ◆ {choice.text}
                      </button>
                    ))}
                  </div>
                </div>

              </div>

              {/* Memory Reflection capturing input (allowing customization and user entries) */}
              <div className="mt-4 bg-[#050508] p-4 border border-cyan-950 rounded-md">
                <h4 className="text-[11px] font-mono text-cyan-400 uppercase tracking-widest font-bold mb-1.5 flex items-center gap-1.5">
                  <Share2Icon /> SECURE MEMORY OVERRIDE (REFLECT ON THIS STATEMENT)
                </h4>
                <p className="text-[10px] text-cyan-100/40 mb-3 font-mono">
                  Inputting a personal reflection, thought, or note on this story block creates a newly timestamped backup in your permanent local memory core.
                </p>

                <form onSubmit={handleSubmitReflection} className="flex gap-2">
                  <input
                    type="text"
                    placeholder="Write your personal remembrance or message to secure..."
                    value={storyInputText}
                    onChange={(e) => setStoryInputText(e.target.value)}
                    required
                    className="flex-1 bg-black border border-cyan-950 rounded text-xs p-2 text-cyan-100 placeholder-cyan-900 focus:outline-none focus:border-cyan-400 font-mono"
                  />
                  <button
                    type="submit"
                    className="px-4 py-2 bg-indigo-950 hover:bg-indigo-700 border border-indigo-700 hover:border-indigo-400 text-indigo-200 hover:text-white font-mono text-xs rounded transition-all font-bold tracking-wider"
                  >
                    COMMITT_MEM
                  </button>
                </form>
              </div>

            </div>

            {/* ================= LEGACY DIGITAL STORAGE: FILE INDEX ================= */}
            <div className="border border-cyan-900/30 bg-black/60 p-5 rounded-lg backdrop-blur-sm shadow-xl" id="memory-storage">
              
              <div className="flex items-center justify-between border-b border-cyan-500/20 pb-2 mb-3">
                <div className="flex items-center gap-2">
                  <Layers className="text-cyan-400 w-4.5 h-4.5" />
                  <span className="text-xs font-bold text-cyan-400 tracking-widest font-mono uppercase">LEGACY_MEMORY_FILES.SYS</span>
                </div>
                <span className="text-[10px] font-mono text-cyan-400/60">INTEGRID SYNC STATE</span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                
                {/* Memory Files List */}
                <div className="space-y-2 max-h-64 overflow-y-auto pr-1">
                  {memoryFiles.map(file => (
                    <div 
                      key={file.id}
                      onClick={() => setSelectedFileId(file.id)}
                      className={`p-2.5 rounded border font-mono text-xs cursor-pointer transition-all ${
                        selectedFileId === file.id
                          ? "border-cyan-500 bg-cyan-950/20 shadow-[0_0_8px_rgba(6,182,212,0.1)]"
                          : "border-cyan-950 bg-[#040407] hover:border-cyan-900"
                      }`}
                    >
                      <div className="flex items-center justify-between text-[10px] mb-1">
                        <span className="text-cyan-400 font-semibold truncate max-w-[150px]">{file.name}</span>
                        <span className="text-cyan-100/40 text-[9px]">{file.size}</span>
                      </div>
                      <div className="flex items-center justify-between text-[9px] text-cyan-500/50">
                        <span>Format: {file.type}</span>
                        <span>Saved: {file.uploadedAt}</span>
                      </div>
                      <div className="mt-1.5 flex justify-end">
                        <button 
                          onClick={(e) => handleDeleteFile(file.id, e)}
                          title="Wipe record"
                          className="text-cyan-700 hover:text-red-400 transition-colors"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                  ))}

                  {memoryFiles.length === 0 && (
                    <div className="text-center py-6 text-cyan-700 italic font-mono text-[11px]">No digital memory files recorded.</div>
                  )}
                </div>

                {/* Selected Memory File Decryptor Reading Window */}
                <div className="bg-[#030306] border border-cyan-950 p-4 rounded-md font-mono text-xs flex flex-col min-h-48 relative">
                  <div className="text-[10px] text-cyan-400/50 uppercase tracking-widest border-b border-cyan-950 pb-1 mb-2 font-bold flex justify-between">
                    <span>Decrypted File Contents</span>
                    <Shield className="w-3.5 text-cyan-400" />
                  </div>

                  {selectedFileId ? (
                    (() => {
                      const file = memoryFiles.find(f => f.id === selectedFileId);
                      if (!file) return <div className="text-cyan-700">File not found.</div>;
                      return (
                        <div className="flex-1 flex flex-col justify-between">
                          <div>
                            <div className="text-[10px] font-bold text-white mb-1.5">{file.name}</div>
                            <p className="text-cyan-100/70 text-[11px] leading-relaxed max-h-36 overflow-y-auto whitespace-pre-wrap">
                              {file.content}
                            </p>
                          </div>
                          <div className="mt-4 pt-2 border-t border-cyan-950/80 text-[9.5px] text-cyan-500/40 font-mono flex flex-col gap-0.5">
                            <span className="break-all">{file.hash}</span>
                            <span>Sync Verification: SUCCESSFUL</span>
                          </div>
                        </div>
                      );
                    })()
                  ) : (
                    <div className="flex-1 flex flex-col items-center justify-center text-center p-3 text-cyan-700 italic">
                      <FileText className="w-8 h-8 opacity-20 mb-2" />
                      Select a legacy memory file in the list to reveal its encrypted cognitive structure.
                    </div>
                  )}

                </div>

              </div>

              {/* Form to append a new customized Memory file */}
              <div className="mt-3.5 border-t border-cyan-950 pt-3">
                {isAddingFile ? (
                  <form onSubmit={handleAddFile} className="space-y-3 bg-[#040407] p-3.5 rounded border border-cyan-950">
                    <div className="text-[10px] font-bold text-cyan-400 tracking-widest uppercase">
                      INSCRIBE NEW LEGACY MEMORY FILE
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                      <input 
                        type="text" 
                        placeholder="Filename (e.g. river_reminiscence.json)" 
                        value={newFileName}
                        onChange={(e) => setNewFileName(e.target.value)}
                        required
                        className="text-xs bg-black border border-cyan-900 rounded p-1.5 text-white focus:outline-none focus:border-cyan-400 font-mono"
                      />
                      <select
                        value={newFileType}
                        onChange={(e) => setNewFileType(e.target.value)}
                        className="text-xs bg-black border border-cyan-900 text-cyan-300 rounded p-1.5 focus:outline-none font-mono"
                      >
                        <option value="Journal Entry">Journal Entry</option>
                        <option value="Audio WAV Frame">Audio WAV Frame</option>
                        <option value="Cognitive Signature">Cognitive Signature</option>
                        <option value="Philosophical Code">Philosophical Code</option>
                      </select>
                    </div>

                    <textarea 
                      placeholder="Write the deep memories, records, details, or feelings to be vaulted..." 
                      value={newFileContent}
                      onChange={(e) => setNewFileContent(e.target.value)}
                      required
                      rows={3.5}
                      className="w-full text-xs bg-black border border-cyan-900 rounded p-1.5 text-white focus:outline-none focus:border-cyan-400 font-mono"
                    />

                    <div className="flex gap-2 justify-end">
                      <button 
                        type="button" 
                        onClick={() => setIsAddingFile(false)}
                        className="px-2 py-1 text-[10px] text-gray-500 hover:text-white font-mono"
                      >
                        CANCEL
                      </button>
                      <button 
                        type="submit" 
                        className="px-3.5 py-1 text-[10px] bg-cyan-950/60 hover:bg-cyan-500 hover:text-black hover:shadow-[0_0_8px_#22d3ee] border border-cyan-500/40 text-cyan-200 transition-all font-mono font-bold"
                      >
                        UPLINK_FILE
                      </button>
                    </div>
                  </form>
                ) : (
                  <button
                    onClick={() => setIsAddingFile(true)}
                    className="w-full py-2 bg-indigo-950/20 hover:bg-[#0c0a21] border border-indigo-500/20 hover:border-indigo-400 text-xs font-mono text-indigo-300 rounded transition-all flex items-center justify-center gap-2 font-bold"
                  >
                    <Plus className="w-3.5 h-3.5" />
                    CREATE_NEW_MEMORY_FILE
                  </button>
                )}
              </div>

            </div>

          </section>

          {/* ================= RIGHT SIDEBAR: CLUSTERS & NETWORK CONTINUITY ================= */}
          <aside className="col-span-1 lg:col-span-12 xl:col-span-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-4 lg:col-start-1 lg:col-end-13">
            
            {/* Memory Clusters physical data sector blocks */}
            <div className="border border-cyan-900/30 bg-black/50 p-4 rounded-lg backdrop-blur-sm shadow-xl flex flex-col">
              <div className="flex items-center justify-between border-b border-cyan-500/20 pb-2 mb-3">
                <div className="flex items-center gap-1.5">
                  <Database className="w-3.5 h-3.5 text-cyan-400" />
                  <span className="text-[10px] font-bold text-cyan-400 tracking-widest font-mono uppercase">MEMORY_SECTOR_CLUSTERS</span>
                </div>
                <div className="w-2.5 h-2.5 rounded-full bg-cyan-500 animate-pulse"></div>
              </div>

              <div className="grid grid-cols-12 gap-1.5">
                {Array.from({ length: totalSectors }).map((_, index) => {
                  let opacityClass = "bg-cyan-500/20";
                  if (index % 4 === 0) opacityClass = "bg-cyan-500/50 shadow-[0_0_8px_rgba(6,182,212,0.4)]";
                  if (index % 5 === 1) opacityClass = "bg-cyan-900/40";
                  if (index % 3 === 2) opacityClass = "bg-cyan-400/70 shadow-[0_0_8px_rgba(6,182,212,0.5)]";

                  return (
                    <button 
                      key={index}
                      onClick={() => {
                        setSelectedSectorIndex(index);
                        const element = document.getElementById("sector-debugger");
                        if (element) element.scrollIntoView({ behavior: 'smooth' });
                      }}
                      title={`Sector Block 0x7F${index.toString(16).toUpperCase()}`}
                      className={`h-7 rounded-sm border cursor-pointer transition-all duration-150 ${opacityClass} ${
                        selectedSectorIndex === index
                          ? "border-emerald-400 scale-105 shadow-[0_0_12px_#34d399]"
                          : "border-cyan-500/20 hover:border-cyan-400"
                      }`}
                    />
                  );
                })}
              </div>

              <div className="mt-3.5 text-[11px] font-mono grid grid-cols-2 gap-2 text-cyan-100/40 pt-2 border-t border-cyan-950/80">
                <div className="flex justify-between">
                  <span>Vault Partition Size:</span> 
                  <span className="text-white font-semibold">1,048,576 Blocks</span>
                </div>
                <div className="flex justify-between">
                  <span>Sync Reliability:</span> 
                  <span className="text-green-400 font-bold">100% EXCELLENT & SECURED</span>
                </div>
              </div>

              {/* Sector Debugger interactive area */}
              <div className="mt-3 bg-[#040407] p-3 border border-cyan-950 rounded scroll-mt-4 text-xs font-mono" id="sector-debugger">
                <div className="text-[9.5px] text-cyan-300 font-bold uppercase mb-1 flex items-center gap-1.5">
                  <Activity className="w-3 text-cyan-400" /> MEMORY sector telemetry details
                </div>
                
                {activeSelectedSectorLog ? (
                  <div className="space-y-1.5 text-cyan-100/80">
                    <div className="grid grid-cols-2 text-[10px]">
                      <div>Address: <span className="text-cyan-300">{activeSelectedSectorLog.address}</span></div>
                      <div>Integrity Status: <span className="text-emerald-400">{activeSelectedSectorLog.integrity}% {activeSelectedSectorLog.status}</span></div>
                    </div>
                    <div className="text-[10px] text-white font-bold uppercase border-t border-cyan-950/80 pt-1 mt-1">Payload metadata:</div>
                    <p className="text-[10px] text-cyan-300/70 italic break-all leading-tight">
                      {activeSelectedSectorLog.payload}
                    </p>
                    <p className="text-[11px] leading-snug text-cyan-100/60 font-mono">
                      {activeSelectedSectorLog.description}
                    </p>
                  </div>
                ) : (
                  <div className="text-cyan-800 text-[10.5px] italic text-center py-1">
                    Click any colored sector square above to read raw hardware memory telemetry.
                  </div>
                )}
              </div>

            </div>

            {/* Platform Continuity status */}
            <div className="border border-cyan-900/30 bg-black/50 p-4 rounded-lg backdrop-blur-sm shadow-xl flex flex-col justify-between">
              
              <div>
                <div className="flex items-center justify-between border-b border-cyan-500/20 pb-2 mb-3">
                  <div className="flex items-center gap-1.5">
                    <Globe className="w-3.5 h-3.5 text-cyan-400" />
                    <span className="text-[10px] font-bold text-cyan-400 tracking-widest font-mono uppercase">Platform_Continuity_Sync</span>
                  </div>
                  <span className="text-[9px] font-mono text-cyan-400/40">ARRAY ACTIVE</span>
                </div>

                <div className="space-y-2.5">
                  <div className="flex items-center justify-between border-b border-cyan-950/20 pb-1">
                    <div className="flex items-center gap-2.5">
                      <div className="w-2 h-2 rounded-full bg-green-500 shadow-[0_0_5px_green]"></div>
                      <span className="text-xs font-mono text-white">Public_Web_Node</span>
                    </div>
                    <span className="text-[10px] font-mono text-green-400">ONLINE</span>
                  </div>

                  <div className="flex items-center justify-between border-b border-cyan-950/20 pb-1">
                    <div className="flex items-center gap-2.5">
                      <div className="w-2 h-2 rounded-full bg-green-500 shadow-[0_0_5px_green]"></div>
                      <span className="text-xs font-mono text-white">Deep_Storage_Array</span>
                    </div>
                    <span className="text-[10px] font-mono text-green-400">ONLINE</span>
                  </div>

                  <div className="flex items-center justify-between border-b border-cyan-950/20 pb-1">
                    <div className="flex items-center gap-2.5">
                      <div className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse shadow-[0_0_5px_cyan]"></div>
                      <span className="text-xs font-mono text-white">Neural_Bridge_Sync</span>
                    </div>
                    <span className="text-[10px] font-mono text-cyan-300">STABILIZING</span>
                  </div>

                  {/* Satellite trigger block */}
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2.5">
                      <div className={`w-2 h-2 rounded-full ${
                        satelliteStatus === "ONLINE" ? "bg-green-500 shadow-[0_0_5px_green]" : 
                        satelliteStatus === "BOOTING" ? "bg-amber-500 animate-ping" : "bg-gray-600"
                      }`}></div>
                      <span className="text-xs font-mono text-white">Satellite_Backup_Node</span>
                    </div>
                    <span className={`text-[10px] font-mono font-bold ${
                      satelliteStatus === "ONLINE" ? "text-green-400" : 
                      satelliteStatus === "BOOTING" ? "text-amber-400" : "text-gray-500"
                    }`}>{satelliteStatus}</span>
                  </div>
                </div>
              </div>

              {/* Boot button simulation */}
              <div className="mt-6 pt-3 border-t border-cyan-950/80">
                {satelliteStatus === "OFFLINE" && (
                  <button
                    onClick={handleBootSatellite}
                    className="w-full py-1.5 bg-cyan-950/40 hover:bg-cyan-500 hover:text-black border border-cyan-800 hover:border-cyan-400 text-[10px] font-mono text-cyan-300 font-bold tracking-widest text-center transition-all rounded"
                  >
                    BOOT EXTERNAL SATELLITE HANDSHAKE
                  </button>
                )}

                {satelliteStatus === "BOOTING" && (
                  <div className="space-y-1">
                    <div className="flex justify-between font-mono text-[9px] text-cyan-400">
                      <span>Acquiring satellite orbit...</span>
                      <span>{satelliteProgress}%</span>
                    </div>
                    <div className="w-full bg-cyan-950 border border-cyan-900 rounded-sm h-2 overflow-hidden">
                      <div 
                        className="bg-cyan-400 h-full transition-all duration-300"
                        style={{ width: `${satelliteProgress}%` }}
                      ></div>
                    </div>
                  </div>
                )}

                {satelliteStatus === "ONLINE" && (
                  <div className="p-2 bg-emerald-950/30 border border-emerald-800 rounded flex items-center justify-between">
                    <div className="font-mono text-[10px] text-emerald-400 font-bold uppercase tracking-wider flex items-center gap-1.5">
                      <Wifi className="w-3.5" /> High Orbit Satellite Synced
                    </div>
                    <span className="text-[8px] font-mono text-white bg-emerald-800 px-1.5 py-0.5 rounded uppercase">Connected</span>
                  </div>
                )}
              </div>

            </div>

          </aside>

        </main>

        {/* ================= BOTTOM DATA FOOTER ================= */}
        <footer className="border-t border-cyan-900/40 bg-[#050508]/80 py-4 px-6 mt-4 flex flex-col sm:flex-row items-center justify-between gap-3 text-[10px] font-mono uppercase tracking-[0.1em] text-cyan-500/70 rounded-md backdrop-blur-md relative z-10 w-full">
          <div>ID: MAPALAD_LEGACY_v2.04 | SYS_TIME: 1728792722 | UTC: {new Date().toISOString().replace("T", " ").substring(0, 19)}</div>
          <div className="flex items-center gap-4 flex-wrap justify-center">
            <span className="flex items-center gap-1.5"><span className="w-1.5 h-1.5 bg-cyan-400 rounded-full"></span> CLOUD_MIRROR: ACTIVE</span>
            <span className="flex items-center gap-1.5"><span className="w-1.5 h-1.5 bg-cyan-400 rounded-full"></span> LOCAL_VAULT: SYNCED</span>
            <span className="text-white opacity-80 pl-2">PERPETUAL EXISTENCE CAPABLE</span>
          </div>
        </footer>

      </div>
    </div>
  );
}

// Simple internal icon proxy
function Share2Icon() {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-share-2"><circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><line x1="8.59" y1="13.51" x2="15.42" y2="17.49"/><line x1="15.41" y1="6.51" x2="8.59" y2="10.49"/></svg>
  );
}
