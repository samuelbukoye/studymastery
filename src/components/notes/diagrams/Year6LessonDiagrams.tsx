'use client';

import React, { useEffect, useState } from 'react';
import { WeeklyLessonNote } from '@/types/tia';
import { getY6DiagImg, Y6ConceptCard, Y6ConceptItem, Y6PhotoItem, Y6PillSelector, Y6RealPhotoGallery } from './Year6Shared';

// ============================================================================
// NOTE-Y6-W1: COMPUTER NETWORK & COMMUNICATION CHANNELS
// ============================================================================
const W1_ITEMS: Y6ConceptItem[] = [
  { id: 'overview', label: 'Computer Network', role: 'Main Definition', definition: 'A computer network is a group of computers and electronic devices linked together by a communication channel so that they can share resources.', explanation: ['Linked computers can share printers, files, internet connections, and messages.'], accent: '#38bdf8' },
  { id: 'channel', label: 'Communication Channel', role: 'Pathway', definition: 'A communication channel is the pathway through which data passes as it is transmitted from the sending device to the receiving device.', explanation: ['Communication channels are grouped into Wired Media (cables) and Wireless Media (airwaves).'], accent: '#fbbf24' },
  { id: 'wired', label: '1. Wired Media', role: 'Physical Cables', definition: 'Wired media uses physical cables to carry data signals between connected devices.', explanation: ['Cables give fast, steady connections across desks, rooms, and buildings.'], examples: 'Copper cable, fibre-optic cable, and coaxial cable.', accent: '#34d399' },
  { id: 'wireless', label: '2. Wireless Media', role: 'No Cables', definition: 'Wireless media transmits data through the air without physical cables.', explanation: ['Devices connect freely using invisible radio and microwave signals.'], examples: 'Wi-Fi, radio waves, and Bluetooth.', accent: '#a78bfa' },
];

function Y6W1Diagram({ note }: { note: WeeklyLessonNote }) {
  const [selected, setSelected] = useState('overview');
  useEffect(() => { setSelected('overview'); }, [note.id]);
  const active = W1_ITEMS.find((c) => c.id === selected) ?? W1_ITEMS[0];
  const photos: Y6PhotoItem[] = [
    { id: 'w1-copper', name: 'Copper Cable (Twisted Pair)', group: 'Wired Media', targets: ['overview', 'channel', 'wired'], accent: '#34d399', imageLocal: getY6DiagImg('copperCable').local, imageFallback: getY6DiagImg('copperCable').fallback, caption: 'Carries electrical data signals inside Ethernet LAN cables.' },
    { id: 'w1-fibre', name: 'Fibre-Optic Cable', group: 'Wired Media', targets: ['overview', 'channel', 'wired'], accent: '#34d399', imageLocal: getY6DiagImg('fibreOptic').local, imageFallback: getY6DiagImg('fibreOptic').fallback, caption: 'Transmits data at ultra-high speed as pulses of light through glass strands.' },
    { id: 'w1-coax', name: 'Coaxial Cable', group: 'Wired Media', targets: ['overview', 'channel', 'wired'], accent: '#34d399', imageLocal: getY6DiagImg('coaxialCable').local, imageFallback: getY6DiagImg('coaxialCable').fallback, caption: 'Shielded copper cable used for broadband internet and TV signals.' },
    { id: 'w1-wifi', name: 'Wi-Fi Wireless Router', group: 'Wireless Media', targets: ['overview', 'channel', 'wireless'], accent: '#a78bfa', imageLocal: getY6DiagImg('wifiRouter').local, imageFallback: getY6DiagImg('wifiRouter').fallback, caption: 'Broadcasts wireless radio signals so devices connect without physical cables.' },
  ];
  const wiredLit = selected === 'overview' || selected === 'channel' || selected === 'wired';
  const wirelessLit = selected === 'overview' || selected === 'channel' || selected === 'wireless';

  return (
    <div>
      <Y6PillSelector items={W1_ITEMS} selectedId={active.id} onSelect={setSelected} />
      <svg viewBox="0 0 820 185" role="img" aria-label="Sending device to receiving device via wired and wireless communication channels" style={{ width: '100%', height: 'auto', display: 'block', marginBottom: '0.85rem', borderRadius: '12px', background: '#0b1324', border: '1px solid rgba(148,163,184,0.22)' }}>
        <rect x="24" y="34" width="165" height="116" rx="12" fill="rgba(56,189,248,0.16)" stroke="#38bdf8" strokeWidth="2" />
        <text x="106" y="76" textAnchor="middle" fill="#fff" fontSize="12" fontWeight="800">SENDING DEVICE</text>
        <text x="106" y="96" textAnchor="middle" fill="#bae6fd" fontSize="9.5" fontWeight="700">Computer / Phone</text>
        <text x="106" y="114" textAnchor="middle" fill="#7dd3fc" fontSize="9">Transmits data</text>

        <g onClick={() => setSelected('wired')} style={{ cursor: 'pointer' }} opacity={wiredLit ? 1 : 0.38}>
          <line x1="196" y1="62" x2="624" y2="62" stroke="#34d399" strokeWidth="4" />
          <rect x="275" y="32" width="270" height="54" rx="9" fill="#0f172a" stroke="#34d399" strokeWidth={selected === 'wired' ? 2.4 : 1.3} />
          <text x="410" y="54" textAnchor="middle" fill="#34d399" fontSize="11" fontWeight="800">1. WIRED MEDIA (Physical Cables)</text>
          <text x="410" y="72" textAnchor="middle" fill="#e2e8f0" fontSize="9.3" fontWeight="700">Copper &middot; Fibre-Optic &middot; Coaxial Cable</text>
        </g>

        <g onClick={() => setSelected('wireless')} style={{ cursor: 'pointer' }} opacity={wirelessLit ? 1 : 0.38}>
          <line x1="196" y1="126" x2="624" y2="126" stroke="#a78bfa" strokeWidth="3.5" strokeDasharray="8 6" />
          <rect x="275" y="98" width="270" height="54" rx="9" fill="#0f172a" stroke="#a78bfa" strokeWidth={selected === 'wireless' ? 2.4 : 1.3} />
          <text x="410" y="120" textAnchor="middle" fill="#c4b5fd" fontSize="11" fontWeight="800">2. WIRELESS MEDIA (Airwaves)</text>
          <text x="410" y="138" textAnchor="middle" fill="#e2e8f0" fontSize="9.3" fontWeight="700">Wi-Fi &middot; Radio Waves &middot; Bluetooth</text>
        </g>

        <rect x="631" y="34" width="165" height="116" rx="12" fill="rgba(52,211,153,0.16)" stroke="#34d399" strokeWidth="2" />
        <text x="713" y="76" textAnchor="middle" fill="#fff" fontSize="12" fontWeight="800">RECEIVING DEVICE</text>
        <text x="713" y="96" textAnchor="middle" fill="#a7f3d0" fontSize="9.5" fontWeight="700">Computer / Printer</text>
        <text x="713" y="114" textAnchor="middle" fill="#6ee7b7" fontSize="9">Receives shared data</text>
      </svg>
      <Y6RealPhotoGallery title="Real Wired & Wireless Communication Channels" items={photos} activeTarget={active.id} />
      <Y6ConceptCard item={active} />
    </div>
  );
}

