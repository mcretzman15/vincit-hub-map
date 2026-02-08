"use client";
import { useState, useRef, useEffect } from "react";

const NODES = [
  // Login / Entry
  { id: "login", x: 500, y: 40, w: 220, h: 70, label: "vincitreports.com", sub: "Login Portal", type: "entry", color: "#0F172A" },
  
  // Sales Hub
  { id: "hub", x: 500, y: 160, w: 220, h: 70, label: "Sales Hub", sub: "/hub — Central Navigation", type: "hub", color: "#1E3A5F" },
  
  // Group Dashboards
  { id: "sam", x: 120, y: 320, w: 200, h: 80, label: "SAM Dashboard", sub: "Philip's Team", type: "dashboard", color: "#2563EB" },
  { id: "enterprise", x: 420, y: 320, w: 200, h: 80, label: "Enterprise", sub: "Brian's Team", type: "dashboard", color: "#7C3AED" },
  { id: "qsi", x: 720, y: 320, w: 200, h: 80, label: "QSI BDM", sub: "Ryan's Team", type: "dashboard", color: "#059669" },
  { id: "exec", x: 1000, y: 320, w: 200, h: 80, label: "Executive View", sub: "Admin Only", type: "admin", color: "#DC2626" },
  
  // Shared Components (under dashboards)
  { id: "kpi", x: 120, y: 470, w: 180, h: 60, label: "KPI Header Bar", sub: "Pipeline / Deals / Avg", type: "component", color: "#475569" },
  { id: "top10qsi", x: 320, y: 470, w: 170, h: 60, label: "Top 10 QSI", sub: "Deal Cards", type: "component", color: "#475569" },
  { id: "top10zfb", x: 510, y: 470, w: 170, h: 60, label: "Top 10 Z F&B", sub: "Deal Cards", type: "component", color: "#475569" },
  { id: "top10zwe", x: 700, y: 470, w: 170, h: 60, label: "Top 10 Z WE", sub: "Deal Cards", type: "component", color: "#475569" },
  { id: "5day", x: 890, y: 470, w: 160, h: 60, label: "5-Day Price", sub: "QSI Only", type: "component", color: "#475569" },
  
  // Tools Row
  { id: "board", x: 80, y: 620, w: 190, h: 75, label: "Kanban Board", sub: "/board — Task Mgmt", type: "tool", color: "#D97706" },
  { id: "form", x: 310, y: 620, w: 190, h: 75, label: "Deal Entry Form", sub: "/form — Standardized", type: "tool", color: "#0891B2" },
  { id: "map", x: 540, y: 620, w: 220, h: 75, label: "Regulatory Intel Map", sub: "/map — Mapbox Interactive", type: "tool", color: "#BE185D" },
  { id: "violations", x: 800, y: 620, w: 190, h: 75, label: "Violations Dash", sub: "Real-Time Alerts", type: "tool", color: "#B91C1C" },

  // Map Layers
  { id: "usda", x: 380, y: 770, w: 160, h: 55, label: "USDA Plants", sub: "Establishment List", type: "data", color: "#64748B" },
  { id: "fda", x: 560, y: 770, w: 160, h: 55, label: "FDA Plants", sub: "Facility Registry", type: "data", color: "#64748B" },
  { id: "heatzone", x: 740, y: 770, w: 170, h: 55, label: "Inspection Zones", sub: "Heat Map Overlay", type: "data", color: "#64748B" },
  { id: "crosssell", x: 930, y: 770, w: 170, h: 55, label: "Cross-Sell Opps", sub: "QSI↔Zee Gaps", type: "data", color: "#64748B" },
  
  // Data Sources
  { id: "hubspot", x: 80, y: 900, w: 180, h: 60, label: "HubSpot CRM", sub: "Deals / Contacts / Owners", type: "source", color: "#FF5C35" },
  { id: "clay", x: 300, y: 900, w: 180, h: 60, label: "Clay", sub: "Enrichment / Monitoring", type: "source", color: "#6366F1" },
  { id: "leadstorm", x: 520, y: 900, w: 180, h: 60, label: "LeadStorm AI", sub: "LinkedIn + Email", type: "source", color: "#F59E0B" },
  { id: "usdaapi", x: 740, y: 900, w: 180, h: 60, label: "USDA API", sub: "Facility Data Feed", type: "source", color: "#059669" },
  { id: "supabase", x: 960, y: 900, w: 180, h: 60, label: "Supabase", sub: "Auth / DB / Storage", type: "source", color: "#3ECF8E" },
];

