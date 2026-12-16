/* ==========================================================================
   MÉMO EXPRESS & BLOCS D'AJOUT RAPIDE POUR LA FICHE A4
   ========================================================================== */

window.MEMO_BLOCKS = [
  {
    id: 'memo_powers', cat: 'cidr', quickKey: 'powers',
    title: 'Puissances de 2 & Poids des 8 bits (Sans calculatrice)',
    ficheNote: '2⁰=1 | 2¹=2 | 2²=4 | 2³=8 | 2⁴=16 | 2⁵=32 | 2⁶=64 | 2⁷=128 | 2⁸=256 | 2⁹=512 | 2¹⁰=1024 | 2¹¹=2048 | 2¹²=4096 | 2¹³=8192 | 2¹⁴=16384 | 2¹⁵=32768 | 2¹⁶=65536.\nPoids octet : 128 | 64 | 32 | 16 | 8 | 4 | 2 | 1. Octet masque : 128, 192, 224, 240, 248, 252, 254, 255.',
    html: `
      <table class="data-table">
        <tr><th>2⁰–2⁷</th><td class="mono-cell">1 · 2 · 4 · 8 · 16 · 32 · 64 · 128</td></tr>
        <tr><th>2⁸–2¹²</th><td class="mono-cell">256 · 512 · 1024 · 2048 · 4096</td></tr>
        <tr><th>2¹³–2¹⁶</th><td class="mono-cell">8192 · 16384 · 32768 · 65536</td></tr>
        <tr><th>Masque (1..8 bits à 1)</th><td class="mono-cell">128 · 192 · 224 · 240 · 248 · 252 · 254 · 255</td></tr>
      </table>`
  },
  {
    id: 'memo_cidr', cat: 'cidr', quickKey: 'cidr',
    title: 'Table CIDR /24 à /30 & Formules FLSM / VLSM',
    ficheNote: '/24 (.0, 254 hôtes, 1 SR) | /25 (.128, pas 128, 126 hôtes, 2 SR) | /26 (.192, pas 64, 62 hôtes, 4 SR) | /27 (.224, pas 32, 30 hôtes, 8 SR) | /28 (.240, pas 16, 14 hôtes, 16 SR) | /29 (.248, pas 8, 6 hôtes, 32 SR) | /30 (.252, pas 4, 2 hôtes, 64 SR — liens R-R).\nFormules : /a→/b = 2^(b−a) SR | Hôtes utiles = 2^h−2 | VLSM : TOUJOURS trier du PLUS GRAND besoin (passerelle incluse !) au plus petit.',
    html: `
      <table class="data-table">
        <thead><tr><th>/n</th><th>Masque (.x)</th><th>Pas</th><th>Hôtes utiles</th><th>SR /24</th></tr></thead>
        <tbody>
          <tr><td class="mono-cell">/24</td><td class="mono-cell">.0</td><td>256</td><td>254</td><td>1</td></tr>
          <tr><td class="mono-cell">/25</td><td class="mono-cell">.128</td><td>128</td><td>126</td><td>2</td></tr>
          <tr><td class="mono-cell">/26</td><td class="mono-cell">.192</td><td>64</td><td>62</td><td>4</td></tr>
          <tr><td class="mono-cell">/27</td><td class="mono-cell">.224</td><td>32</td><td>30</td><td>8</td></tr>
          <tr><td class="mono-cell">/28</td><td class="mono-cell">.240</td><td>16</td><td>14</td><td>16</td></tr>
          <tr><td class="mono-cell">/29</td><td class="mono-cell">.248</td><td>8</td><td>6</td><td>32</td></tr>
          <tr><td class="mono-cell">/30</td><td class="mono-cell">.252</td><td>4</td><td>2 (R-R)</td><td>64</td></tr>
        </tbody>
      </table>`
  },
  {
    id: 'memo_proto', cat: 'proto', quickKey: 'icmp',
    title: 'Protocoles IPv4, Codes ICMP, Plages Privées & DHCP',
    ficheNote: 'IPv4 Proto : 1=ICMP, 6=TCP, 17=UDP. Version=0100. DS=ex-ToS (QoS).\nICMP Dest Unreachable : 0=Réseau, 1=Hôte, 2=Protocole, 3=Port. Echo Req=Type 8, Reply=Type 0. Time Exceeded (TTL=0) → traceroute.\nPrivées RFC 1918 : 10.0.0.0/8 | 172.16.0.0/12 (172.16–31) | 192.168.0.0/16. Loopback=127.0.0.1 | APIPA=169.254.0.0/16.\nDHCP (UDP 67 srv / 68 cli) : DORA (DISCOVER 0.0.0.0→255.255.255.255 → OFFER yiaddr → REQUEST → ACK) ; Renouvellement : REQUEST unicast → ACK.',
    html: `
      <ul>
        <li><strong>IPv4 Protocole</strong> : <code>1</code> = ICMP · <code>6</code> = TCP · <code>17</code> = UDP · Version = <code>0100</code>.</li>
        <li><strong>ICMP Dest Unreachable</strong> : <code>0</code> Réseau · <code>1</code> Hôte · <code>2</code> Protocole · <code>3</code> Port.</li>
        <li><strong>ICMP Echo</strong> : Request = Type <code>8</code> / Code <code>0</code> · Reply = Type <code>0</code> / Code <code>0</code> (Couche 3 → <strong>pas de port !</strong>).</li>
        <li><strong>Privées RFC 1918</strong> : <code>10.0.0.0/8</code> · <code>172.16.0.0/12</code> (172.16–31) · <code>192.168.0.0/16</code>.</li>
        <li><strong>Spéciales</strong> : <code>127.0.0.1</code> (Loopback) · <code>169.254.0.0/16</code> (APIPA).</li>
        <li><strong>DHCP</strong> : UDP <code>67</code> (srv) / <code>68</code> (cli). Init : <code>DISCOVER</code> (<code>0.0.0.0→255.255.255.255</code>) → <code>OFFER</code> → <code>REQUEST</code> → <code>ACK</code>. Renouv : <code>REQUEST</code> (unicast) → <code>ACK</code>.</li>
      </ul>`
  },
  {
    id: 'memo_osi_l2', cat: 'proto',
    title: 'OSI, Switch (Table CAM), Paquet vs Trame & ARP',
    ficheNote: 'OSI : C7 App / C6 Prés (format, chiffr., comp.) / C5 Sess / C4 Transp (ports, segm.) / C3 Rés (IP, routage) / C2 Liaison (MAC, trame) / C1 Phys (bits).\nMAC = 48 bits = 12 hexa (OUI = 24 bits). Switch : apprend MAC SOURCE, commute sur MAC DEST ; broadcast/inconnu = N−1 ports.\nPaquet vs Trame : IP src/dst FIXES bout en bout ; MAC changent à chaque saut (Local=hôte, Distant 1er saut=Passerelle).\nARP : Requête Broadcast FF:FF:FF:FF:FF:FF (Target MAC 00:00:00:00:00:00), Réponse Unicast. Routeur ne relaie JAMAIS ARP.',
    html: `
      <ul>
        <li><strong>Switch (Table CAM)</strong> : apprend sur <code>MAC SOURCE</code> ; transfère selon <code>MAC DEST</code> ; flooding = <code>N − 1</code> ports.</li>
        <li><strong>Trame 802.3</strong> : Préambule 7o + SFD 1o (<code>10101011</code>) + MAC 6o/6o + Type/Long 2o + Data + FCS CRC 4o (64–1518 octets).</li>
        <li><strong>Paquet vs Trame</strong> : IP fixes bout en bout ; MAC changent à chaque saut (distant saut 1 → MAC passerelle).</li>
        <li><strong>ARP</strong> : Requête en <strong>Broadcast</strong> (<code>FF:FF:FF:FF:FF:FF</code>, Target MAC <code>00:00:00:00:00:00</code>) ; Réponse en <strong>Unicast</strong>.</li>
      </ul>`
  },
  {
    id: 'memo_linux', cat: 'linux', quickKey: 'linux',
    title: 'TP1–TP4 : Linux, Windows/PowerShell, Netcat, iptables & arpspoof',
    ficheNote: 'Linux IP : ip -c a | ip -c r | ip addr add IP/n dev IF | ip link set IF up | ip route add default via GW dev IF | ping -c 4 IP.\nRoutage noyau : sysctl net.ipv4.ip_forward | sysctl -w net.ipv4.ip_forward=1.\nNetcat : srv nc -l -p PORT | cli nc IP PORT. Ports : 0-1023 well-known, 1024-49151 registered, 49152-65535 dynamiques.\niptables : -F/-X/-L/-t nat -L | -P FORWARD DROP | --state ESTABLISHED,RELATED | POSTROUTING MASQUERADE (IP dyn) vs SNAT --to IP (IP fixe) | PREROUTING DNAT --to-destination IP_int (+ FORWARD ACCEPT).\nARP/Sniff : ip n / arp -a | ip -4 neigh flush dev IF / arp -d | watch -n 1 ip n | tcpdump -i IF -A -s65535 -v | arpspoof -i IF -t IP_Victime IP_Usurpée (ip_forward=1 → MITM, 0 → DoS).',
    html: `
      <ul>
        <li><strong>IP Linux</strong> : <code>ip -c a</code> · <code>ip -c r</code> · <code>ip addr add IP/n dev IF</code> · <code>ip link set IF up</code> · <code>ip route add default via GW dev IF</code></li>
        <li><strong>IP Windows</strong> : <code>ipconfig /all</code> · <code>route print</code> · <code>tracert IP</code> · PowerShell : <code>Get-NetAdapter</code>, <code>New-NetIPAddress</code>, <code>Get-NetRoute</code></li>
        <li><strong>Routage Linux</strong> : <code>sysctl -w net.ipv4.ip_forward=1</code> (<code>/proc/sys/net/ipv4/ip_forward</code>)</li>
        <li><strong>Netcat (TP3)</strong> : serveur <code>nc -l -p PORT</code> · client <code>nc IP PORT</code></li>
        <li><strong>iptables NAT (TP3)</strong> : <code>POSTROUTING -j MASQUERADE</code> (IP dyn) vs <code>SNAT --to IP</code> (IP fixe) · <code>PREROUTING -j DNAT --to-destination IP_int</code> (+ règle <code>FORWARD</code>)</li>
        <li><strong>ARP / MITM (TP4)</strong> : <code>ip n</code> · <code>arp -a</code> · <code>watch -n 1 ip n</code> · <code>tcpdump -i IF -A -s65535 -v</code> · <code>arpspoof -i IF -t IP_Victime IP_Cible</code></li>
      </ul>`
  },
  {
    id: 'memo_cisco', cat: 'cisco', quickKey: 'cisco',
    title: 'TP2 & TP5–TP8 : Cisco IOS (Modes, Routage, Sécurité, SSH, DHCP, PAT, Reset)',
    ficheNote: 'Console : câble bleu RS-232, PuTTY Serial 9600 bps. 5 modes : > | # | (config)# | (config-if)# | (config-line)#.\nBase : enable | conf t | no ip domain lookup | hostname R1 | copy running-config startup-config | show ip interface brief | show ip route.\nInterface : int g0/0/0 | ip address IP MASK | no shutdown.\nRoutage : ip route <Net> <Mask> <NextHop> | Défaut (4 zéros) : ip route 0.0.0.0 0.0.0.0 <NextHop>.\nSécurité/SSH : security passwords min-length 10 | enable secret MDP | banner motd #Msg# | line console 0 (password, exec-timeout m s, login, logging synchronous) | line vty 0 4 (transport input ssh, login local) | ip domain-name network.fr | username admin privilege 15 secret MDP | crypto key generate rsa general-keys modulus 2048.\nDHCP : ip dhcp excluded-address IP | ip dhcp pool NOM | network NET MASK | default-router GW | show ip dhcp binding.\nPAT : access-list 1 permit NET 0.0.0.255 | ip nat inside source list 1 interface g0/0/1 overload | ip nat inside / outside | show ip nat translations.\nReset 4321 : erase startup-config → reload (Save? NO!). Oubli MDP ROMMON : confreg 0x2142 → reset → erase startup-config → config-register 0x2102 → reload.',
    html: `
      <ul>
        <li><strong>Console</strong> : câble bleu RS-232 · PuTTY <code>Serial</code> · <code>9600 bps</code> · 5 modes : <code>&gt;</code>, <code>#</code>, <code>(config)#</code>, <code>(config-if)#</code>, <code>(config-line)#</code>.</li>
        <li><strong>Interfaces & Routes</strong> : <code>ip address IP MASK</code> + <code>no shutdown</code> · <code>ip route Net Mask NextHop</code> · Défaut : <code>ip route 0.0.0.0 0.0.0.0 NextHop</code>.</li>
        <li><strong>Sécurité & SSH</strong> : <code>security passwords min-length 10</code> · <code>enable secret</code> · <code>line vty 0 4</code> (<code>transport input ssh</code>, <code>login local</code>) · <code>ip domain-name</code> · <code>username ... privilege 15 secret</code> · <code>crypto key generate rsa general-keys modulus 2048</code>.</li>
        <li><strong>DHCP Cisco (TP7–8)</strong> : <code>ip dhcp excluded-address</code> · <code>ip dhcp pool</code> · <code>network</code> · <code>default-router</code> · <code>show ip dhcp binding</code>.</li>
        <li><strong>PAT Cisco (TP7)</strong> : <code>access-list 1 permit NET 0.0.0.255</code> · <code>ip nat inside source list 1 interface g0/0/1 overload</code> · <code>ip nat inside/outside</code>.</li>
        <li><strong>Reset 4321</strong> : <code>erase startup-config</code> → <code>reload</code> (Save? <strong>no</strong>). ROMMON oubli MDP : <code>confreg 0x2142</code> → <code>reset</code> → <code>erase</code> → <code>config-register 0x2102</code>.</li>
      </ul>`
  }
];