// ============================================================================
// NOTE-Y6-W2: TYPES AND USES OF COMPUTER NETWORKS (LAN, MAN, WAN + 5 USES)
// ============================================================================
const W2_ITEMS: Y6ConceptItem[] = [
  { id: 'all-types', label: 'LAN, MAN & WAN', role: 'Geographical Scale', definition: 'Computer networks are categorized according to the geographical area they cover: Local Area Network (LAN), Metropolitan Area Network (MAN), and Wide Area Network (WAN).', explanation: ['Click LAN, MAN, WAN, Server/Workstation, or Uses to explore each part.'], accent: '#38bdf8' },
  { id: 'lan', label: '1. LAN (Local Area)', role: 'Small Area', definition: 'Local Area Network (LAN) connects computers and devices within a limited geographical area, such as a home, school, computer laboratory, or office building.', explanation: ['Inside a LAN, a Server manages resources and storage while Workstations are the individual computers connected to the network.'], examples: 'School ICT lab, home Wi-Fi network, single office building.', accent: '#34d399' },
  { id: 'man', label: '2. MAN (Metropolitan)', role: 'City / Campus', definition: 'Metropolitan Area Network (MAN) connects networks across a city or a large university campus.', explanation: ['A MAN links multiple nearby buildings or local networks across one town or city.'], examples: 'City-wide government network, large university campus network.', accent: '#fbbf24' },
  { id: 'wan', label: '3. WAN (Wide Area)', role: 'States / Countries', definition: 'Wide Area Network (WAN) connects computers and networks over a large geographical area, such as different states or countries.', explanation: ['WANs link cities, countries, and continents across long distances.'], examples: 'The Internet and bank ATM networks.', accent: '#a78bfa' },
  { id: 'uses', label: '5 Uses of Networks', role: 'Benefits', definition: '1. File sharing ? 2. Hardware sharing (e.g., sharing printers) ? 3. Software sharing ? 4. Data and information sharing ? 5. Centralized data management.', explanation: ['Networks allow many users to share one printer, access centralized files safely, and exchange information quickly.'], accent: '#f472b6' },
];

function Y6W2Diagram({ note }: { note: WeeklyLessonNote }) {
  const [selected, setSelected] = useState('all-types');
  useEffect(() => { setSelected('all-types'); }, [note.id]);
  const active = W2_ITEMS.find((c) => c.id === selected) ?? W2_ITEMS[0];
  const uses = ['1. File sharing', '2. Hardware sharing (e.g., sharing printers)', '3. Software sharing', '4. Data and information sharing', '5. Centralized data management'];

  return (
    <div>
      <Y6PillSelector items={W2_ITEMS} selectedId={active.id} onSelect={setSelected} />
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '0.65rem', marginBottom: '0.85rem' }}>
        <div onClick={() => setSelected('lan')} style={{ padding: '0.8rem', borderRadius: '12px', background: 'rgba(11,19,36,0.92)', border: selected === 'lan' || selected === 'all-types' ? '1.8px solid #34d399' : '1px solid rgba(148,163,184,0.2)', opacity: selected === 'lan' || selected === 'all-types' ? 1 : 0.45, cursor: 'pointer' }}>
          <div style={{ fontSize: '0.82rem', fontWeight: 800, color: '#34d399' }}>1. LAN (Local Area Network)</div>
          <div style={{ fontSize: '0.78rem', color: '#f8fafc', marginTop: '0.25rem' }}>Home, school, ICT lab, or office building.</div>
          <div style={{ fontSize: '0.74rem', color: '#bae6fd', marginTop: '0.35rem' }}><strong>Server:</strong> Manages resources &amp; storage<br /><strong>Workstations:</strong> Individual user computers</div>
        </div>
        <div onClick={() => setSelected('man')} style={{ padding: '0.8rem', borderRadius: '12px', background: 'rgba(11,19,36,0.92)', border: selected === 'man' || selected === 'all-types' ? '1.8px solid #fbbf24' : '1px solid rgba(148,163,184,0.2)', opacity: selected === 'man' || selected === 'all-types' ? 1 : 0.45, cursor: 'pointer' }}>
          <div style={{ fontSize: '0.82rem', fontWeight: 800, color: '#fbbf24' }}>2. MAN (Metropolitan Area)</div>
          <div style={{ fontSize: '0.78rem', color: '#f8fafc', marginTop: '0.25rem' }}>Connects networks across a city or large university campus.</div>
        </div>
        <div onClick={() => setSelected('wan')} style={{ padding: '0.8rem', borderRadius: '12px', background: 'rgba(11,19,36,0.92)', border: selected === 'wan' || selected === 'all-types' ? '1.8px solid #a78bfa' : '1px solid rgba(148,163,184,0.2)', opacity: selected === 'wan' || selected === 'all-types' ? 1 : 0.45, cursor: 'pointer' }}>
          <div style={{ fontSize: '0.82rem', fontWeight: 800, color: '#a78bfa' }}>3. WAN (Wide Area Network)</div>
          <div style={{ fontSize: '0.78rem', color: '#f8fafc', marginTop: '0.25rem' }}>Connects states or countries (e.g., The Internet &amp; bank ATM networks).</div>
        </div>
      </div>
      <div onClick={() => setSelected('uses')} style={{ marginBottom: '0.85rem', padding: '0.75rem 0.9rem', borderRadius: '12px', background: 'rgba(11,19,36,0.88)', border: selected === 'uses' ? '1.8px solid #f472b6' : '1px solid rgba(148,163,184,0.2)', cursor: 'pointer' }}>
        <div style={{ fontSize: '0.75rem', fontWeight: 800, color: '#f472b6', marginBottom: '0.4rem', textTransform: 'uppercase' }}>5 Uses of Computer Networks</div>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.45rem' }}>
          {uses.map((u) => (<span key={u} style={{ fontSize: '0.78rem', padding: '0.25rem 0.6rem', borderRadius: '8px', background: 'rgba(244,114,182,0.14)', color: '#f8fafc', border: '1px solid rgba(244,114,182,0.3)' }}>{u}</span>))}
        </div>
      </div>
      <Y6ConceptCard item={active} />
    </div>
  );
}

// ============================================================================
// NOTE-Y6-W3: DIFFERENCES BETWEEN LAN AND WAN
// ============================================================================
const W3_ITEMS: Y6ConceptItem[] = [
  { id: 'compare-all', label: 'Compare All 7 Differences', role: 'Side-by-Side', definition: 'LAN (Local Area Network) and WAN (Wide Area Network) differ across 7 key characteristics: Area Covered, ISP Dependence, Bandwidth, Network Standard, Management & Security, Setup Cost, and Congestion.', explanation: ['Click LAN Only, WAN Only, or any comparison row below to inspect how they differ.'], accent: '#38bdf8' },
  { id: 'lan-focus', label: 'LAN Characteristics', role: 'Local Area Network', definition: 'Small physical area ? Does NOT depend on an ISP ? Higher bandwidth (~100 Mbps) ? Uses Ethernet ? Private & managed by dedicated administrators ? Cheaper setup cost ? Less congested.', explanation: ['Because a LAN covers a single building or campus under local management, it is faster, cheaper, and more secure.'], accent: '#34d399' },
  { id: 'wan-focus', label: 'WAN Characteristics', role: 'Wide Area Network', definition: 'Different geographical locations ? Depends on an ISP ? Lower bandwidth (~4?6 Mbps) ? Uses network service providers ? Involves third-party providers ? Higher setup cost ? More congested.', explanation: ['Because a WAN spans cities or countries over public/provider lines, it costs more and experiences higher traffic congestion.'], accent: '#a78bfa' },
];