const CONNECTIONS = [
  // Login to Hub
  { from: "login", to: "hub", label: "Authenticate" },
  // Hub to dashboards
  { from: "hub", to: "sam", label: "" },
  { from: "hub", to: "enterprise", label: "" },
  { from: "hub", to: "qsi", label: "" },
  { from: "hub", to: "exec", label: "Admin" },
  // Dashboards to components
  { from: "sam", to: "kpi" }, { from: "sam", to: "top10qsi" }, { from: "sam", to: "top10zfb" }, { from: "sam", to: "top10zwe" },
  { from: "enterprise", to: "kpi" }, { from: "enterprise", to: "top10qsi" }, { from: "enterprise", to: "top10zfb" }, { from: "enterprise", to: "top10zwe" },
  { from: "qsi", to: "kpi" }, { from: "qsi", to: "top10qsi" }, { from: "qsi", to: "5day" },
  { from: "exec", to: "kpi" }, { from: "exec", to: "top10qsi" }, { from: "exec", to: "top10zfb" }, { from: "exec", to: "top10zwe" },
  // Hub to tools
  { from: "hub", to: "board", dashed: true },
  { from: "hub", to: "form", dashed: true },
  { from: "hub", to: "map", dashed: true },
  { from: "map", to: "violations" },
  // Map to layers
  { from: "map", to: "usda" }, { from: "map", to: "fda" }, { from: "map", to: "heatzone" }, { from: "map", to: "crosssell" },
  // Data sources up
  { from: "hubspot", to: "kpi", dashed: true, color: "#FF5C35" },
  { from: "hubspot", to: "form", dashed: true, color: "#FF5C35" },
  { from: "clay", to: "usda", dashed: true, color: "#6366F1" },
  { from: "clay", to: "fda", dashed: true, color: "#6366F1" },
  { from: "clay", to: "heatzone", dashed: true, color: "#6366F1" },
  { from: "leadstorm", to: "crosssell", dashed: true, color: "#F59E0B" },
  { from: "usdaapi", to: "usda", dashed: true, color: "#059669" },
  { from: "usdaapi", to: "heatzone", dashed: true, color: "#059669" },
  { from: "supabase", to: "board", dashed: true, color: "#3ECF8E" },
  { from: "supabase", to: "login", dashed: true, color: "#3ECF8E" },
];

const PHASES = [
  { label: "PHASE 1 — Week 1-2", y: 130, h: 290, color: "#2563EB10", border: "#2563EB30" },
  { label: "PHASE 2 — Week 3", y: 440, h: 100, color: "#D9770610", border: "#D9770630" },
  { label: "PHASE 3 — Week 4-6", y: 590, h: 260, color: "#BE185D10", border: "#BE185D30" },
];

const LEGEND = [
  { color: "#0F172A", label: "Entry Point" },
  { color: "#1E3A5F", label: "Hub / Navigation" },
  { color: "#2563EB", label: "Group Dashboard" },
  { color: "#DC2626", label: "Admin Only" },
  { color: "#475569", label: "Shared Component" },
  { color: "#D97706", label: "Tool / Feature" },
  { color: "#64748B", label: "Map Layer" },
  { color: "#FF5C35", label: "Data Source" },
];

function getCenter(node) {
  return { x: node.x + node.w / 2, y: node.y + node.h / 2 };
}

function getEdgePoint(node, targetCenter) {
  const cx = node.x + node.w / 2;
  const cy = node.y + node.h / 2;
  const dx = targetCenter.x - cx;
  const dy = targetCenter.y - cy;
  const absDx = Math.abs(dx);
  const absDy = Math.abs(dy);
  
  if (absDx === 0 && absDy === 0) return { x: cx, y: cy };
  
  const scaleX = (node.w / 2) / (absDx || 1);
  const scaleY = (node.h / 2) / (absDy || 1);
  const scale = Math.min(scaleX, scaleY);
  
  return { x: cx + dx * scale, y: cy + dy * scale };
}

export default function VincitSalesHubMap() {
  const [hoveredNode, setHoveredNode] = useState(null);
  const [selectedNode, setSelectedNode] = useState(null);
  const [pan, setPan] = useState({ x: 0, y: 0 });
  const [zoom, setZoom] = useState(1);
  const [isPanning, setIsPanning] = useState(false);
  const panStart = useRef({ x: 0, y: 0, panX: 0, panY: 0 });
  const svgRef = useRef(null);

  const nodeMap = {};
  NODES.forEach(n => { nodeMap[n.id] = n; });

  const connectedNodes = new Set();
  if (hoveredNode || selectedNode) {
    const active = selectedNode || hoveredNode;
    CONNECTIONS.forEach(c => {
      if (c.from === active || c.to === active) {
        connectedNodes.add(c.from);
        connectedNodes.add(c.to);
      }
    });
  }

  const nodeDetails = {
    login: { title: "Login Portal", desc: "Secure authentication via Supabase. Email/password login. Role-based access determines which dashboards and tools are visible.", route: "vincitreports.com" },
    hub: { title: "Sales Hub Landing", desc: "Central navigation page. Shows group buttons (SAM, Enterprise, QSI) based on user role. Admins see Executive View and Regulatory Map links.", route: "/hub" },
    sam: { title: "SAM Dashboard", desc: "Philip's team view. Shows Top 10 deals across QSI, Z F&B, and Z WE. Pipeline by deal owner filtered to SAM reps only. Full deal table with group filter.", route: "/hub/sam" },
    enterprise: { title: "Enterprise Dashboard", desc: "Brian's team view. Same Top 10 structure as SAM. Pipeline by deal owner filtered to Enterprise reps. This is what Brian presents to Bob and Jonathan.", route: "/hub/enterprise" },
    qsi: { title: "QSI BDM Dashboard", desc: "Ryan's team view. Simplified — QSI deals only (no Zee breakouts). Includes 5-Day Price metric (annual ÷ 52). Deal list with QSI-specific columns.", route: "/hub/qsi" },
    exec: { title: "Executive Roll-up", desc: "Admin-only view. All pipelines, all reps, all servicing companies. Cross-group comparison. Links to Regulatory Map and full Kanban board.", route: "/hub/executive" },
    kpi: { title: "KPI Header Bar", desc: "Total Pipeline value, Active Deals count, Average Deal Size, Deals with No Close Date. Each dashboard shows group-filtered numbers.", route: "Component" },
    top10qsi: { title: "Top 10 QSI Deals", desc: "Cards showing deal name, owner, amount, close date, stage. Filtered to current group's reps. Click-through to HubSpot record.", route: "Component" },
    top10zfb: { title: "Top 10 Zee F&B Deals", desc: "Same card format as QSI. Shows top Zee Food & Beverage deals. Not shown on QSI BDM dashboard.", route: "Component" },
    top10zwe: { title: "Top 10 Zee WE Deals", desc: "Same card format. Shows top Zee Water & Energy deals. Not shown on QSI BDM dashboard.", route: "Component" },
    "5day": { title: "5-Day Price Metric", desc: "Total annual deal amount ÷ 52 = weekly labor cost. QSI-specific metric since contract sanitation is paid weekly.", route: "QSI Only" },
    board: { title: "Kanban Task Board", desc: "47 tasks across 8 categories. Drag-and-drop columns: Urgent, To Do, In Progress, Blocked, Done. Upgrading to Supabase persistence with real-time sync.", route: "/board" },
    form: { title: "Deal Entry Form", desc: "Standardized deal creation. Dropdowns for servicing company, application prefix, pipeline, owner. Auto-generates deal name per naming convention. Pushes directly to HubSpot.", route: "/form" },
    map: { title: "Regulatory Intelligence Map", desc: "Interactive Mapbox map. USDA/FDA facility pins, inspection heat zones, violation alerts, customer overlay, cross-sell opportunity highlighting. The sales intelligence weapon.", route: "/map" },
    violations: { title: "Violations Dashboard", desc: "Real-time indicators for negative USDA/FDA inspections in target geographies. Clay monitoring table integration. Triggers outreach workflows.", route: "Sub-view of /map" },
    usda: { title: "USDA Plant Layer", desc: "Pins from USDA establishment list. Color-coded by size (Large/Small/Very Small). Click for facility details, contacts, inspection history.", route: "Map Layer" },
    fda: { title: "FDA Plant Layer", desc: "Pins from FDA facility registry. Filtered to food processing. Separate color from USDA pins. Greg Atchley's primary prospecting layer.", route: "Map Layer" },
    heatzone: { title: "Inspection Heat Zones", desc: "Aggregate negative inspections by geography. Heat map overlay shows areas with concentrated compliance issues. Proactive outreach trigger.", route: "Map Layer" },
    crosssell: { title: "Cross-Sell Opportunities", desc: "QSI customers without Zee chemicals highlighted one way. Zee customers without wastewater treatment highlighted another. 70% opportunity gap.", route: "Map Layer" },
    hubspot: { title: "HubSpot CRM", desc: "Primary data source. Deals, contacts, owners, pipelines, deal stages. API route at /api/hubspot. Powers all dashboard KPIs and deal tables.", route: "Data Source" },
    clay: { title: "Clay", desc: "Data enrichment engine. Contact discovery, facility data enrichment, inspection monitoring table. Feeds regulatory map layers and campaign targeting.", route: "Data Source" },
    leadstorm: { title: "LeadStorm AI", desc: "LinkedIn + email automation. 3 seats (Matt Houston, Ryan McCormick, Greg Atchley). Campaign activity syncs back to HubSpot. Powers cross-sell identification.", route: "Data Source" },
    usdaapi: { title: "USDA API", desc: "Potential direct API feed for facility data. USDA unified logon credentials being explored (task #38). Would enable real-time map data refresh.", route: "Data Source" },
    supabase: { title: "Supabase", desc: "Authentication (email/password, role management), Postgres database (task persistence, cached data), real-time subscriptions for kanban sync.", route: "Data Source" },
  };

  const handleWheel = (e) => {
    e.preventDefault();
    const delta = e.deltaY > 0 ? -0.05 : 0.05;
    setZoom(z => Math.max(0.4, Math.min(2, z + delta)));
  };

  const handleMouseDown = (e) => {
    if (e.target.closest('.node-group')) return;
    setIsPanning(true);
    panStart.current = { x: e.clientX, y: e.clientY, panX: pan.x, panY: pan.y };
  };

  const handleMouseMove = (e) => {
    if (!isPanning) return;
    setPan({
      x: panStart.current.panX + (e.clientX - panStart.current.x) / zoom,
      y: panStart.current.panY + (e.clientY - panStart.current.y) / zoom
    });
  };

  const handleMouseUp = () => setIsPanning(false);

  useEffect(() => {
    const svg = svgRef.current;
    if (svg) svg.addEventListener('wheel', handleWheel, { passive: false });
    return () => { if (svg) svg.removeEventListener('wheel', handleWheel); };
  }, []);

  const activeDetail = selectedNode ? nodeDetails[selectedNode] : hoveredNode ? nodeDetails[hoveredNode] : null;

  return (
    <div style={{ width: "100%", height: "100vh", background: "#F8FAFC", fontFamily: "'DM Sans', 'Segoe UI', sans-serif", display: "flex", flexDirection: "column", overflow: "hidden" }}>
      {/* Header */}
      <div style={{ padding: "16px 24px", background: "#0F172A", color: "white", display: "flex", alignItems: "center", justifyContent: "space-between", flexShrink: 0 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
          <div style={{ fontWeight: 800, fontSize: 20, letterSpacing: "-0.02em" }}>VINCIT GROUP</div>
          <div style={{ width: 1, height: 24, background: "#334155" }} />
          <div style={{ fontSize: 14, color: "#94A3B8", fontWeight: 500 }}>Sales Hub Architecture Map</div>
        </div>
        <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
          <button onClick={() => setZoom(z => Math.min(2, z + 0.15))} style={{ background: "#1E293B", border: "1px solid #334155", color: "#CBD5E1", borderRadius: 6, width: 32, height: 32, cursor: "pointer", fontSize: 16, display: "flex", alignItems: "center", justifyContent: "center" }}>+</button>
          <span style={{ fontSize: 12, color: "#64748B", minWidth: 44, textAlign: "center" }}>{Math.round(zoom * 100)}%</span>
          <button onClick={() => setZoom(z => Math.max(0.4, z - 0.15))} style={{ background: "#1E293B", border: "1px solid #334155", color: "#CBD5E1", borderRadius: 6, width: 32, height: 32, cursor: "pointer", fontSize: 16, display: "flex", alignItems: "center", justifyContent: "center" }}>−</button>
          <button onClick={() => { setPan({ x: 0, y: 0 }); setZoom(1); }} style={{ background: "#1E293B", border: "1px solid #334155", color: "#CBD5E1", borderRadius: 6, height: 32, padding: "0 12px", cursor: "pointer", fontSize: 12, marginLeft: 4 }}>Reset</button>
        </div>
      </div>
      
      <div style={{ display: "flex", flex: 1, overflow: "hidden" }}>
        {/* Canvas */}
        <svg
          ref={svgRef}
          style={{ flex: 1, cursor: isPanning ? "grabbing" : "grab", background: "#F8FAFC" }}
          onMouseDown={handleMouseDown}
          onMouseMove={handleMouseMove}
          onMouseUp={handleMouseUp}
          onMouseLeave={handleMouseUp}
        >
          <defs>
            <marker id="arrow" markerWidth="8" markerHeight="6" refX="8" refY="3" orient="auto">
              <path d="M0,0 L8,3 L0,6" fill="#94A3B8" />
            </marker>
            <marker id="arrow-active" markerWidth="8" markerHeight="6" refX="8" refY="3" orient="auto">
              <path d="M0,0 L8,3 L0,6" fill="#2563EB" />
            </marker>
            <filter id="shadow">
              <feDropShadow dx="0" dy="2" stdDeviation="4" floodColor="#0F172A" floodOpacity="0.1" />
            </filter>
            <filter id="glow">
              <feDropShadow dx="0" dy="0" stdDeviation="6" floodColor="#2563EB" floodOpacity="0.4" />
            </filter>
          </defs>
          
          <g transform={`scale(${zoom}) translate(${pan.x}, ${pan.y})`}>
            {/* Phase backgrounds */}
            {PHASES.map((p, i) => (
              <g key={i}>
                <rect x={50} y={p.y} width={1130} height={p.h} rx={12} fill={p.color} stroke={p.border} strokeWidth={1} strokeDasharray="6,4" />
                <text x={70} y={p.y + 20} fontSize={11} fontWeight={700} fill={p.border.replace("30", "90")} fontFamily="'DM Sans', sans-serif" letterSpacing="0.05em">{p.label}</text>
              </g>
            ))}
            
            {/* Connections */}
            {CONNECTIONS.map((conn, i) => {
              const fromNode = nodeMap[conn.from];
              const toNode = nodeMap[conn.to];
              if (!fromNode || !toNode) return null;
              
              const fromCenter = getCenter(fromNode);
              const toCenter = getCenter(toNode);
              const start = getEdgePoint(fromNode, toCenter);
              const end = getEdgePoint(toNode, fromCenter);
              
              const isActive = connectedNodes.has(conn.from) && connectedNodes.has(conn.to) &&
                (conn.from === (selectedNode || hoveredNode) || conn.to === (selectedNode || hoveredNode));
              
              const opacity = (hoveredNode || selectedNode) ? (isActive ? 1 : 0.12) : 0.4;
              const strokeColor = conn.color || (isActive ? "#2563EB" : "#94A3B8");
              
              return (
                <line key={i} x1={start.x} y1={start.y} x2={end.x} y2={end.y}
                  stroke={strokeColor} strokeWidth={isActive ? 2 : 1} strokeOpacity={opacity}
                  strokeDasharray={conn.dashed ? "6,4" : "none"}
                  markerEnd={isActive ? "url(#arrow-active)" : "url(#arrow)"} />
              );
            })}
            
            {/* Nodes */}
            {NODES.map(node => {
              const isHovered = hoveredNode === node.id;
              const isSelected = selectedNode === node.id;
              const isConnected = connectedNodes.has(node.id);
              const dimmed = (hoveredNode || selectedNode) && !isConnected && !isHovered && !isSelected;
              
              return (
                <g key={node.id} className="node-group"
                  style={{ cursor: "pointer", opacity: dimmed ? 0.2 : 1, transition: "opacity 0.2s" }}
                  onMouseEnter={() => setHoveredNode(node.id)}
                  onMouseLeave={() => setHoveredNode(null)}
                  onClick={(e) => { e.stopPropagation(); setSelectedNode(s => s === node.id ? null : node.id); }}
                >
                  <rect x={node.x} y={node.y} width={node.w} height={node.h} rx={10}
                    fill={isSelected ? node.color : isHovered ? node.color : "white"}
                    stroke={node.color} strokeWidth={isSelected ? 3 : isHovered ? 2 : 1.5}
                    filter={isSelected ? "url(#glow)" : isHovered ? "url(#shadow)" : "url(#shadow)"} />
                  <text x={node.x + node.w / 2} y={node.y + node.h / 2 - (node.sub ? 6 : 0)}
                    textAnchor="middle" fontSize={node.type === "entry" || node.type === "hub" ? 14 : 12}
                    fontWeight={700} fill={isSelected || isHovered ? "white" : node.color}
                    fontFamily="'DM Sans', sans-serif">{node.label}</text>
                  {node.sub && (
                    <text x={node.x + node.w / 2} y={node.y + node.h / 2 + 12}
                      textAnchor="middle" fontSize={10} fill={isSelected || isHovered ? "#ffffffcc" : "#64748B"}
                      fontFamily="'DM Sans', sans-serif">{node.sub}</text>
                  )}
                </g>
              );
            })}
          </g>
        </svg>
        
        {/* Detail Panel */}
        <div style={{ width: 300, background: "white", borderLeft: "1px solid #E2E8F0", padding: 0, flexShrink: 0, display: "flex", flexDirection: "column", overflow: "hidden" }}>
          {activeDetail ? (
            <div style={{ padding: 20, flex: 1, overflowY: "auto" }}>
              <div style={{ fontSize: 11, fontWeight: 700, color: "#94A3B8", letterSpacing: "0.08em", marginBottom: 4 }}>
                {nodeDetails[selectedNode || hoveredNode]?.route}
              </div>
              <div style={{ fontSize: 18, fontWeight: 800, color: "#0F172A", marginBottom: 12, lineHeight: 1.3 }}>
                {activeDetail.title}
              </div>
              <div style={{ width: 40, height: 3, background: nodeMap[selectedNode || hoveredNode]?.color || "#2563EB", borderRadius: 2, marginBottom: 16 }} />
              <div style={{ fontSize: 13, color: "#475569", lineHeight: 1.7 }}>
                {activeDetail.desc}
              </div>
              
              {/* Connected items */}
              <div style={{ marginTop: 24, paddingTop: 16, borderTop: "1px solid #E2E8F0" }}>
                <div style={{ fontSize: 11, fontWeight: 700, color: "#94A3B8", letterSpacing: "0.08em", marginBottom: 8 }}>CONNECTIONS</div>
                {CONNECTIONS.filter(c => c.from === (selectedNode || hoveredNode) || c.to === (selectedNode || hoveredNode)).map((c, i) => {
                  const otherId = c.from === (selectedNode || hoveredNode) ? c.to : c.from;
                  const otherNode = nodeMap[otherId];
                  if (!otherNode) return null;
                  return (
                    <div key={i} onClick={() => setSelectedNode(otherId)}
                      style={{ display: "flex", alignItems: "center", gap: 8, padding: "6px 8px", borderRadius: 6, cursor: "pointer", marginBottom: 2, transition: "background 0.15s" }}
                      onMouseEnter={e => e.currentTarget.style.background = "#F1F5F9"}
                      onMouseLeave={e => e.currentTarget.style.background = "transparent"}
                    >
                      <div style={{ width: 8, height: 8, borderRadius: "50%", background: otherNode.color, flexShrink: 0 }} />
                      <div style={{ fontSize: 12, color: "#334155", fontWeight: 500 }}>{otherNode.label}</div>
                      <div style={{ fontSize: 10, color: "#94A3B8", marginLeft: "auto" }}>{c.from === (selectedNode || hoveredNode) ? "→" : "←"}</div>
                    </div>
                  );
                })}
              </div>
            </div>
          ) : (
            <div style={{ padding: 20, flex: 1 }}>
              <div style={{ fontSize: 14, fontWeight: 700, color: "#0F172A", marginBottom: 16 }}>How to Use</div>
              <div style={{ fontSize: 12, color: "#64748B", lineHeight: 1.8, marginBottom: 24 }}>
                Click or hover any node to see details and connections. Scroll to zoom. Click and drag the canvas to pan. Click a connection in the panel to navigate.
              </div>
              
              <div style={{ fontSize: 11, fontWeight: 700, color: "#94A3B8", letterSpacing: "0.08em", marginBottom: 12 }}>LEGEND</div>
              {LEGEND.map((item, i) => (
                <div key={i} style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 8 }}>
                  <div style={{ width: 12, height: 12, borderRadius: 3, background: item.color, flexShrink: 0 }} />
                  <div style={{ fontSize: 12, color: "#475569" }}>{item.label}</div>
                </div>
              ))}
              
              <div style={{ marginTop: 24, padding: 12, background: "#F0F9FF", borderRadius: 8, border: "1px solid #BAE6FD" }}>
                <div style={{ fontSize: 11, fontWeight: 700, color: "#0369A1", marginBottom: 4 }}>BUILD TIMELINE</div>
                <div style={{ fontSize: 11, color: "#0C4A6E", lineHeight: 1.6 }}>
                  Phase 1 (Wk 1-2): Hub + Dashboards<br/>
                  Phase 2 (Wk 3): Form + Components<br/>
                  Phase 3 (Wk 4-6): Board + Reg Map
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