function Y6W3Diagram({ note }: { note: WeeklyLessonNote }) {
  const [selected, setSelected] = useState('compare-all');
  useEffect(() => { setSelected('compare-all'); }, [note.id]);
  const active = W3_ITEMS.find((c) => c.id === selected) ?? W3_ITEMS[0];

  const rows = [
    { feature: '1. Area Covered', lan: 'Small physical area (room, school, office)', wan: 'Different geographical locations (states/countries)' },
    { feature: '2. ISP Dependence', lan: 'Does NOT depend on an ISP', wan: 'Depends on an Internet Service Provider (ISP)' },
    { feature: '3. Bandwidth', lan: 'Higher bandwidth (about 100 Mbps)', wan: 'Lower bandwidth (about 4?6 Mbps)' },
    { feature: '4. Network Standard', lan: 'Most LANs use Ethernet', wan: 'Uses services from network service providers' },
    { feature: '5. Management & Security', lan: 'Private; managed by dedicated administrators (more reliable & secure)', wan: 'Involves third-party providers' },
    { feature: '6. Setup Cost', lan: 'Cheaper setup cost', wan: 'Higher setup cost' },
    { feature: '7. Congestion', lan: 'Less congested', wan: 'More likely to experience congestion' },
  ];

  const lanLit = selected === 'compare-all' || selected === 'lan-focus';
  const wanLit = selected === 'compare-all' || selected === 'wan-focus';

  return (
    <div>
      <Y6PillSelector items={W3_ITEMS} selectedId={active.id} onSelect={setSelected} />
      <div style={{ overflowX: 'auto', marginBottom: '0.85rem', borderRadius: '12px', background: 'rgba(11,19,36,0.92)', border: '1px solid rgba(148,163,184,0.22)', padding: '0.65rem' }}>
        <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.8rem', textAlign: 'left' }}>
          <thead>
            <tr style={{ borderBottom: '1px solid rgba(148,163,184,0.28)' }}>
              <th style={{ padding: '0.5rem 0.6rem', color: '#7dd3fc', fontWeight: 800 }}>Feature</th>
              <th onClick={() => setSelected('lan-focus')} style={{ padding: '0.5rem 0.6rem', color: '#34d399', fontWeight: 800, cursor: 'pointer', opacity: lanLit ? 1 : 0.45 }}>LAN (Local Area Network)</th>
              <th onClick={() => setSelected('wan-focus')} style={{ padding: '0.5rem 0.6rem', color: '#c4b5fd', fontWeight: 800, cursor: 'pointer', opacity: wanLit ? 1 : 0.45 }}>WAN (Wide Area Network)</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((r) => (
              <tr key={r.feature} style={{ borderBottom: '1px solid rgba(148,163,184,0.12)' }}>
                <td style={{ padding: '0.48rem 0.6rem', fontWeight: 700, color: '#f8fafc' }}>{r.feature}</td>
                <td onClick={() => setSelected('lan-focus')} style={{ padding: '0.48rem 0.6rem', color: '#d1fae5', background: selected === 'lan-focus' ? 'rgba(52,211,153,0.12)' : 'transparent', opacity: lanLit ? 1 : 0.4, cursor: 'pointer' }}>{r.lan}</td>
                <td onClick={() => setSelected('wan-focus')} style={{ padding: '0.48rem 0.6rem', color: '#ede9fe', background: selected === 'wan-focus' ? 'rgba(167,139,250,0.12)' : 'transparent', opacity: wanLit ? 1 : 0.4, cursor: 'pointer' }}>{r.wan}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <Y6ConceptCard item={active} />
    </div>
  );
}

// ============================================================================
// NOTE-Y6-W4: NETWORK TOPOLOGY (BUS, RING, STAR, TREE & MESH)
// ============================================================================
const W4_ITEMS: Y6ConceptItem[] = [
  { id: 'overview', label: 'Network Topology (Overview)', role: 'Core Concept', definition: 'Network topology describes how different devices (nodes) are arranged and interconnected and how data is transferred between them.', explanation: ['A Node is any computer, printer, scanner, or device connected to a network. Physical Topology describes how cables, routers, switches, and computers are physically connected, while Logical Topology describes how data passes from one node to another.'], accent: '#38bdf8' },
  { id: 'bus', label: '1. Bus Topology', role: 'Central Backbone', definition: 'Uses a central cable (called the main wire or backbone) to connect all devices sequentially on a LAN. Used by Ethernet systems for small networks.', explanation: ['Advantages: Easy to connect devices, requires less cable, inexpensive, easy to install for small networks.', 'Disadvantages: Entire network shuts down if the main wire breaks; hard to locate faults; slower than ring topology.'], accent: '#38bdf8' },
  { id: 'ring', label: '2. Ring Topology', role: 'Closed Loop', definition: 'Each computer is connected to exactly two other computers so messages travel in a loop (clockwise or counterclockwise).', explanation: ['Advantages: Connects over longer distances as each node regenerates signals; faster than bus networks.', 'Disadvantages: Failure in any cable or device breaks the loop and shuts down the entire network; difficult to troubleshoot.'], accent: '#fbbf24' },
  { id: 'star', label: '3. Star Topology', role: 'Central Hub / Switch', definition: 'All network devices connect to a central device (hub, switch, or router). It is the most preferred and popular topology in home networks.', explanation: ['Advantages: One malfunctioning node or cable does not affect the rest of the network; easy to set up and troubleshoot.', 'Disadvantages: If the central device fails, the entire network becomes unusable; requires more cable than bus topology.'], accent: '#34d399' },
  { id: 'tree', label: '4. Tree Topology', role: 'Star + Bus Hierarchy', definition: 'A combination of multiple star topologies joined together using a bus topology, arranged in hierarchical levels.', explanation: ['Advantages: Combines star and bus to improve future expansion; easier to maintain and trace faults.', 'Disadvantages: Requires a lot of cables; if the central hub fails, the network fails.'], accent: '#f472b6' },
  { id: 'mesh', label: '5. Mesh Topology', role: 'Full & Partial Mesh', definition: 'In a Mesh topology, devices have multiple interconnected paths: a Full Mesh connects every device directly to every other device, while a Partial Mesh connects only selected devices directly to all others.', explanation: ['Advantages: Very strong, each connection carries its own load, easy fault tracing, high security and privacy.', 'Disadvantages: Difficult installation/configuration, requires lots of wiring, high cabling cost.'], accent: '#a78bfa' },
];

function Y6W4Diagram({ note }: { note: WeeklyLessonNote }) {
  const [selected, setSelected] = useState('overview');
  useEffect(() => { setSelected('overview'); }, [note.id]);
  const active = W4_ITEMS.find((c) => c.id === selected) ?? W4_ITEMS[0];

  const lit = (id: string) => selected === 'overview' || selected === id;

  return (
    <div>
      <Y6PillSelector items={W4_ITEMS} selectedId={active.id} onSelect={setSelected} />
      <svg viewBox="0 0 820 270" role="img" aria-label="Bus, Ring, Star, Tree, and Mesh network topologies" style={{ width: '100%', height: 'auto', display: 'block', marginBottom: '0.85rem', borderRadius: '12px', background: '#0b1324', border: '1px solid rgba(148,163,184,0.22)' }}>
        <g onClick={() => setSelected('bus')} style={{ cursor: 'pointer' }} opacity={lit('bus') ? 1 : 0.36}>
          <rect x="16" y="14" width="252" height="114" rx="10" fill="rgba(15,23,42,0.9)" stroke="#38bdf8" strokeWidth={selected === 'bus' ? 2.4 : 1.2} />
          <text x="142" y="33" textAnchor="middle" fill="#38bdf8" fontSize="10.5" fontWeight="800">1. BUS TOPOLOGY</text>
          <line x1="42" y1="74" x2="242" y2="74" stroke="#38bdf8" strokeWidth="3.5" />
          <text x="142" y="67" textAnchor="middle" fill="#bae6fd" fontSize="7.5" fontWeight="700">Main Wire / Backbone</text>
          {[62, 115, 168, 221].map((x, i) => (
            <g key={x}>
              <line x1={x} y1="74" x2={x} y2="96" stroke="#7dd3fc" strokeWidth="2" />
              <circle cx={x} cy="103" r="9" fill="#0284c7" stroke="#fff" strokeWidth="1.2" />
              <text x={x} y="106" textAnchor="middle" fill="#fff" fontSize="7.5" fontWeight="800">N{i + 1}</text>
            </g>
          ))}
        </g>

        <g onClick={() => setSelected('ring')} style={{ cursor: 'pointer' }} opacity={lit('ring') ? 1 : 0.36}>
          <rect x="284" y="14" width="252" height="114" rx="10" fill="rgba(15,23,42,0.9)" stroke="#fbbf24" strokeWidth={selected === 'ring' ? 2.4 : 1.2} />
          <text x="410" y="33" textAnchor="middle" fill="#fbbf24" fontSize="10.5" fontWeight="800">2. RING TOPOLOGY</text>
          <circle cx="410" cy="80" r="32" fill="none" stroke="#fbbf24" strokeWidth="2.5" />
          {[
            [410, 48, 'N1'],
            [442, 80, 'N2'],
            [410, 112, 'N3'],
            [378, 80, 'N4'],
          ].map(([cx, cy, lbl]) => (
            <g key={String(lbl)}>
              <circle cx={Number(cx)} cy={Number(cy)} r="9.5" fill="#d97706" stroke="#fff" strokeWidth="1.2" />
              <text x={Number(cx)} y={Number(cy) + 3} textAnchor="middle" fill="#fff" fontSize="7.5" fontWeight="800">{lbl}</text>
            </g>
          ))}
        </g>

        <g onClick={() => setSelected('star')} style={{ cursor: 'pointer' }} opacity={lit('star') ? 1 : 0.36}>
          <rect x="552" y="14" width="252" height="114" rx="10" fill="rgba(15,23,42,0.9)" stroke="#34d399" strokeWidth={selected === 'star' ? 2.4 : 1.2} />
          <text x="678" y="33" textAnchor="middle" fill="#34d399" fontSize="10.5" fontWeight="800">3. STAR TOPOLOGY</text>
          {[
            [625, 52, 'N1'],
            [731, 52, 'N2'],
            [625, 108, 'N3'],
            [731, 108, 'N4'],
          ].map(([cx, cy, lbl]) => (
            <g key={String(lbl)}>
              <line x1="678" y1="80" x2={Number(cx)} y2={Number(cy)} stroke="#6ee7b7" strokeWidth="2" />
              <circle cx={Number(cx)} cy={Number(cy)} r="9" fill="#059669" stroke="#fff" strokeWidth="1.2" />
              <text x={Number(cx)} y={Number(cy) + 3} textAnchor="middle" fill="#fff" fontSize="7.5" fontWeight="800">{lbl}</text>
            </g>
          ))}
          <rect x="656" y="70" width="44" height="20" rx="5" fill="#065f46" stroke="#34d399" strokeWidth="1.6" />
          <text x="678" y="83" textAnchor="middle" fill="#fff" fontSize="7.5" fontWeight="800">HUB</text>
        </g>

        <g onClick={() => setSelected('tree')} style={{ cursor: 'pointer' }} opacity={lit('tree') ? 1 : 0.36}>
          <rect x="16" y="140" width="386" height="116" rx="10" fill="rgba(15,23,42,0.9)" stroke="#f472b6" strokeWidth={selected === 'tree' ? 2.4 : 1.2} />
          <text x="209" y="159" textAnchor="middle" fill="#f472b6" fontSize="10.5" fontWeight="800">4. TREE TOPOLOGY (Star + Bus Hierarchy)</text>
          <line x1="90" y1="176" x2="328" y2="176" stroke="#f472b6" strokeWidth="3" />
          <line x1="125" y1="176" x2="125" y2="202" stroke="#f9a8d4" strokeWidth="2" />
          <line x1="293" y1="176" x2="293" y2="202" stroke="#f9a8d4" strokeWidth="2" />
          <rect x="105" y="196" width="40" height="16" rx="4" fill="#9d174d" stroke="#f472b6" />
          <text x="125" y="207" textAnchor="middle" fill="#fff" fontSize="7" fontWeight="800">HUB 1</text>
          <rect x="273" y="196" width="40" height="16" rx="4" fill="#9d174d" stroke="#f472b6" />
          <text x="293" y="207" textAnchor="middle" fill="#fff" fontSize="7" fontWeight="800">HUB 2</text>
          {[[92, 238, 'N1'], [158, 238, 'N2']].map(([x, y, l]) => (
            <g key={String(l)}>
              <line x1="125" y1="212" x2={Number(x)} y2={Number(y)} stroke="#f9a8d4" strokeWidth="1.6" />
              <circle cx={Number(x)} cy={Number(y)} r="8.5" fill="#db2777" stroke="#fff" strokeWidth="1.1" />
              <text x={Number(x)} y={Number(y) + 3} textAnchor="middle" fill="#fff" fontSize="7" fontWeight="800">{l}</text>
            </g>
          ))}
          {[[260, 238, 'N3'], [326, 238, 'N4']].map(([x, y, l]) => (
            <g key={String(l)}>
              <line x1="293" y1="212" x2={Number(x)} y2={Number(y)} stroke="#f9a8d4" strokeWidth="1.6" />
              <circle cx={Number(x)} cy={Number(y)} r="8.5" fill="#db2777" stroke="#fff" strokeWidth="1.1" />
              <text x={Number(x)} y={Number(y) + 3} textAnchor="middle" fill="#fff" fontSize="7" fontWeight="800">{l}</text>
            </g>
          ))}
        </g>

        <g onClick={() => setSelected('mesh')} style={{ cursor: 'pointer' }} opacity={lit('mesh') ? 1 : 0.36}>
          <rect x="418" y="140" width="386" height="116" rx="10" fill="rgba(15,23,42,0.9)" stroke="#a78bfa" strokeWidth={selected === 'mesh' ? 2.4 : 1.2} />
          <text x="611" y="158" textAnchor="middle" fill="#a78bfa" fontSize="10" fontWeight="800">5. MESH TOPOLOGY (Full &amp; Partial Interconnect)</text>
          <line x1="611" y1="165" x2="611" y2="250" stroke="rgba(167,139,250,0.3)" strokeWidth="1.2" strokeDasharray="3 3" />

          {/* Left: Full Mesh (All 6 links between N1-N4) */}
          {(() => {
            const pts: [number, number, string][] = [
              [472, 181, 'N1'],
              [556, 181, 'N2'],
              [556, 225, 'N3'],
              [472, 225, 'N4'],
            ];
            const edges = [[0, 1], [1, 2], [2, 3], [3, 0], [0, 2], [1, 3]];
            return (
              <>
                {edges.map(([a, b], idx) => (
                  <line key={'fm-' + idx} x1={pts[a][0]} y1={pts[a][1]} x2={pts[b][0]} y2={pts[b][1]} stroke="#c4b5fd" strokeWidth="1.7" />
                ))}
                {pts.map(([cx, cy, lbl]) => (
                  <g key={'fm-' + lbl}>
                    <circle cx={cx} cy={cy} r="8.5" fill="#7c3aed" stroke="#fff" strokeWidth="1.2" />
                    <text x={cx} y={cy + 2.8} textAnchor="middle" fill="#fff" fontSize="7.2" fontWeight="800">{lbl}</text>
                  </g>
                ))}
              </>
            );
          })()}
          <text x="514" y="247" textAnchor="middle" fill="#ddd6fe" fontSize="8.2" fontWeight="800">Full Mesh (All linked)</text>

          {/* Right: Partial Mesh (Selective links between N1-N4) */}
          {(() => {
            const pts: [number, number, string][] = [
              [666, 181, 'N1'],
              [750, 181, 'N2'],
              [750, 225, 'N3'],
              [666, 225, 'N4'],
            ];
            const edges = [[0, 1], [0, 2], [0, 3], [1, 2]];
            return (
              <>
                {edges.map(([a, b], idx) => (
                  <line key={'pm-' + idx} x1={pts[a][0]} y1={pts[a][1]} x2={pts[b][0]} y2={pts[b][1]} stroke="#93c5fd" strokeWidth="1.7" />
                ))}
                {pts.map(([cx, cy, lbl]) => (
                  <g key={'pm-' + lbl}>
                    <circle cx={cx} cy={cy} r="8.5" fill="#4f46e5" stroke="#fff" strokeWidth="1.2" />
                    <text x={cx} y={cy + 2.8} textAnchor="middle" fill="#fff" fontSize="7.2" fontWeight="800">{lbl}</text>
                  </g>
                ))}
              </>
            );
          })()}
          <text x="708" y="247" textAnchor="middle" fill="#c7d2fe" fontSize="8.2" fontWeight="800">Partial Mesh (Some linked)</text>
        </g>
      </svg>
      <Y6ConceptCard item={active} />
    </div>
  );
}

// ============================================================================
// NOTE-Y6-W5: WORD PROCESSING
// ============================================================================
const W5_ITEMS: Y6ConceptItem[] = [
  { id: 'overview', label: 'Word Processing (Overview)', role: 'Main Definition', definition: 'Word processing is the process of creating, editing, formatting, saving, and printing documents using a computer.', explanation: ['Instead of writing everything on paper by hand, word processing software makes documents neat, easy to edit, and quick to print or share.'], examples: 'Microsoft Word, Google Docs, WordPad, WordPerfect, OpenOffice, Pages, AbiWord.', accent: '#38bdf8' },
  { id: 'formatting', label: '1. Text Formatting', role: 'Appearance & Layout', definition: 'Adjusting font style, font size, font colour, bold/italic/underline, paragraph alignment (Left, Centre, Right, Justify), line spacing, page margins, and page orientation (Portrait or Landscape).', explanation: ['Formatting changes how text and pages look so headings stand out and paragraphs stay neatly aligned.'], accent: '#34d399' },
  { id: 'editing', label: '2. Editing & Word Wrap', role: 'Text Control', definition: 'Text Editing includes copy, cut, paste, insert, and delete. Word Wrap automatically moves words that extend beyond the right margin to the next line.', explanation: ['With Word Wrap, you do not need to press Enter at the end of every line while typing a paragraph.'], accent: '#fbbf24' },
  { id: 'tools', label: '3. Proofing & Mail Merge', role: 'Smart Features', definition: 'Spell Checker compares typed words with the internal dictionary; Find and Replace swaps words across a document; Preview shows how pages look before printing; Mail Merge creates personalised letters from a form document and a list of names and addresses.', explanation: ['These built-in tools catch spelling errors quickly and save time when preparing multiple letters or reports.'], accent: '#a78bfa' },
  { id: 'pros-cons', label: '4. Advantages vs. Disadvantages', role: 'Balanced Evaluation', definition: 'Advantages: Faster and easier to correct mistakes than writing by hand; neat printed copies; easy storage and formatting. Disadvantages: Requires a computer/device to view; risk of data loss from malfunction; some symbols/equations are harder to type.', explanation: ['Saving backup copies prevents data loss while giving you clean, professional documents.'], accent: '#f472b6' },
];

function Y6W5Diagram({ note }: { note: WeeklyLessonNote }) {
  const [selected, setSelected] = useState('overview');
  useEffect(() => { setSelected('overview'); }, [note.id]);
  const active = W5_ITEMS.find((c) => c.id === selected) ?? W5_ITEMS[0];

  const cards = [
    { id: 'formatting', title: '1. Text Formatting', items: ['Font style, size & colour', 'Bold, Italic & Underline', 'Left, Centre, Right & Justify', 'Line spacing, Margins, Portrait/Landscape'], color: '#34d399' },
    { id: 'editing', title: '2. Text Editing & Word Wrap', items: ['Copy, Cut & Paste', 'Insert & Delete text', 'Word Wrap moves long lines automatically'], color: '#fbbf24' },
    { id: 'tools', title: '3. Proofing & Document Tools', items: ['Spell Checker (internal dictionary)', 'Find and Replace words', 'Print Preview before printing', 'Mail Merge for personalised letters'], color: '#a78bfa' },
    { id: 'pros-cons', title: '4. Advantages & Disadvantages', items: ['+ Fast error correction & neat prints', '+ Easy digital storage & formatting', '- Needs a device & risk of data loss'], color: '#f472b6' },
  ];

  return (
    <div>
      <Y6PillSelector items={W5_ITEMS} selectedId={active.id} onSelect={setSelected} />
      <div style={{ marginBottom: '0.7rem', padding: '0.6rem 0.8rem', borderRadius: '10px', background: 'rgba(11,19,36,0.9)', border: '1px solid rgba(56,189,248,0.28)', display: 'flex', flexWrap: 'wrap', gap: '0.4rem', alignItems: 'center' }}>
        <span style={{ fontSize: '0.73rem', fontWeight: 800, color: '#7dd3fc', textTransform: 'uppercase', marginRight: '0.25rem' }}>Software Examples:</span>
        {['Microsoft Word', 'Google Docs', 'WordPad', 'WordPerfect', 'OpenOffice', 'Pages', 'AbiWord'].map((sw) => (
          <span key={sw} style={{ fontSize: '0.76rem', padding: '0.2rem 0.55rem', borderRadius: '999px', background: 'rgba(56,189,248,0.14)', color: '#f8fafc', border: '1px solid rgba(56,189,248,0.28)' }}>{sw}</span>
        ))}
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(215px, 1fr))', gap: '0.6rem', marginBottom: '0.85rem' }}>
        {cards.map((c) => {
          const lit = selected === 'overview' || selected === c.id;
          return (
            <div key={c.id} onClick={() => setSelected(c.id)} style={{ padding: '0.78rem', borderRadius: '12px', background: 'rgba(11,19,36,0.92)', border: selected === c.id ? '1.8px solid ' + c.color : '1px solid rgba(148,163,184,0.22)', opacity: lit ? 1 : 0.42, cursor: 'pointer' }}>
              <div style={{ fontSize: '0.82rem', fontWeight: 800, color: c.color, marginBottom: '0.35rem' }}>{c.title}</div>
              {c.items.map((line) => (
                <div key={line} style={{ fontSize: '0.76rem', color: '#e2e8f0', padding: '0.18rem 0', borderBottom: '1px solid rgba(148,163,184,0.1)' }}>&bull; {line}</div>
              ))}
            </div>
          );
        })}
      </div>
      <Y6ConceptCard item={active} />
    </div>
  );
}

// ============================================================================
// NOTE-Y6-W6: MICROSOFT WORD ENVIRONMENT (8 MAIN PARTS OF THE WORD WINDOW)
// ============================================================================
const W6_ITEMS: Y6ConceptItem[] = [
  { id: 'all-word', label: 'Microsoft Word Window (All 8 Parts)', role: 'Overview', definition: 'Microsoft Word is word processing software used to create, edit, format, save, and print documents.', explanation: ['Click any of the 8 main parts of the Microsoft Word window below to inspect where it sits and what it does.'], accent: '#38bdf8' },
  { id: 'title-bar', label: '1. Title Bar', role: 'Window Part', definition: 'Displays the name of the document and the program.', explanation: ['Located at the very top of the Microsoft Word window (e.g., Document1 - Microsoft Word).'], accent: '#38bdf8' },
  { id: 'menu-bar', label: '2. Menu Bar', role: 'Window Part', definition: 'Contains menus that provide commands for working with a document.', explanation: ['Includes tabs/menus such as File, Home, Insert, Layout, References, and View.'], accent: '#34d399' },
  { id: 'toolbars', label: '3. Toolbars', role: 'Window Part', definition: 'Contain buttons and tools used to perform common tasks.', explanation: ['Quick access icons let you save, undo, redo, or print with a single click.'], accent: '#fbbf24' },
  { id: 'ribbon', label: '4. Ribbon', role: 'Window Part', definition: 'Contains groups of commands and tools used to work on a document.', explanation: ['Organizes formatting and editing tools into clear groups like Clipboard, Font, and Paragraph.'], accent: '#a78bfa' },
  { id: 'ruler', label: '5. Ruler', role: 'Window Part', definition: 'Helps to set margins and position text.', explanation: ['Runs across the top (and left edge) of the page so you can align indents and tabs accurately.'], accent: '#f472b6' },
  { id: 'document-area', label: '6. Document Area', role: 'Window Part', definition: 'The space where text is typed and edited.', explanation: ['The clean white page in the centre of the screen where you write and format your work.'], accent: '#38bdf8' },
  { id: 'scroll-bar', label: '7. Scroll Bar', role: 'Window Part', definition: 'Used to move up, down, left, or right through a document.', explanation: ['Found along the right side and bottom edge so you can view long or wide pages.'], accent: '#34d399' },
  { id: 'zoom-control', label: '8. Zoom Control', role: 'Window Part', definition: 'Used to increase or decrease the size of the document on screen.', explanation: ['Located at the bottom-right corner with minus (-), slider, and plus (+) controls (e.g., 100%).'], accent: '#fbbf24' },
];

const W6_WORD_IMG = getY6DiagImg('msWord');
const W6_PHOTOS: Y6PhotoItem[] = [
  {
    id: 'y6w6-msword-real',
    name: 'Real Microsoft Word Document Window',
    group: 'Application Screenshot',
    targets: ['all-word', 'title-bar', 'menu-bar', 'toolbars', 'ribbon', 'ruler', 'document-area', 'scroll-bar', 'zoom-control'],
    accent: '#38bdf8',
    imageLocal: W6_WORD_IMG.local,
    imageFallback: W6_WORD_IMG.fallback,
    caption: 'Real Microsoft Word window showing the blue Title Bar, Ribbon tabs and command groups, Ruler, white Document Area, Scroll Bar, and Zoom slider.',
  },
];
function Y6W6Diagram({ note }: { note: WeeklyLessonNote }) {
  const [selected, setSelected] = useState('all-word');
  useEffect(() => { setSelected('all-word'); }, [note.id]);
  const active = W6_ITEMS.find((c) => c.id === selected) ?? W6_ITEMS[0];

  const lit = (id: string) => selected === 'all-word' || selected === id;

  return (
    <div>
      <Y6PillSelector items={W6_ITEMS} selectedId={active.id} onSelect={setSelected} />
      <svg
        viewBox="0 0 860 470"
        role="img"
        aria-label="Realistic Microsoft Word window showing all 8 main parts"
        style={{
          width: '100%',
          height: 'auto',
          display: 'block',
          marginBottom: '0.85rem',
          borderRadius: '12px',
          background: '#0f172a',
          border: '1px solid rgba(148,163,184,0.3)',
        }}
      >
        <defs>
          <linearGradient id="wordTitleGrad" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#185abd" />
            <stop offset="50%" stopColor="#2b579a" />
            <stop offset="100%" stopColor="#1e40af" />
          </linearGradient>
          <linearGradient id="wordRibbonGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#ffffff" />
            <stop offset="100%" stopColor="#f3f4f6" />
          </linearGradient>
        </defs>

        {/* Outer Word Application Frame */}
        <rect x="10" y="8" width="840" height="454" rx="10" fill="#e5e7eb" stroke="#64748b" strokeWidth="1.5" />

        {/* 1. TITLE BAR (Authentic Microsoft Word Blue) */}
        <g onClick={() => setSelected('title-bar')} style={{ cursor: 'pointer' }} opacity={lit('title-bar') ? 1 : 0.36}>
          <path
            d="M 10 18 Q 10 8 20 8 L 840 8 Q 850 8 850 18 L 850 42 L 10 42 Z"
            fill="url(#wordTitleGrad)"
            stroke={selected === 'title-bar' ? '#38bdf8' : 'none'}
            strokeWidth={selected === 'title-bar' ? 2.5 : 0}
          />
          {/* Word 'W' App Icon */}
          <rect x="22" y="15" width="20" height="20" rx="3" fill="#ffffff" />
          <text x="32" y="29.5" textAnchor="middle" fill="#185abd" fontSize="13" fontWeight="900">W</text>

          {/* Centered Document Title + Part 1 Badge */}
          <text x="455" y="29" textAnchor="middle" fill="#ffffff" fontSize="12" fontWeight="700">
            Document1 - Microsoft Word
          </text>
          <rect x="556" y="16" width="84" height="18" rx="9" fill="#0ea5e9" />
          <text x="598" y="28.5" textAnchor="middle" fill="#ffffff" fontSize="9.2" fontWeight="800">1. TITLE BAR</text>

          {/* Window Controls */}
          <line x1="766" y1="26" x2="777" y2="26" stroke="#ffffff" strokeWidth="1.6" />
          <rect x="796" y="20" width="11" height="10" fill="none" stroke="#ffffff" strokeWidth="1.5" />
          <line x1="825" y1="20" x2="834" y2="29" stroke="#ffffff" strokeWidth="1.8" />
          <line x1="834" y1="20" x2="825" y2="29" stroke="#ffffff" strokeWidth="1.8" />
        </g>

        {/* 3. TOOLBARS (Quick Access Toolbar tucked on left of Title Bar) */}
        <g onClick={() => setSelected('toolbars')} style={{ cursor: 'pointer' }} opacity={lit('toolbars') ? 1 : 0.36}>
          <rect
            x="48"
            y="12"
            width="216"
            height="26"
            rx="6"
            fill={selected === 'toolbars' ? 'rgba(251, 191, 36, 0.34)' : 'rgba(255, 255, 255, 0.14)'}
            stroke={selected === 'toolbars' ? '#fbbf24' : 'rgba(255,255,255,0.35)'}
            strokeWidth={selected === 'toolbars' ? 2.2 : 1}
          />
          {/* Save Icon */}
          <rect x="57" y="18" width="13" height="13" rx="2" fill="#ffffff" />
          <rect x="60" y="19" width="7" height="4" fill="#185abd" />
          {/* Undo Icon */}
          <path d="M 85 26 C 80 26, 79 21, 84 21 L 87 21" fill="none" stroke="#ffffff" strokeWidth="1.7" />
          <polygon points="87,18 91,21 87,24" fill="#ffffff" />
          {/* Redo Icon */}
          <path d="M 101 26 C 106 26, 107 21, 102 21 L 99 21" fill="none" stroke="#cbd5e1" strokeWidth="1.7" />
          <polygon points="99,18 95,21 99,24" fill="#cbd5e1" />
          {/* Print Icon */}
          <rect x="115" y="21" width="13" height="8" rx="1.5" fill="#ffffff" />
          <rect x="118" y="17" width="7" height="4" fill="#dbeafe" />
          {/* Part 3 Badge */}
          <rect x="136" y="16" width="122" height="18" rx="9" fill="#d97706" />
          <text x="197" y="28.5" textAnchor="middle" fill="#ffffff" fontSize="9.2" fontWeight="800">3. TOOLBARS (QAT)</text>
        </g>

        {/* 2. MENU BAR (File | Home | Insert | Design | Layout | References | Review | View) */}
        <g onClick={() => setSelected('menu-bar')} style={{ cursor: 'pointer' }} opacity={lit('menu-bar') ? 1 : 0.36}>
          <rect
            x="10"
            y="42"
            width="840"
            height="28"
            fill={selected === 'menu-bar' ? '#dcfce7' : '#ffffff'}
            stroke={selected === 'menu-bar' ? '#16a34a' : 'none'}
            strokeWidth={selected === 'menu-bar' ? 2.2 : 0}
          />
          <rect x="16" y="45" width="46" height="22" rx="3" fill="#185abd" />
          <text x="39" y="60" textAnchor="middle" fill="#ffffff" fontSize="11" fontWeight="700">File</text>

          <text x="86" y="60" textAnchor="middle" fill="#185abd" fontSize="11" fontWeight="800">Home</text>
          <rect x="68" y="66" width="36" height="3" rx="1.5" fill="#185abd" />

          {[
            ['Insert', 136],
            ['Design', 190],
            ['Layout', 246],
            ['References', 314],
            ['Mailings', 382],
            ['Review', 442],
            ['View', 494],
          ].map(([tab, tx]) => (
            <text key={String(tab)} x={Number(tx)} y="60" textAnchor="middle" fill="#334155" fontSize="11" fontWeight="600">
              {tab}
            </text>
          ))}

          <rect x="698" y="47" width="138" height="18" rx="9" fill="#059669" />
          <text x="767" y="59.5" textAnchor="middle" fill="#ffffff" fontSize="9.2" fontWeight="800">2. MENU BAR (Tabs)</text>
          <line x1="10" y1="70" x2="850" y2="70" stroke="#cbd5e1" strokeWidth="1.2" />
        </g>

        {/* 4. RIBBON (Clipboard, Font, Paragraph, Styles Command Groups) */}
        <g onClick={() => setSelected('ribbon')} style={{ cursor: 'pointer' }} opacity={lit('ribbon') ? 1 : 0.36}>
          <rect
            x="10"
            y="70"
            width="840"
            height="88"
            fill="url(#wordRibbonGrad)"
            stroke={selected === 'ribbon' ? '#7c3aed' : 'none'}
            strokeWidth={selected === 'ribbon' ? 2.6 : 0}
          />
          <line x1="10" y1="158" x2="850" y2="158" stroke="#94a3b8" strokeWidth="1.3" />

          {/* Group 1: Clipboard */}
          <rect x="20" y="77" width="34" height="44" rx="4" fill="#fef3c7" stroke="#d97706" strokeWidth="1.2" />
          <rect x="28" y="74" width="18" height="6" rx="2" fill="#92400e" />
          <rect x="26" y="88" width="22" height="25" rx="2" fill="#ffffff" stroke="#94a3b8" strokeWidth="1" />
          <text x="37" y="131" textAnchor="middle" fill="#1e293b" fontSize="9" fontWeight="700">Paste</text>
          <text x="64" y="92" fill="#334155" fontSize="9.5" fontWeight="700">&#9986; Cut</text>
          <text x="64" y="110" fill="#334155" fontSize="9.5" fontWeight="700">&#10697; Copy</text>
          <text x="56" y="151" textAnchor="middle" fill="#64748b" fontSize="8.5" fontWeight="700">Clipboard</text>
          <line x1="104" y1="76" x2="104" y2="152" stroke="#cbd5e1" strokeWidth="1.2" />

          {/* Group 2: Font */}
          <rect x="114" y="78" width="112" height="22" rx="3" fill="#ffffff" stroke="#cbd5e1" strokeWidth="1.1" />
          <text x="122" y="93" fill="#0f172a" fontSize="10" fontWeight="600">Calibri (Body)</text>
          <text x="216" y="93" fill="#64748b" fontSize="9">&#9662;</text>

          <rect x="230" y="78" width="42" height="22" rx="3" fill="#ffffff" stroke="#cbd5e1" strokeWidth="1.1" />
          <text x="242" y="93" fill="#0f172a" fontSize="10" fontWeight="700">12</text>
          <text x="263" y="93" fill="#64748b" fontSize="9">&#9662;</text>

          {/* B I U S A Buttons */}
          <rect x="114" y="106" width="24" height="22" rx="3" fill="#dbeafe" stroke="#2563eb" strokeWidth="1.1" />
          <text x="126" y="121" textAnchor="middle" fill="#1d4ed8" fontSize="11.5" fontWeight="900">B</text>
          <rect x="142" y="106" width="24" height="22" rx="3" fill="#ffffff" stroke="#cbd5e1" strokeWidth="1" />
          <text x="154" y="121" textAnchor="middle" fill="#0f172a" fontSize="11.5" fontStyle="italic" fontWeight="700">I</text>
          <rect x="170" y="106" width="24" height="22" rx="3" fill="#ffffff" stroke="#cbd5e1" strokeWidth="1" />
          <text x="182" y="121" textAnchor="middle" fill="#0f172a" fontSize="11.5" fontWeight="700" textDecoration="underline">U</text>
          <rect x="200" y="106" width="32" height="22" rx="3" fill="#ffffff" stroke="#cbd5e1" strokeWidth="1" />
          <text x="216" y="120" textAnchor="middle" fill="#0f172a" fontSize="11" fontWeight="800">A</text>
          <rect x="206" y="122" width="20" height="3.5" fill="#ef4444" />
          <text x="193" y="151" textAnchor="middle" fill="#64748b" fontSize="8.5" fontWeight="700">Font</text>
          <line x1="282" y1="76" x2="282" y2="152" stroke="#cbd5e1" strokeWidth="1.2" />

          {/* Group 3: Paragraph */}
          <rect x="292" y="78" width="26" height="22" rx="3" fill="#ffffff" stroke="#cbd5e1" strokeWidth="1" />
          <text x="305" y="93" textAnchor="middle" fill="#0f172a" fontSize="11" fontWeight="800">&bull;&#8801;</text>
          <rect x="322" y="78" width="26" height="22" rx="3" fill="#ffffff" stroke="#cbd5e1" strokeWidth="1" />
          <text x="335" y="93" textAnchor="middle" fill="#0f172a" fontSize="10" fontWeight="800">1&#8801;</text>
          <rect x="352" y="78" width="44" height="22" rx="3" fill="#ffffff" stroke="#cbd5e1" strokeWidth="1" />
          <text x="374" y="93" textAnchor="middle" fill="#334155" fontSize="9.5" fontWeight="700">&#8597; 1.5</text>

          {/* Align Left / Center / Right / Justify */}
          {[
            ['L', 292, true],
            ['C', 319, false],
            ['R', 346, false],
            ['J', 373, false],
          ].map(([lbl, bx, act]) => (
            <g key={String(lbl)}>
              <rect
                x={Number(bx)}
                y="106"
                width="23"
                height="22"
                rx="3"
                fill={act ? '#dbeafe' : '#ffffff'}
                stroke={act ? '#2563eb' : '#cbd5e1'}
                strokeWidth="1"
              />
              <line x1={Number(bx) + 5} y1="112" x2={Number(bx) + 18} y2="112" stroke="#1e293b" strokeWidth="1.5" />
              <line x1={Number(bx) + 5} y1="117" x2={Number(bx) + 14} y2="117" stroke="#1e293b" strokeWidth="1.5" />
              <line x1={Number(bx) + 5} y1="122" x2={Number(bx) + 17} y2="122" stroke="#1e293b" strokeWidth="1.5" />
            </g>
          ))}
          <text x="344" y="151" textAnchor="middle" fill="#64748b" fontSize="8.5" fontWeight="700">Paragraph</text>
          <line x1="406" y1="76" x2="406" y2="152" stroke="#cbd5e1" strokeWidth="1.2" />

          {/* Group 4: Styles */}
          <rect x="416" y="78" width="66" height="48" rx="4" fill="#ffffff" stroke="#2563eb" strokeWidth="1.4" />
          <text x="449" y="102" textAnchor="middle" fill="#0f172a" fontSize="11.5" fontWeight="700">AaBbCc</text>
          <text x="449" y="119" textAnchor="middle" fill="#475569" fontSize="8.8" fontWeight="700">Normal</text>

          <rect x="488" y="78" width="66" height="48" rx="4" fill="#ffffff" stroke="#cbd5e1" strokeWidth="1" />
          <text x="521" y="102" textAnchor="middle" fill="#185abd" fontSize="12" fontWeight="800">AaBbCc</text>
          <text x="521" y="119" textAnchor="middle" fill="#475569" fontSize="8.8" fontWeight="700">Heading 1</text>
          <text x="485" y="151" textAnchor="middle" fill="#64748b" fontSize="8.5" fontWeight="700">Styles</text>
          <line x1="564" y1="76" x2="564" y2="152" stroke="#cbd5e1" strokeWidth="1.2" />

          {/* Part 4 Badge */}
          <rect x="578" y="84" width="254" height="54" rx="9" fill="#ede9fe" stroke="#7c3aed" strokeWidth="1.5" />
          <rect x="645" y="91" width="120" height="19" rx="9.5" fill="#7c3aed" />
          <text x="705" y="104" textAnchor="middle" fill="#ffffff" fontSize="10" fontWeight="800">4. RIBBON</text>
          <text x="705" y="126" textAnchor="middle" fill="#4c1d95" fontSize="9.5" fontWeight="700">
            Groups of formatting &amp; editing tools
          </text>
        </g>

        {/* 5. RULER (Top Horizontal Ruler with Margin Shading & Indent Sliders) */}
        <g onClick={() => setSelected('ruler')} style={{ cursor: 'pointer' }} opacity={lit('ruler') ? 1 : 0.36}>
          <rect x="10" y="158" width="816" height="24" fill="#f1f5f9" />
          {/* White Page Ruler Span */}
          <rect
            x="96"
            y="161"
            width="644"
            height="18"
            rx="2"
            fill="#ffffff"
            stroke={selected === 'ruler' ? '#db2777' : '#94a3b8'}
            strokeWidth={selected === 'ruler' ? 2.2 : 1}
          />
          {/* Left & Right Margin Shaded Regions */}
          <rect x="96" y="161" width="68" height="18" fill="#cbd5e1" />
          <rect x="672" y="161" width="68" height="18" fill="#cbd5e1" />
          {/* Ruler Numbers & Ticks */}
          {[1, 2, 3, 4, 5, 6, 7].map((num, idx) => {
            const rx = 188 + idx * 72;
            return (
              <g key={num}>
                <text x={rx} y="173.5" textAnchor="middle" fill="#334155" fontSize="9.2" fontWeight="700">
                  {num}
                </text>
                <line x1={rx - 36} y1="167" x2={rx - 36} y2="173" stroke="#64748b" strokeWidth="1" />
                <line x1={rx - 18} y1="169" x2={rx - 18} y2="172" stroke="#94a3b8" strokeWidth="1" />
                <line x1={rx + 18} y1="169" x2={rx + 18} y2="172" stroke="#94a3b8" strokeWidth="1" />
              </g>
            );
          })}
          {/* Indent Triangle Markers */}
          <polygon points="164,161 170,167 158,167" fill="#ffffff" stroke="#334155" strokeWidth="1.2" />
          <polygon points="672,179 678,173 666,173" fill="#ffffff" stroke="#334155" strokeWidth="1.2" />

          <rect x="746" y="161" width="76" height="18" rx="9" fill="#db2777" />
          <text x="784" y="173.5" textAnchor="middle" fill="#ffffff" fontSize="9" fontWeight="800">5. RULER</text>
        </g>

        {/* Left Vertical Ruler Strip */}
        <rect x="10" y="182" width="22" height="252" fill="#f1f5f9" />
        <rect x="13" y="192" width="15" height="232" fill="#ffffff" stroke="#cbd5e1" strokeWidth="1" />
        {[1, 2, 3, 4].map((n, i) => (
          <text key={n} x="20.5" y={222 + i * 52} textAnchor="middle" fill="#64748b" fontSize="8.5" fontWeight="700">
            {n}
          </text>
        ))}

        {/* 6. DOCUMENT AREA (Crisp White Page with Formatted School Document & Cursor) */}
        <g onClick={() => setSelected('document-area')} style={{ cursor: 'pointer' }} opacity={lit('document-area') ? 1 : 0.36}>
          {/* Page Drop Shadow */}
          <rect x="100" y="194" width="644" height="232" rx="3" fill="#94a3b8" opacity="0.45" />
          {/* White A4 Sheet */}
          <rect
            x="96"
            y="190"
            width="644"
            height="232"
            rx="2"
            fill="#ffffff"
            stroke={selected === 'document-area' ? '#0284c7' : '#94a3b8'}
            strokeWidth={selected === 'document-area' ? 3 : 1.2}
          />
          {/* Subtle Margin Guides */}
          <line x1="164" y1="190" x2="164" y2="422" stroke="#e2e8f0" strokeWidth="1" strokeDasharray="3 3" />
          <line x1="672" y1="190" x2="672" y2="422" stroke="#e2e8f0" strokeWidth="1" strokeDasharray="3 3" />

          {/* Part 6 Badge in Top-Right of Page */}
          <rect x="524" y="200" width="140" height="20" rx="10" fill="#0284c7" />
          <text x="594" y="213.5" textAnchor="middle" fill="#ffffff" fontSize="9.5" fontWeight="800">6. DOCUMENT AREA</text>

          {/* Realistic Formatted Word Document Content */}
          <text x="164" y="224" fill="#185abd" fontSize="15" fontWeight="900">
            OUR SCHOOL ICT LABORATORY
          </text>
          <line x1="164" y1="231" x2="430" y2="231" stroke="#93c5fd" strokeWidth="2" />

          <text x="164" y="253" fill="#1e293b" fontSize="11" fontWeight="600">
            Microsoft Word allows students to type, edit, and format neat documents.
          </text>
          <text x="164" y="272" fill="#1e293b" fontSize="11" fontWeight="600">
            You can change font styles, align paragraphs, and check spelling before printing.
          </text>

          <text x="178" y="298" fill="#0f172a" fontSize="10.8" fontWeight="700">
            &bull; Bold, Italic, and Underline make headings stand out clearly.
          </text>
          <text x="178" y="317" fill="#0f172a" fontSize="10.8" fontWeight="700">
            &bull; Word Wrap moves text to the next line automatically.
          </text>
          <text x="178" y="336" fill="#0f172a" fontSize="10.8" fontWeight="700">
            &bull; Save your work regularly on the computer.
          </text>
          {/* Blinking Text Insertion Cursor */}
          <line x1="421" y1="324" x2="421" y2="340" stroke="#185abd" strokeWidth="2.2" />

          <rect x="164" y="356" width="508" height="44" rx="7" fill="#eff6ff" stroke="#bfdbfe" strokeWidth="1.2" />
          <text x="418" y="375" textAnchor="middle" fill="#1e3a8a" fontSize="10.5" fontWeight="800">
            White Typing Page (Workspace)
          </text>
          <text x="418" y="391" textAnchor="middle" fill="#334155" fontSize="9.5" fontWeight="600">
            Click any of the 8 labelled parts of this Microsoft Word window to inspect its function.
          </text>
        </g>

        {/* 7. SCROLL BAR (Right Vertical Scroll Track + Thumb) */}
        <g onClick={() => setSelected('scroll-bar')} style={{ cursor: 'pointer' }} opacity={lit('scroll-bar') ? 1 : 0.36}>
          <rect
            x="826"
            y="158"
            width="24"
            height="276"
            fill="#f1f5f9"
            stroke={selected === 'scroll-bar' ? '#059669' : '#cbd5e1'}
            strokeWidth={selected === 'scroll-bar' ? 2.4 : 1.1}
          />
          {/* Up & Down Scroll Arrows */}
          <polygon points="838,165 833,172 843,172" fill="#475569" />
          <polygon points="838,427 833,420 843,420" fill="#475569" />
          {/* Scroll Thumb */}
          <rect x="831" y="196" width="14" height="92" rx="7" fill="#059669" />
          <text x="838" y="236" textAnchor="middle" fill="#ffffff" fontSize="8.5" fontWeight="900">7</text>
          <text x="838" y="314" textAnchor="middle" fill="#047857" fontSize="7.2" fontWeight="800">SCROLL</text>
          <text x="838" y="324" textAnchor="middle" fill="#047857" fontSize="7.2" fontWeight="800">BAR</text>
        </g>

        {/* Bottom Word Blue Status Bar */}
        <path d="M 10 434 L 850 434 L 850 452 Q 850 462 840 462 L 20 462 Q 10 462 10 452 Z" fill="#185abd" />
        <text x="26" y="452" fill="#e0f2fe" fontSize="10" fontWeight="700">
          Page 1 of 1 &nbsp;&nbsp;|&nbsp;&nbsp; 48 words &nbsp;&nbsp;|&nbsp;&nbsp; English (UK)
        </text>

        {/* 8. ZOOM CONTROL (Bottom-Right Slider & Percentage) */}
        <g onClick={() => setSelected('zoom-control')} style={{ cursor: 'pointer' }} opacity={lit('zoom-control') ? 1 : 0.36}>
          <rect
            x="536"
            y="437"
            width="304"
            height="22"
            rx="6"
            fill={selected === 'zoom-control' ? 'rgba(251, 191, 36, 0.35)' : 'rgba(255, 255, 255, 0.14)'}
            stroke={selected === 'zoom-control' ? '#fbbf24' : 'rgba(255,255,255,0.4)'}
            strokeWidth={selected === 'zoom-control' ? 2.2 : 1}
          />
          <rect x="544" y="440" width="126" height="16" rx="8" fill="#d97706" />
          <text x="607" y="451" textAnchor="middle" fill="#ffffff" fontSize="8.8" fontWeight="800">8. ZOOM CONTROL</text>

          <text x="684" y="452" textAnchor="middle" fill="#ffffff" fontSize="12" fontWeight="900">&minus;</text>
          <line x1="696" y1="448" x2="774" y2="448" stroke="#bfdbfe" strokeWidth="2" />
          <rect x="733" y="442" width="4" height="12" rx="1.5" fill="#ffffff" />
          <text x="786" y="452" textAnchor="middle" fill="#ffffff" fontSize="12" fontWeight="900">+</text>
          <text x="818" y="452" textAnchor="middle" fill="#ffffff" fontSize="10" fontWeight="800">100%</text>
        </g>
      </svg>
      <Y6RealPhotoGallery title="Real Microsoft Word Screenshot" items={W6_PHOTOS} activeTarget={active.id} />
      <Y6ConceptCard item={active} />
    </div>
  );
}

export function isYear6Note(note?: WeeklyLessonNote): boolean {
  return Boolean(note && typeof note.id === 'string' && note.id.startsWith('NOTE-Y6-'));
}

export function Year6LessonDiagram({ note }: { note: WeeklyLessonNote }) {
  return (
    <div
      style={{
        marginTop: '1rem',
        marginBottom: '1rem',
        padding: '1rem',
        borderRadius: '14px',
        background: 'rgba(15, 23, 42, 0.75)',
        border: '1px solid rgba(148, 163, 184, 0.24)',
      }}
    >
      <div
        style={{
          fontSize: '0.75rem',
          fontWeight: 800,
          textTransform: 'uppercase',
          letterSpacing: '0.06em',
          color: '#7dd3fc',
          marginBottom: '0.65rem',
        }}
      >
        Visual Diagram &middot; {note.topic}
      </div>

      {note.id === 'NOTE-Y6-W1' && <Y6W1Diagram note={note} />}
      {note.id === 'NOTE-Y6-W2' && <Y6W2Diagram note={note} />}
      {note.id === 'NOTE-Y6-W3' && <Y6W3Diagram note={note} />}
      {note.id === 'NOTE-Y6-W4' && <Y6W4Diagram note={note} />}
      {note.id === 'NOTE-Y6-W5' && <Y6W5Diagram note={note} />}
      {note.id === 'NOTE-Y6-W6' && <Y6W6Diagram note={note} />}
    </div>
  );
}
