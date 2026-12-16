/* ==========================================================================
   BANQUE EXHAUSTIVE TRAVAUX PRATIQUES — TP1 À TP8 + ACTIVITÉ ARP + FICHES
   Couvre 100 % des manipulations, commandes Linux/Windows/Cisco et analyses
   ========================================================================== */

window.TP_QUESTIONS = [
  // ======================== TP1 : PARAMÉTRAGE IP, HUB/SWITCH, TELNET/SSH, ICMP ========================
  {
    id: 'tp1_01', topic: 'tp1', type: 'match', diff: 2,
    prompt: 'TP1 & Fiche Configuration IP — Associez chaque commande Linux ou Windows/PowerShell à sa fonction exacte.',
    choices: [
      'ip -c a',
      'ip addr add 192.168.1.10/24 dev ens33',
      'ip link set ens33 up',
      'ip route add default via 192.168.1.254 dev ens33',
      'New-NetIPAddress -InterfaceAlias "Ethernet" -IPAddress ...'
    ],
    rows: [
      { label: 'Afficher les interfaces réseau, adresses IP et MAC en couleur sous Linux', answer: 'ip -c a' },
      { label: 'Attribuer une adresse IPv4 et son préfixe à une interface sous Linux CLI', answer: 'ip addr add 192.168.1.10/24 dev ens33' },
      { label: 'Activer (allumer) une interface réseau sous Linux CLI', answer: 'ip link set ens33 up' },
      { label: 'Configurer la passerelle par défaut sous Linux CLI', answer: 'ip route add default via 192.168.1.254 dev ens33' },
      { label: 'Configurer une adresse IP statique sous Windows PowerShell', answer: 'New-NetIPAddress -InterfaceAlias "Ethernet" -IPAddress ...' }
    ],
    explanation: 'Commandes essentielles du TP1 et de la fiche « IP Address Configuration.pdf » : `ip -c a` (affichage), `ip addr add IP/n dev IF`, `ip link set IF up`, `ip route add default via GW dev IF`. Sous Windows PowerShell : `Get-NetAdapter`, `Get-NetIPAddress`, `New-NetIPAddress`, `Set-DnsClientServerAddress`, `Get-NetRoute`.',
    ficheTitle: 'Commandes Config IP — Linux & PowerShell (TP1)',
    ficheNote: 'Linux: ip -c a | ip -c r | ip addr add IP/n dev IF | ip link set IF up | ip route add default via GW dev IF. Win: ipconfig | Get-NetAdapter | New-NetIPAddress | Get-NetRoute.'
  },
  {
    id: 'tp1_02', topic: 'tp1', type: 'single', diff: 1,
    prompt: 'TP1 — Dans les énoncés Linux du TP1, que signifient respectivement les prompts `%` et `#` ?',
    options: [
      '% = administrateur (root), # = simple utilisateur',
      '% = simple utilisateur (user), # = administrateur (root)',
      '% = routeur Cisco, # = switch Cisco',
      '% = Windows PowerShell, # = Invite de commandes'
    ],
    answer: 1,
    explanation: 'TP1 page 1 : `%` (ou `$`) indique une commande tapée en tant que simple utilisateur ; `#` indique une commande tapée en tant qu’administrateur (`root`, après la commande `su`).',
    ficheTitle: 'Prompts Linux (% / #) & su (TP1)',
    ficheNote: 'Linux : % = user | # = root (commande su). Wireshark et sysctl/iptables nécessitent root.'
  },
  {
    id: 'tp1_03', topic: 'tp1', type: 'single', diff: 2,
    prompt: 'TP1 (Partie 3 & 4 — Hub) — Lors d’une connexion Telnet entre PC1 et PC4 reliés par un HUB, les autres PCs (PC2, PC3) capturent le trafic avec Wireshark. Que constatent-ils ?',
    options: [
      'Ils ne reçoivent aucun paquet car le Hub filtre par adresse MAC',
      'Ils reçoivent les paquets et peuvent lire en clair le mot de passe et le contenu du fichier testGroupNumber.txt',
      'Ils reçoivent les paquets mais le trafic Telnet est chiffré',
      'Seul le serveur DNS reçoit le trafic Telnet'
    ],
    answer: 1,
    explanation: 'Deux points fondamentaux du TP1 : 1) Le HUB (couche 1) diffuse toutes les trames sur tous ses ports → tous les PCs reçoivent le trafic. 2) Telnet (port TCP 23) transmet TOUT en clair (identifiants, mots de passe, contenu de `cat testGroupNumber.txt`), d’où sa vulnérabilité totale au sniffing !',
    ficheTitle: 'TP1 : Telnet (TCP 23) sur Hub',
    ficheNote: 'Hub = diffuse sur tous les ports (tout le monde capte sur Wireshark). Telnet (TCP 23) = EN CLAIR (MDP + fichiers lisibles !).'
  },
  {
    id: 'tp1_04', topic: 'tp1', type: 'multi', diff: 2,
    prompt: 'TP1 (Partie 4 — SSH sur Hub) — Lors d’une connexion SSH entre PC2 et PC4 reliés par un HUB, quelles affirmations sont exactes ?',
    options: [
      'Les autres PCs sur le Hub reçoivent toujours physiquement les paquets dans Wireshark.',
      'Les autres PCs NE PEUVENT PAS lire le mot de passe ni le contenu du fichier testGroupNumber.txt car SSH chiffre la communication.',
      'Le numéro de port TCP standard utilisé par SSH est le port 22 (contre 23 pour Telnet).',
      'Avec SSH, le Hub cesse de diffuser les paquets vers les autres ports.'
    ],
    answers: [0, 1, 2],
    explanation: 'Piège classique du TP1 ! Sur un Hub, les autres PCs REÇOIVENT quand même les paquets (le Hub est couche 1, il ne regarde pas le protocole), MAIS ils ne peuvent PAS lire le contenu car SSH (port TCP 22) chiffre bout en bout.',
    ficheTitle: 'TP1 : SSH (TCP 22) vs Telnet (TCP 23)',
    ficheNote: 'Telnet = TCP 23 (en clair). SSH = TCP 22 (chiffré). Sur un Hub, les autres PCs REÇOIVENT les paquets SSH mais ne peuvent PAS les déchiffrer.'
  },
  {
    id: 'tp1_05', topic: 'tp1', type: 'single', diff: 2,
    prompt: 'TP1 (Partie 6 — Switch au lieu de Hub) — On remplace le Hub par un Switch (après apprentissage MAC) et on refait un ping entre LAPTOP1 et LAPTOP4. Les autres PCs reçoivent-ils le trafic ICMP dans Wireshark ?',
    options: [
      'Oui, exactement comme avec un Hub',
      'Non, car le Switch commute la trame unicast uniquement vers le port de destination grâce à sa table MAC',
      'Oui, car ICMP est toujours envoyé en broadcast',
      'Non, car un Switch bloque tous les paquets ICMP'
    ],
    answer: 1,
    explanation: 'Contrairement au Hub (répéteur multiport), le Switch (couche 2) consulte sa table MAC et envoie les trames unicast uniquement sur le port du destinataire : les autres PCs ne voient pas le ping unicast.',
    ficheTitle: 'TP1 : Hub vs Switch sur Wireshark',
    ficheNote: 'Hub → tous les PCs capturent le trafic unicast. Switch → seul le destinataire reçoit la trame unicast (table MAC).'
  },
  {
    id: 'tp1_06', topic: 'tp1', type: 'multi', diff: 2,
    prompt: 'TP1 (Partie 5 — Analyse paquet ICMP sur Wireshark) — Quelles affirmations sont exactes ?',
    options: [
      'Le protocole ICMP n’utilise PAS de numéro de port car c’est un protocole de couche 3 (Réseau), et non de couche 4 (Transport).',
      'Dans Wireshark, un Echo Request a le Type 8 (Code 0) et un Echo Reply a le Type 0 (Code 0).',
      'Les champs Identifier (BE/LE) et Sequence Number (BE/LE) servent à faire correspondre les requêtes et réponses successives.',
      'BE signifie Big Endian (ordre normal réseau) et LE signifie Little Endian (ordre inversé).',
      'ICMP utilise le port UDP 53.'
    ],
    answers: [0, 1, 2, 3],
    explanation: 'Question phare du TP1 page 8 : ICMP est un protocole de couche 3 (protocole IP n°1) donc il N’UTILISE AUCUN NUMÉRO DE PORT (les ports appartiennent à TCP/UDP en couche 4). Echo Request = Type 8 / Code 0 ; Echo Reply = Type 0 / Code 0. BE = Big Endian, LE = Little Endian.',
    ficheTitle: 'TP1 : Structure paquet ICMP & Pas de port !',
    ficheNote: 'ICMP = Couche 3 (IP proto 1) → PAS DE NUMÉRO DE PORT ! Echo Request = Type 8, Code 0 | Echo Reply = Type 0, Code 0. Champs : Type, Code, Checksum, Identifier (BE/LE), Seq Num (BE/LE), Data.'
  },
  {
    id: 'tp1_07', topic: 'tp1', type: 'short', diff: 1,
    prompt: 'TP1 — Quelle commande Linux envoie exactement 4 requêtes ping vers 192.168.1.10 ?',
    answers: ['ping -c 4 192.168.1.10', 'ping 192.168.1.10 -c 4'],
    displayAnswer: 'ping -c 4 192.168.1.10',
    formatHint: 'Commande Linux complète (ex: ping ...)',
    explanation: 'Sous Windows, `ping IP` envoie 4 paquets par défaut. Sous Linux, `ping IP` tourne à l’infini : il faut préciser `-c 4` (`ping -c 4 192.168.1.10`) pour limiter à 4 paquets.',
    ficheTitle: 'ping Linux vs Windows (TP1)',
    ficheNote: 'Linux : ping -c 4 <IP> (sinon infini) | Windows : ping <IP> (4 par défaut). Autoriser ICMP dans le pare-feu Windows !'
  },
  {
    id: 'tp1_08', topic: 'tp1', type: 'single', diff: 2,
    prompt: 'TP1 & Fiche Configuration IP — Pourquoi demande-t-on de désactiver le pare-feu Windows (ou d’autoriser ICMP) et d’éteindre le Wi-Fi lors des TPs ?',
    options: [
      'Pour augmenter la vitesse de la carte Ethernet',
      'Le pare-feu Windows bloque les réponses ICMP (ping échoue), et le Wi-Fi actif peut détourner le routage vers Internet au lieu du LAN de TP',
      'Parce que Wireshark ne fonctionne pas avec le Wi-Fi',
      'Pour éviter que le switch n’efface sa table MAC'
    ],
    answer: 1,
    explanation: 'Par défaut, le pare-feu Windows bloque les requêtes ICMP entrantes (donc les pings vers le laptop échouent). Le Wi-Fi actif ajoute une autre interface/route par défaut qui perturbe les tests de connectivité du TP.',
    ficheTitle: 'TP1–TP7 : Pourquoi couper Pare-feu & Wi-Fi',
    ficheNote: 'Pare-feu Windows bloque ICMP Echo Request (ping échoue). Wi-Fi actif ajoute une route concurrente qui perturbe les pings LAN.'
  },

  // ======================== TP2 : ROUTEUR CISCO 4321, CONSOLE, PASSERELLE PAR DÉFAUT ========================
  {
    id: 'tp2_01', topic: 'tp2', type: 'multi', diff: 2,
    prompt: 'TP2 & TP6 — Pour se connecter au port Console d’un routeur Cisco 4321 depuis Windows via PuTTY, quels paramètres sont corrects ?',
    options: [
      'Utiliser un câble console bleu RS-232 (Rollover) relié au port USB via un adaptateur USB-série.',
      'Repérer le numéro de port COM (ex. COM3, COM4) dans le Gestionnaire de périphériques (Ports COM et LPT).',
      'Sélectionner le mode « Serial » dans PuTTY avec une vitesse (Speed) de 9600 bps.',
      'Sélectionner le mode « Telnet » sur le port 23 pour la toute première connexion sans IP.'
    ],
    answers: [0, 1, 2],
    explanation: 'Avant toute configuration IP, seul le port Console physique permet d’accéder au routeur : câble bleu RS-232 + adaptateur USB-série → repérer COMx → PuTTY mode Serial à **9600 bps**.',
    ficheTitle: 'TP2/TP6 : Connexion Console Cisco (PuTTY)',
    ficheNote: 'Câble console bleu RS-232 + adaptateur USB → Gestionnaire périph. (COMx) → PuTTY mode Serial, Speed = 9600 bps.'
  },
  {
    id: 'tp2_02', topic: 'tp2', type: 'single', diff: 2,
    prompt: 'TP2 (Partie 3) — Est-il suffisant de brancher physiquement deux réseaux locaux (LAVAL et PARIS) sur un routeur Cisco neuf pour qu’ils communiquent entre eux ?',
    options: [
      'Oui, un routeur Cisco route immédiatement dès qu’on branche les câbles',
      'Non : les interfaces d’un routeur Cisco sont administrativement éteintes (shutdown) et sans adresse IP par défaut ; il faut les adresser et les activer avec `no shutdown`',
      'Oui, si l’on utilise des câbles droits',
      'Non, il faut d’abord installer Apache2 sur le routeur'
    ],
    answer: 1,
    explanation: 'Question exacte du TP2 Partie 3 ! Contrairement à un switch, les ports d’un routeur Cisco sont éteints (`shutdown`) et non adressés par défaut : il faut configurer `ip address <IP> <MASK>` ET `no shutdown` sur chaque interface (G0/0/0 et G0/0/1).',
    ficheTitle: 'TP2 : Interfaces routeur Cisco par défaut',
    ficheNote: 'Sur routeur Cisco, les interfaces sont shutdown par défaut → configurer ip address + no shutdown sur chaque interface.'
  },
  {
    id: 'tp2_03', topic: 'tp2', type: 'multi', diff: 2,
    prompt: 'TP2 (Partie 5 — Passerelle par défaut) — Sur un réseau composé de deux LANs (LAVAL et PARIS) reliés par un routeur correctement configuré, que se passe-t-il si on SUPPRIME la passerelle par défaut sur les PCs (ou si on met une passerelle HORS de leur sous-réseau) ?',
    options: [
      'Les pings à l’intérieur d’un même LAN (ex. PC1 → PC2 à LAVAL) continuent de fonctionner.',
      'Les pings vers l’autre réseau (ex. LAVAL → PARIS) échouent.',
      'Les pings intra-LAN échouent également.',
      'Une passerelle par défaut configurée dans un autre sous-réseau est inutilisable car l’hôte ne peut pas la joindre sur son réseau local.'
    ],
    answers: [0, 1, 3],
    explanation: 'Conclusion majeure du TP2 Partie 5 ! Sans passerelle (ou avec une passerelle hors sous-réseau), la communication INTRA-LAN fonctionne parfaitement (pas besoin de routeur), mais la communication INTER-RÉSEAUX échoue totalement.',
    ficheTitle: 'TP2 : Impact absence / erreur Passerelle par défaut',
    ficheNote: 'Sans DGW ou DGW hors sous-réseau : pings intra-LAN = OK, pings inter-réseaux = ÉCHEC (l’hôte ne sait pas par où sortir).'
  },
  {
    id: 'tp2_04', topic: 'tp2', type: 'single', diff: 2,
    prompt: 'TP2 (Partie 6) — Comment distinguer visuellement un câble Ethernet droit d’un câble croisé, et lequel utilise-t-on entre deux routeurs Cisco dans les TPs ?',
    options: [
      'Séquences de couleurs identiques = croisé ; on utilise un câble droit entre deux routeurs',
      'Séquences de couleurs identiques aux 2 extrémités = droit ; séquences différentes = croisé ; on utilise un câble croisé entre deux routeurs',
      'Le câble droit est toujours bleu et le croisé est toujours jaune',
      'On utilise un câble rollover entre deux routeurs'
    ],
    answer: 1,
    explanation: 'TP2 page 11 & TP6 page 7 : même séquence de couleurs aux deux extrémités = câble droit (straight-through) ; séquences différentes = câble croisé (cross-over), utilisé entre équipements de même nature (Routeur ↔ Routeur).',
    ficheTitle: 'TP2/TP5/TP6 : Câble Droit vs Croisé',
    ficheNote: 'Couleurs identiques aux 2 bouts = Droit | Différentes = Croisé (utilisé entre 2 routeurs).'
  },
  {
    id: 'tp2_05', topic: 'tp2', type: 'short', diff: 2,
    prompt: 'TP2 — Quelle commande Cisco IOS (en mode privilégié `#`) permet d’afficher un résumé rapide de toutes les interfaces du routeur, leurs adresses IP et leur état (up/down) ?',
    answers: ['show ip interface brief', 'sh ip int br', 'show ip int brief', 'sh ip interface brief'],
    displayAnswer: 'show ip interface brief',
    formatHint: 'Commande Cisco IOS en mode privilégié',
    explanation: '`show ip interface brief` affiche chaque interface, son IP, son statut L1 (Status) et son statut L2 (Protocol : up/up).',
    ficheTitle: 'Cisco IOS : Vérifier interfaces',
    ficheNote: 'Router# show ip interface brief → liste interfaces, IP, état (up/up).'
  },

  // ======================== TP3 : ROUTAGE LINUX, NETCAT, IPTABLES NAT (SNAT/MASQUERADE/DNAT) ========================
  {
    id: 'tp3_01', topic: 'tp3', type: 'short', diff: 2,
    prompt: 'TP3 (Partie 3 — Routage Linux) — Quelle commande (en root) active le routage IPv4 dans le noyau Linux sur un PC servant de routeur ?',
    answers: [
      'sysctl -w net.ipv4.ip_forward=1',
      'sysctl -w net.ipv4.ip_forward = 1',
      'echo 1 > /proc/sys/net/ipv4/ip_forward'
    ],
    displayAnswer: 'sysctl -w net.ipv4.ip_forward=1',
    formatHint: 'Commande sysctl complète',
    explanation: 'Sur Linux, l’état du routage IPv4 se trouve dans `/proc/sys/net/ipv4/ip_forward`. On le vérifie avec `sysctl net.ipv4.ip_forward` (0 = désactivé, 1 = activé) et on l’active avec `sysctl -w net.ipv4.ip_forward=1`. Tant que c’est à 0, un PC Linux à 2 cartes réseau peut pinger chaque LAN mais NE route PAS entre les deux !',
    ficheTitle: 'TP3/TP4 : Activer le routage noyau Linux',
    ficheNote: 'Vérifier : sysctl net.ipv4.ip_forward (0=OFF, 1=ON) | Activer : sysctl -w net.ipv4.ip_forward=1 (fichier /proc/sys/net/ipv4/ip_forward).'
  },
  {
    id: 'tp3_02', topic: 'tp3', type: 'match', diff: 2,
    prompt: 'TP3 (Partie 4 — Ports & Netcat) — Un numéro de port est codé sur 16 bits (65 536 ports : 0 à 65 535). Associez chaque plage ou commande Netcat à sa signification.',
    choices: [
      'Ports bien connus (Well-known ports)',
      'Ports enregistrés (Registered ports, IANA)',
      'Ports dynamiques / privés',
      'Serveur Netcat en écoute TCP',
      'Client Netcat se connectant à un serveur'
    ],
    rows: [
      { label: 'Ports 0 à 1 023', answer: 'Ports bien connus (Well-known ports)' },
      { label: 'Ports 1 024 à 49 151', answer: 'Ports enregistrés (Registered ports, IANA)' },
      { label: 'Ports 49 152 à 65 535', answer: 'Ports dynamiques / privés' },
      { label: 'nc -l -p 4444', answer: 'Serveur Netcat en écoute TCP' },
      { label: 'nc 10.10.10.1 4444', answer: 'Client Netcat se connectant à un serveur' }
    ],
    explanation: 'TP3 page 7 : 16 bits = 65 536 ports. 0–1023 = Well-known (SSH 22, Telnet 23, DNS 53, HTTP 80, HTTPS 443) ; 1024–49151 = Registered ; 49152–65535 = Dynamiques. Serveur Netcat : `nc -l -p PORT`. Client : `nc IP_SERVEUR PORT`.',
    ficheTitle: 'TP3 : Plages de ports (16 bits) & Netcat (nc)',
    ficheNote: '65 536 ports (16b) : 0–1023 Well-known | 1024–49151 Registered | 49152–65535 Dynamiques. Netcat serveur : nc -l -p PORT | client : nc IP PORT.'
  },
  {
    id: 'tp3_03', topic: 'tp3', type: 'multi', diff: 2,
    prompt: 'TP3 (Partie 4 — Scénarios Netcat) — Quels scénarios sont POSSIBLES avec Netcat (`nc`) ?',
    options: [
      'Avoir un client `nc` et un serveur `nc` sur le MÊME PC (ex. via 127.0.0.1 ou l’IP locale).',
      'Avoir plusieurs serveurs `nc` sur le MÊME PC écoutant sur des numéros de ports DIFFÉRENTS.',
      'Avoir plusieurs clients `nc` sur le même PC se connectant à différents serveurs (sur le même PC ou sur différents PCs).',
      'Lancer deux serveurs `nc` en écoute simultanée sur le MÊME port TCP et la MÊME adresse IP.'
    ],
    answers: [0, 1, 2],
    explanation: 'Un même PC peut héberger client + serveur, ou plusieurs serveurs à condition qu’ils écoutent sur des PORTS distincts (impossible de binder deux serveurs sur le même couple IP:Port en TCP). De plus, un serveur `nc -l -p PORT` basique n’accepte qu’un client à la fois.',
    ficheTitle: 'TP3 : Scénarios Netcat multi-clients/serveurs',
    ficheNote: 'Même PC : client+serveur OK ; plusieurs serveurs sur ports DIFFÉRENTS OK ; 2 serveurs sur le MÊME port = impossible. nc -l -p basique = 1 client à la fois.'
  },
  {
    id: 'tp3_04', topic: 'tp3', type: 'match', diff: 2,
    prompt: 'TP3 (Partie 5 — `iptables` Linux) — Associez chaque commande `iptables` à son rôle exact.',
    choices: [
      'Efface toutes les règles de la table filter',
      'Efface toutes les règles de la table nat',
      'Liste les règles de la table nat (PREROUTING, POSTROUTING, OUTPUT)',
      'Bloque par défaut tout trafic traversant le routeur (politique restrictive)',
      'Autorise uniquement les réponses d’une connexion déjà établie'
    ],
    rows: [
      { label: 'iptables -F', answer: 'Efface toutes les règles de la table filter' },
      { label: 'iptables -t nat -F', answer: 'Efface toutes les règles de la table nat' },
      { label: 'iptables -t nat -L', answer: 'Liste les règles de la table nat (PREROUTING, POSTROUTING, OUTPUT)' },
      { label: 'iptables -P FORWARD DROP', answer: 'Bloque par défaut tout trafic traversant le routeur (politique restrictive)' },
      { label: 'iptables -A FORWARD -i ext -o int -m state --state ESTABLISHED,RELATED -j ACCEPT', answer: 'Autorise uniquement les réponses d’une connexion déjà établie' }
    ],
    explanation: 'Table `filter` (par défaut) : chaînes `INPUT`, `OUTPUT`, `FORWARD`. Table `nat` (`-t nat`) : chaînes `PREROUTING`, `POSTROUTING`, `OUTPUT`. `-F` = flush (vider règles), `-X` = supprimer chaînes perso, `-L` = lister, `-P` = politique par défaut.',
    ficheTitle: 'TP3 : Commandes iptables (filter & nat)',
    ficheNote: 'Tables : filter (INPUT/OUTPUT/FORWARD) & nat (PREROUTING/POSTROUTING/OUTPUT). -F vide | -X suppr chaînes | -L liste | -P FORWARD DROP bloque tout par défaut | --state ESTABLISHED,RELATED autorise retours.'
  },
  {
    id: 'tp3_05', topic: 'tp3', type: 'multi', diff: 3,
    prompt: 'TP3 (Partie 5 — MASQUERADE vs SNAT) — Quelles affirmations distinguent correctement `MASQUERADE` et `SNAT` dans `iptables -t nat -A POSTROUTING` ?',
    options: [
      'MASQUERADE remplace dynamiquement l’IP source par l’IP de l’interface de sortie : idéal quand l’IP publique change (DHCP, box Internet).',
      'SNAT (`--to <IP>`) remplace statiquement l’IP source par une IP publique fixe connue : plus performant, mais ne fonctionne plus si l’IP change.',
      'MASQUERADE entraîne un petit surcoût CPU car il recalcule dynamiquement l’IP de l’interface de sortie.',
      'MASQUERADE et SNAT s’appliquent tous deux dans la chaîne `POSTROUTING` de la table `nat`.',
      'SNAT s’applique dans la chaîne `PREROUTING` pour rediriger un serveur interne.'
    ],
    answers: [0, 1, 2, 3],
    explanation: 'Tableau comparatif exact du TP3 page 9 ! `SNAT` et `MASQUERADE` modifient l’IP SOURCE en sortie → chaîne `POSTROUTING`. C’est `DNAT` qui modifie l’IP DESTINATION en entrée → chaîne `PREROUTING`.',
    ficheTitle: 'TP3 : MASQUERADE vs SNAT vs DNAT',
    ficheNote: 'POSTROUTING (sortie, modifie IP src) : MASQUERADE (IP dynamique DHCP, petit surcoût CPU) vs SNAT --to IP (IP fixe, plus rapide). PREROUTING (entrée, modifie IP dst) : DNAT --to-destination IP_int (exposer serveur interne).'
  },
  {
    id: 'tp3_06', topic: 'tp3', type: 'single', diff: 2,
    prompt: 'TP3 (Partie 5 & 6 — NAT & DNAT) — Avec un NAT sortant + `FORWARD DROP` (autorisant interne→externe et retours `ESTABLISHED,RELATED`), qu’est-ce qui fonctionne AVANT et APRÈS l’ajout d’une règle DNAT ?',
    options: [
      'Avant DNAT : un client externe peut se connecter au serveur web interne, mais pas l’inverse.',
      'Avant DNAT : interne → externe fonctionne (ex. client interne vers serveur externe), mais externe → interne est BLOQUÉ. Après DNAT (`PREROUTING`) + règle `FORWARD`, le client externe se connecte à l’IP publique du routeur qui redirige vers le serveur interne.',
      'Le NAT empêche même le réseau interne d’accéder au réseau externe.',
      'DNAT suffit sans aucune règle FORWARD même si `iptables -P FORWARD DROP` est actif.'
    ],
    answer: 1,
    explanation: 'C’est tout le cœur des Parties 5 et 6 du TP3 ! Par défaut le NAT protège/masque le réseau interne (interne → externe OK, externe → interne bloqué). Pour exposer un serveur interne (ex. Web port 80, SSH port 22 ou Netcat), il faut DEUX règles : 1) `DNAT` en `PREROUTING`, ET 2) autoriser le passage dans `FORWARD` (puisque la politique par défaut est `DROP`) !',
    ficheTitle: 'TP3 : Redirection de port (DNAT + FORWARD)',
    ficheNote: 'Exposer serveur interne derrière NAT : 1) iptables -t nat -A PREROUTING -i ext -p tcp --dport P -j DNAT --to-destination IP_int ; 2) iptables -A FORWARD -i ext -o int -p tcp -d IP_int --dport P -m state --state NEW,ESTABLISHED -j ACCEPT.'
  },

  // ======================== TP4 & ACTIVITÉ ARP : VLSM, ARP LOCAL/DISTANT, TCPDUMP, ARP POISONING ========================
  {
    id: 'tp4_01', topic: 'tp4', type: 'num', diff: 2,
    prompt: 'TP4 (Partie 1 — VLSM) — Un espace parent /25 (128 adresses) est découpé en VLSM pour 2 départements : IA (50 employés → /26 = 64 adresses) et Cyber (20 employés → /27 = 32 adresses). Combien d’adresses IP restent ÉCONOMISÉES (libres dans le /25 pour de futurs sous-réseaux) ? Répondez par un nombre, sans unité.',
    answer: 32,
    explanation: 'Calcul exact du TP4 ! Espace total `/25` = 128 adresses. IA (`/26`) consomme 64 adresses (pour 50 employés + passerelle → 62 utiles). Cyber (`/27`) consomme 32 adresses (30 utiles). Adresses consommées = 64 + 32 = 96. Adresses ÉCONOMISÉES (disponibles) = 128 − 96 = **32** !',
    ficheTitle: 'TP4 : Calcul IP économisées vs gaspillées (VLSM)',
    ficheNote: 'IP économisées (restantes) = Taille bloc parent − Somme des tailles des blocs alloués. IP gaspillées (dans les blocs) = Somme des (hôtes utiles du bloc − besoin réel).'
  },
  {
    id: 'tp4_02', topic: 'tp4', type: 'match', diff: 2,
    prompt: 'TP4 — Associez chaque commande de diagnostic ARP / capture Linux ou Windows à son effet.',
    choices: [
      'Afficher la table ARP sous Linux',
      'Afficher la table ARP sous Windows',
      'Vider la table ARP sous Linux (pour une interface)',
      'Surveiller en temps réel la table ARP toutes les secondes sous Linux',
      'Sniffer les paquets en ligne de commande (équivalent Wireshark en terminal)'
    ],
    rows: [
      { label: 'ip n  (ou arp)', answer: 'Afficher la table ARP sous Linux' },
      { label: 'arp -a', answer: 'Afficher la table ARP sous Windows' },
      { label: 'ip -4 neigh flush dev <iface>  (ou arp -d <IP>)', answer: 'Vider la table ARP sous Linux (pour une interface)' },
      { label: 'watch -n 1 ip n', answer: 'Surveiller en temps réel la table ARP toutes les secondes sous Linux' },
      { label: 'tcpdump -i <iface> -A -s65535 -v', answer: 'Sniffer les paquets en ligne de commande (équivalent Wireshark en terminal)' }
    ],
    explanation: 'Toutes ces commandes figurent dans le TP4 Partie 2 : `ip n` / `arp -a` (affichage), `ip -4 neigh flush dev IF` / `arp -d` (vidage), `watch -n 1 ip n` (rafraîchissement toutes les 1 s), `tcpdump -i IF -A -s65535 -v` (capture complète en terminal).',
    ficheTitle: 'TP4 : Commandes ARP & tcpdump',
    ficheNote: 'Afficher ARP : ip n (Linux) / arp -a (Win) | Vider : ip -4 neigh flush dev IF / arp -d | Temps réel : watch -n 1 ip n | Sniff CLI : tcpdump -i IF -A -s65535 -v.'
  },
  {
    id: 'tp4_03', topic: 'tp4', type: 'multi', diff: 2,
    prompt: 'TP4 (Parties 2 & 3 — ARP Local vs Distant) — Le département IA et le département Cyber sont deux sous-réseaux reliés par un PC Routeur. Après des pings croisés entre toutes les machines, quelles observations sont exactes ?',
    options: [
      'Les hôtes du département IA ne connaissent JAMAIS les adresses MAC des hôtes du département Cyber.',
      'Dans sa table ARP, un hôte d’IA ne possède que les adresses MAC de ses voisins d’IA et la MAC de l’interface côté IA du routeur (sa passerelle).',
      'La table ARP du PC Routeur contient des entrées des deux réseaux (IA et Cyber), car il a une interface dans chaque sous-réseau.',
      'Lors d’un ping intra-LAN (PC1 → PC3), les hôtes non ciblés (ex. Laptop1) ne mettent pas à jour leur table ARP avec l’IP de PC3 et ne répondent pas.',
      'Les requêtes ARP broadcast émises dans IA traversent le routeur et arrivent dans Cyber.'
    ],
    answers: [0, 1, 2, 3],
    explanation: 'Conclusions majeures du TP4 Parties 2 et 3 ! La portée d’ARP est STRICTEMENT LOCALE (limitée au domaine de diffusion / sous-réseau). Un routeur ne relaie jamais les broadcasts ARP. Pour joindre un hôte distant, seul le routeur (passerelle) apparaît dans la table ARP de l’émetteur.',
    ficheTitle: 'TP4 : Portée locale d’ARP (IA vs Cyber)',
    ficheNote: 'Portée ARP = STRICTEMENT locale (jamais relayé par routeur). Un hôte IA ne connaît JAMAIS la MAC d’un hôte Cyber : uniquement la MAC de sa passerelle ! Seul le routeur a les MAC des 2 LAN.'
  },
  {
    id: 'tp4_04', topic: 'tp4', type: 'multi', diff: 2,
    prompt: 'TP4 (Partie 4 — Hôte inexistant) — On effectue un ping vers une adresse IP libre (attribuée à aucun PC) dans le MÊME sous-réseau. Que observe-t-on ?',
    options: [
      'Une requête ARP broadcast est bien émise (et répétée plusieurs fois) sur le réseau local.',
      'Aucune réponse ARP n’est reçue.',
      'Le ping échoue avec un message du type « Destination Host Unreachable » (Hôte de destination injoignable).',
      'La table ARP contient une entrée incomplète/échouée (`INCOMPLETE` / `FAILED`) sans adresse MAC valide.',
      'Le routeur répond avec sa propre adresse MAC pour remplacer l’hôte absent.'
    ],
    answers: [0, 1, 2, 3],
    explanation: 'TP4 Partie 4 : comme l’IP cible est dans le même sous-réseau, l’émetteur envoie des requêtes ARP broadcast. Personne ne répond → aucune MAC trouvée (`INCOMPLETE`/`FAILED`) → impossible d’encapsuler le paquet ICMP → `Destination Host Unreachable`.',
    ficheTitle: 'TP4 : Ping vers hôte local inexistant',
    ficheNote: 'Hôte local inexistant → requêtes ARP broadcast sans réponse → cache ARP INCOMPLETE/FAILED → ping renvoie "Destination Host Unreachable".'
  },
  {
    id: 'tp4_05', topic: 'tp4', type: 'single', diff: 2,
    prompt: 'TP4 (Partie 5 — Changement d’interface avec la même IP) — On désactive l’interface intégrée de PC1 et on configure une carte réseau externe sur PC1 avec la MÊME adresse IP (donc une NOUVELLE adresse MAC). Que se passe-t-il quand PC3 (qui avait déjà PC1 dans son cache ARP) relance un ping vers PC1 ?',
    options: [
      'Le ping fonctionne à 100 % instantanément sans aucune nouvelle requête ARP',
      'PC3 envoie d’abord la trame vers l’ancienne MAC en cache (échec temporaire / expiration), puis émet une requête ARP, reçoit la réponse avec la NOUVELLE MAC et met à jour sa table ARP : les pings suivants réussissent',
      'PC3 change automatiquement sa propre adresse IP',
      'La table ARP de PC3 se bloque définitivement jusqu’au redémarrage du switch'
    ],
    answer: 1,
    explanation: 'TP4 Partie 5 : le cache ARP de PC3 contient encore l’ancienne MAC associée à l’IP de PC1. Les premières trames envoyées à l’ancienne MAC n’aboutissent pas, ce qui déclenche une nouvelle résolution ARP (broadcast → réponse unicast avec la nouvelle MAC), mettant à jour le cache ARP.',
    ficheTitle: 'TP4 : Changement de NIC (même IP, nouvelle MAC)',
    ficheNote: 'Ancienne MAC en cache → 1er(s) ping(s) peuvent échouer → nouvelle requête ARP → cache ARP mis à jour avec nouvelle MAC → pings suivants OK.'
  },
  {
    id: 'tp4_06', topic: 'tp4', type: 'multi', diff: 3,
    prompt: 'TP4 (Partie 6 — ARP Cache Poisoning & MITM) — Un attaquant C lance `arpspoof -i <iface> -t <IP_Victime> <IP_Usurpée>` contre A et B. Quelles affirmations sont exactes ?',
    options: [
      'Dans le cache ARP de A, l’adresse IP de B est désormais associée à l’adresse MAC de l’attaquant C.',
      'Si `net.ipv4.ip_forward = 1` sur la machine de C, C relaie les paquets entre A et B : la communication continue de façon transparente et C réalise une attaque Man-In-The-Middle (MITM).',
      'Si `net.ipv4.ip_forward = 0` sur la machine de C, C reçoit les trames mais ne les relaie pas : cela provoque une interception avec coupure / perte de service (DoS) entre A et B.',
      'Cette attaque exploite l’absence d’authentification du protocole ARP (couche 2 / interface C2–C3) au sein d’un même sous-réseau.',
      'L’attaque `arpspoof` fonctionne directement à travers Internet même si C n’est pas dans le même LAN que les victimes.'
    ],
    answers: [0, 1, 2, 3],
    explanation: 'Synthèse absolue du TP4 Partie 6 ! `arpspoof` ne fonctionne que dans le MÊME réseau local (domaine de diffusion). La distinction clé : `ARP spoofing + ip_forward=1` = **MITM furtif** ; `ARP spoofing + ip_forward=0` = **coupure / perte de service**.',
    ficheTitle: 'TP4 : ARP Poisoning (arpspoof + ip_forward)',
    ficheNote: 'Commande : arpspoof -i IF -t IP_Victime IP_Cible. Sans ip_forward (0) = coupure/DoS | Avec ip_forward=1 = MITM transparent (interception furtive). Uniquement en local (même LAN).'
  },
  {
    id: 'tp4_07', topic: 'tp4', type: 'single', diff: 2,
    prompt: 'Activité ARP (Packet Tracer, 2 switches S0 et S1 en cascade) — Laptop0 (sur S0) envoie une requête ARP broadcast vers Laptop1 (sur S1). Que se passe-t-il sur le switch S1 quand la trame arrive par le port Fa0/1 (lien venant de S0) ?',
    options: [
      'S1 associe la MAC de Laptop0 au port Fa0/1 (apprentissage) puis diffuse la trame sur tous ses autres ports actifs (transfert)',
      'S1 ignore la MAC de Laptop0 car Laptop0 n’est pas directement branché sur S1',
      'S1 rejette la trame car c’est un broadcast',
      'S1 remplace la MAC source par sa propre MAC'
    ],
    answer: 0,
    explanation: 'Activité ARP questions 13–14 ! Un port d’interconnexion entre deux switches (uplink S0↔S1) apprend TOUTES les adresses MAC des machines situées de l’autre côté (plusieurs MAC peuvent donc être associées au même port `Fa0/1` dans `show mac-address-table` !).',
    ficheTitle: 'Activité ARP : 2 switches en cascade (show mac-address-table)',
    ficheNote: 'Cisco Switch : show mac-address-table. Un port relié à un autre switch peut être associé à PLUSIEURS adresses MAC (toutes les machines derrière cet autre switch).'
  },

  // ======================== TP5 : PACKET TRACER & ROUTAGE STATIQUE ========================
  {
    id: 'tp5_01', topic: 'tp5', type: 'short', diff: 2,
    prompt: 'TP5 (Partie 3) — Quelle commande Cisco IOS (en mode `(config)#`) configure une route statique vers le réseau distant 192.168.20.0/24 en passant par le prochain saut (Next Hop) 10.0.0.2 ?',
    answers: [
      'ip route 192.168.20.0 255.255.255.0 10.0.0.2'
    ],
    displayAnswer: 'ip route 192.168.20.0 255.255.255.0 10.0.0.2',
    formatHint: 'ip route <Reseau> <Masque> <NextHop>',
    explanation: 'Syntaxe exacte TP5 & TP6 : `Router(config)# ip route <RemoteNetworkAddress> <SubnetMask> <IPAddressNextHop>`. Pour supprimer une route erronée : ajouter `no ` devant (`no ip route ...`).',
    ficheTitle: 'TP5/TP6 : Route statique Cisco IOS',
    ficheNote: 'Ajouter : ip route <ReseauDistant> <Masque> <NextHopIP> | Supprimer : no ip route <Reseau> <Masque> <NextHop> | Voir table : show ip route.'
  },
  {
    id: 'tp5_02', topic: 'tp5', type: 'short', diff: 2,
    prompt: 'TP5 (Partie 4 — Route « à quatre zéros » / Gateway of Last Resort) — Quelle commande Cisco IOS configure une route statique par défaut vers le prochain saut 10.0.1.2 ?',
    answers: [
      'ip route 0.0.0.0 0.0.0.0 10.0.1.2'
    ],
    displayAnswer: 'ip route 0.0.0.0 0.0.0.0 10.0.1.2',
    formatHint: 'ip route ...',
    explanation: 'Route par défaut (« à quatre zéros » / Gateway of Last Resort) : `ip route 0.0.0.0 0.0.0.0 <IPAddressNextHop>`. Elle sert à acheminer tout paquet dont la destination ne correspond à aucune route plus spécifique (ex. accès vers Internet).',
    ficheTitle: 'TP5/TP6 : Route par défaut (0.0.0.0 0.0.0.0)',
    ficheNote: 'Gateway of Last Resort (route à 4 zéros) : ip route 0.0.0.0 0.0.0.0 <NextHopIP>.'
  },
  {
    id: 'tp5_03', topic: 'tp5', type: 'single', diff: 2,
    prompt: 'TP5 (Partie 3) — Dans une topologie en ligne : [LAN1] — R1 — (Lien1) — R1-2 — (Lien2) — R2 — [LAN2]. Les 4 sous-réseaux (LAN1, Lien1, Lien2, LAN2) sont configurés sur les interfaces, sans aucune route statique ajoutée. Combien de routes directement connectées possède R1, et combien de réseaux distants lui manque-t-il pour tout joindre ?',
    options: [
      'R1 a 1 route connectée et il lui manque 3 routes',
      'R1 a 2 routes directement connectées (LAN1 et Lien1) et il lui manque 2 routes (Lien2 et LAN2)',
      'R1 a 4 routes directement connectées et il ne lui manque rien',
      'R1 a 2 routes connectées et il lui manque 1 seule route'
    ],
    answer: 1,
    explanation: 'Question exacte du TP5 pages 10–11 ! Il y a 4 réseaux au total (LAN1, Lien1, Lien2, LAN2). Chaque routeur ne connaît initialement que ses 2 réseaux directement connectés (type `C`). Il manque donc 2 routes à R1 (Lien2, LAN2), 2 routes à R2 (Lien1, LAN1) et 2 routes à R1-2 (LAN1, LAN2). De plus, un ping PC1 → R1-2 échoue tant que R1-2 n’a pas la route RETOUR vers LAN1 !',
    ficheTitle: 'TP5 : Comptage routes & Route retour obligatoire',
    ficheNote: 'Un routeur ne connaît au départ que ses réseaux directement connectés (C). Pour un ping réussi, il faut la route ALLER ET la route RETOUR sur tous les routeurs du chemin !'
  },
  {
    id: 'tp5_04', topic: 'tp5', type: 'match', diff: 1,
    prompt: 'TP5 & TP6 — Associez chaque commande Cisco IOS de base à son rôle exact.',
    choices: [
      'Sauvegarder la configuration active (RAM) dans la NVRAM (startup-config)',
      'Empêcher le routeur de traduire une faute de frappe en requête DNS',
      'Afficher la table de routage du routeur',
      'Corriger une mauvaise adresse IP sur une interface',
      'Changer le nom du routeur'
    ],
    rows: [
      { label: 'copy running-config startup-config', answer: 'Sauvegarder la configuration active (RAM) dans la NVRAM (startup-config)' },
      { label: 'no ip domain lookup', answer: 'Empêcher le routeur de traduire une faute de frappe en requête DNS' },
      { label: 'show ip route', answer: 'Afficher la table de routage du routeur' },
      { label: 'no ip address <WrongIP> <Mask>', answer: 'Corriger une mauvaise adresse IP sur une interface' },
      { label: 'hostname R1', answer: 'Changer le nom du routeur' }
    ],
    explanation: 'Commandes incontournables des TP5 et TP6 : `no ip domain lookup` évite les blocages sur faute de frappe, `copy running-config startup-config` sauvegarde en NVRAM, `show ip route` affiche la table de routage.',
    ficheTitle: 'TP5/TP6 : Commandes IOS fondamentales',
    ficheNote: 'no ip domain lookup (évite DNS sur faute de frappe) | hostname R1 | show ip route | copy running-config startup-config (sauve RAM→NVRAM).'
  },

  // ======================== TP6 & FICHE 4321 : MODES IOS, SÉCURISATION, SSH, RESET 4321 ========================
  {
    id: 'tp6_01', topic: 'tp6', type: 'match', diff: 2,
    prompt: 'TP6 (Partie 3 — Composants OS & 5 modes Cisco IOS) — Associez chaque invite CLI (prompt) ou composant système à sa description exacte.',
    choices: [
      'Mode d’exécution utilisateur (surveillance limitée, pas de modification)',
      'Mode d’exécution privilégié (toutes commandes de vérif/gestion)',
      'Mode de configuration globale du routeur',
      'Mode de configuration d’une interface (IP, no shutdown)',
      'Mode de configuration de ligne (console, VTY, SSH, exec-timeout)'
    ],
    rows: [
      { label: 'Router>', answer: 'Mode d’exécution utilisateur (surveillance limitée, pas de modification)' },
      { label: 'Router#', answer: 'Mode d’exécution privilégié (toutes commandes de vérif/gestion)' },
      { label: 'Router(config)#', answer: 'Mode de configuration globale du routeur' },
      { label: 'Router(config-if)#', answer: 'Mode de configuration d’une interface (IP, no shutdown)' },
      { label: 'Router(config-line)#', answer: 'Mode de configuration de ligne (console, VTY, SSH, exec-timeout)' }
    ],
    explanation: 'Les 5 modes Cisco IOS du TP6 page 7 : User EXEC (`>`), Privileged EXEC (`#`), Global Config `(config)#`, Line Config `(config-line)#`, Interface Config `(config-if)#`. Et les 3 composants d’un OS routeur : Hardware (matériel), Kernel (noyau), Shell (CLI ou GUI).',
    ficheTitle: 'TP6 : Les 5 modes Cisco IOS & OS',
    ficheNote: 'OS = Hardware + Kernel + Shell (CLI/GUI). 5 modes IOS : > (user) → enable → # (privilégié) → conf t → (config)# → (config-if)# / (config-line)#.'
  },
  {
    id: 'tp6_02', topic: 'tp6', type: 'match', diff: 2,
    prompt: 'TP6 (Partie 3 — Sécurisation Cisco 4321) — Associez chaque commande de sécurisation Cisco IOS à son effet exact.',
    choices: [
      'Impose une longueur minimale de 10 caractères pour tous les mots de passe',
      'Configure le mot de passe chiffré du mode EXEC privilégié',
      'Configure les 5 lignes d’accès distant simultanées (VTY 0 à 4)',
      'Restreint l’accès distant VTY à SSH uniquement (bloque Telnet)',
      'Empêche les messages système IOS d’interrompre la saisie clavier',
      'Définit un délai d’inactivité de 2 min 30 s avant déconnexion'
    ],
    rows: [
      { label: 'security passwords min-length 10', answer: 'Impose une longueur minimale de 10 caractères pour tous les mots de passe' },
      { label: 'enable secret EnablePassword', answer: 'Configure le mot de passe chiffré du mode EXEC privilégié' },
      { label: 'line vty 0 4', answer: 'Configure les 5 lignes d’accès distant simultanées (VTY 0 à 4)' },
      { label: 'transport input ssh', answer: 'Restreint l’accès distant VTY à SSH uniquement (bloque Telnet)' },
      { label: 'logging synchronous', answer: 'Empêche les messages système IOS d’interrompre la saisie clavier' },
      { label: 'exec-timeout 2 30', answer: 'Définit un délai d’inactivité de 2 min 30 s avant déconnexion' }
    ],
    explanation: 'Commandes exactes du TP6 pages 8–9 ! À retenir aussi : `banner motd # Unauthorized access prohibited #` (bannière légale), `login` (MDP de ligne) vs `login local` (utilise la base `username ...`), et `clock set hh:mm:ss dd mmm year` (en mode `#`).',
    ficheTitle: 'TP6 : Sécurisation Cisco IOS (Console & VTY)',
    ficheNote: 'security passwords min-length 10 | enable secret MDP | banner motd #Msg# | line console 0 (password, exec-timeout m s, login, logging synchronous) | line vty 0 4 (5 sessions, transport input ssh, login local).'
  },
  {
    id: 'tp6_03', topic: 'tp6', type: 'multi', diff: 2,
    prompt: 'TP6 (Partie 6 — Activation de SSH sur routeur Cisco) — Quelles commandes sont indispensables pour activer SSH avec un utilisateur admin de privilège maximal et une clé RSA 2048 bits ?',
    options: [
      'ip domain-name network.fr',
      'username admin5 privilege 15 secret ilovenetwork',
      'crypto key generate rsa general-keys modulus 2048',
      'Sur les lignes VTY : `transport input ssh` et `login local`',
      'ip dhcp excluded-address 2048'
    ],
    answers: [0, 1, 2, 3],
    explanation: 'TP6 page 12 : pour faire fonctionner SSH sur Cisco IOS il faut un `hostname` non par défaut, un `ip domain-name`, un compte local (`username <nom> privilege 15 secret <mdp>`), générer les clés RSA (`crypto key generate rsa general-keys modulus 2048`), et sur `line vty 0 4` mettre `transport input ssh` + `login local`.',
    ficheTitle: 'TP6 : Configuration SSH sur Cisco IOS',
    ficheNote: 'SSH Cisco : hostname R1 + ip domain-name network.fr + username admin privilege 15 secret MDP + crypto key generate rsa general-keys modulus 2048 + (line vty 0 4: transport input ssh, login local).'
  },
  {
    id: 'tp6_04', topic: 'tp6', type: 'multi', diff: 3,
    prompt: 'Fiche « Routeur 4321 Initialization Procedure » & TP6 — Quelles affirmations concernant la réinitialisation d’un routeur Cisco 4321 sont exactes ?',
    options: [
      'Pour réinitialiser un routeur sans MDP oublié : `erase startup-config`, puis `reload`, puis répondre `no` à la demande de sauvegarde.',
      'Après réinitialisation, `show startup-config` doit afficher `startup-config is not present`.',
      'En cas de mot de passe oublié, on interrompt le démarrage (`Ctrl+Break`) pour entrer en mode `rommon`, puis on exécute `confreg 0x2142` et `reset` pour ignorer la startup-config.',
      'Après avoir effacé la startup-config en mode récupération, il faut impérativement remettre le registre normal avec `config-register 0x2102` avant de `reload`.',
      'Lors du `reload` de réinitialisation, il faut répondre `yes` à « System configuration has been modified. Save? ».'
    ],
    answers: [0, 1, 2, 3],
    explanation: 'PIÈGE CLASSIQUE : si vous répondez `yes` à `Save?`, vous ré-écrivez la running-config dans la startup-config que vous venez d’effacer ! Il faut répondre **no**. En récupération ROMMON : `0x2142` ignore la startup-config, puis on remet `0x2102` (démarrage normal).',
    ficheTitle: 'TP6 / Fiche 4321 : Reset & Récupération MDP (ROMMON)',
    ficheNote: 'Reset : erase startup-config → reload (Save? NO !). Vérif : show startup-config → "not present". Oubli MDP (ROMMON Ctrl+Break) : confreg 0x2142 → reset → erase startup-config → config-register 0x2102 → reload.'
  },
  {
    id: 'tp6_05', topic: 'tp6', type: 'single', diff: 2,
    prompt: 'TP6 — Sur un routeur Cisco, combien de connexions distantes simultanées autorise la commande `line vty 0 4` ?',
    options: ['4 connexions', '5 connexions (lignes 0, 1, 2, 3 et 4)', '1 seule connexion', '16 connexions'],
    answer: 1,
    explanation: 'Attention au comptage à partir de 0 ! `line vty 0 4` inclut les lignes 0, 1, 2, 3 et 4 → soit **5 connexions simultanées** (TP6 page 9).',
    ficheTitle: 'line vty 0 4 = 5 sessions',
    ficheNote: 'line vty 0 4 → 5 connexions simultanées (0, 1, 2, 3, 4).'
  },

  // ======================== TP7 : DHCP CISCO, PAT OVERLOAD, TRACERT/FIBRE ========================
  {
    id: 'tp7_01', topic: 'tp7', type: 'match', diff: 2,
    prompt: 'TP7 (Partie 3 — Serveur DHCP sur routeur Cisco) — Associez chaque commande Cisco IOS (ou client) à sa fonction exacte.',
    choices: [
      'Exclut des adresses IP (ex. passerelle, serveurs) pour éviter tout conflit DHCP',
      'Crée et ouvre la configuration d’un pool d’adresses DHCP nommé',
      'Définit l’adresse réseau et le masque distribués par le pool DHCP',
      'Spécifie la passerelle par défaut transmise aux clients DHCP',
      'Affiche la liste des baux / adresses IP attribuées dynamiquement par le routeur',
      'Demande une adresse DHCP en CLI sur un PC Debian (Linux)'
    ],
    rows: [
      { label: 'ip dhcp excluded-address 192.1.1.1', answer: 'Exclut des adresses IP (ex. passerelle, serveurs) pour éviter tout conflit DHCP' },
      { label: 'ip dhcp pool LAN1', answer: 'Crée et ouvre la configuration d’un pool d’adresses DHCP nommé' },
      { label: 'network 192.1.1.0 255.255.255.0', answer: 'Définit l’adresse réseau et le masque distribués par le pool DHCP' },
      { label: 'default-router 192.1.1.1', answer: 'Spécifie la passerelle par défaut transmise aux clients DHCP' },
      { label: 'show ip dhcp binding', answer: 'Affiche la liste des baux / adresses IP attribuées dynamiquement par le routeur' },
      { label: '/sbin/dhclient <interface>', answer: 'Demande une adresse DHCP en CLI sur un PC Debian (Linux)' }
    ],
    explanation: 'TP7 page 5 : il faut TOUJOURS exclure l’IP de la passerelle (et des serveurs fixes comme DNS en TP8) avec `ip dhcp excluded-address`, puis créer `ip dhcp pool`, `network`, `default-router` (et `dns-server` si DNS). Vérification routeur : `show ip dhcp binding`. Vérification Windows : `ipconfig /all`.',
    ficheTitle: 'TP7/TP8 : Serveur DHCP sur Cisco IOS',
    ficheNote: 'ip dhcp excluded-address <IP_debut> [IP_fin] | ip dhcp pool <Nom> | network <Net> <Mask> | default-router <GW> | dns-server <DNS>. Vérif : show ip dhcp binding (routeur), ipconfig /all (Win), /sbin/dhclient <IF> (Debian).'
  },
  {
    id: 'tp7_02', topic: 'tp7', type: 'multi', diff: 3,
    prompt: 'TP7 (Partie 4 — PAT / NAT Overload sur routeur Cisco) — On configure le PAT sur R1 (G0/0/0 = LAN1 interne 192.1.1.0/24, G0/0/1 = réseau intermédiaire externe). Quelles commandes sont nécessaires ?',
    options: [
      'access-list 1 permit 192.1.1.0 0.0.0.255',
      'ip nat inside source list 1 interface g0/0/1 overload',
      'Sur G0/0/0 (côté LAN interne) : `ip nat inside`',
      'Sur G0/0/1 (côté externe / sortie) : `ip nat outside`',
      'Sur G0/0/0 (côté LAN interne) : `ip nat outside`'
    ],
    answers: [0, 1, 2, 3],
    explanation: 'TP7 page 6 : 1) ACL définissant le réseau interne avec masque générique/wildcard (`0.0.0.255` pour `/24`). 2) `ip nat inside source list 1 interface g0/0/1 overload` (`overload` active le PAT par ports !). 3) `ip nat inside` sur l’interface LAN interne, `ip nat outside` sur l’interface de sortie externe. Vérif : `show ip nat translations`. Effacer : `clear ip nat translation`.',
    ficheTitle: 'TP7 : Configuration PAT (NAT Overload) Cisco IOS',
    ficheNote: 'access-list 1 permit <NetInt> 0.0.0.255 | ip nat inside source list 1 interface g0/0/1 overload | (if LAN: ip nat inside ; if WAN: ip nat outside). Vérif : show ip nat translations | Clear : clear ip nat translation.'
  },
  {
    id: 'tp7_03', topic: 'tp7', type: 'single', diff: 2,
    prompt: 'TP7 (Partie 4) — Dans la commande Cisco `ip nat inside source list 1 interface g0/0/1 overload`, quel est le rôle précis du mot-clé `overload` ?',
    options: [
      'Il limite la bande passante de l’interface g0/0/1',
      'Il active le PAT (Port Address Translation) afin de différencier plusieurs sessions internes partageant une même IP publique grâce aux numéros de ports',
      'Il redirige le trafic entrant vers un serveur interne (DNAT)',
      'Il vide automatiquement la table NAT toutes les secondes'
    ],
    answer: 1,
    explanation: 'TP7 page 6 : `source list 1` = ACL des IP internes autorisées ; `interface g0/0/1` = IP publique utilisée en sortie ; `overload` = différencie les sessions grâce aux ports (PAT / NAT Overload).',
    ficheTitle: 'TP7 : Rôle de `overload` en Cisco NAT',
    ficheNote: 'overload = PAT (associe un port source unique à chaque flux interne pour partager 1 seule IP publique).'
  },
  {
    id: 'tp7_04', topic: 'tp7', type: 'single', diff: 1,
    prompt: 'TP7 (Partie 6) — Sous Windows, quelle est la syntaxe exacte de la commande permettant de tracer les sauts (routeurs traversés) vers une destination IP ?',
    options: ['traceroute <IP>', 'tracert <IP>', 'route print <IP>', 'arp -a <IP>'],
    answer: 1,
    explanation: 'Attention à la différence OS : sous Linux/Cisco c’est `traceroute <IP>`, sous Windows c’est `tracert <IP>` !',
    ficheTitle: 'tracert (Windows) vs traceroute (Linux/Cisco)',
    ficheNote: 'Windows : tracert <IP> | Linux & Cisco : traceroute <IP> (utilise TTL=1,2,3... et ICMP Time Exceeded).'
  },

  // ======================== TP8 : INFRASTRUCTURE MUNICIPALE (SYNTHÈSE) ========================
  {
    id: 'tp8_01', topic: 'tp8', type: 'multi', diff: 2,
    prompt: 'TP8 (Infrastructure municipale d’Ivry-sur-Seine) — On dispose de 3 zones : LAN Vert (60 postes + 1 serveur DNS + 1 passerelle), LAN Jaune (30 postes + 1 passerelle), LAN Bleu (30 postes + 1 serveur Web + 1 passerelle), reliés par un triangle de 3 routeurs (3 liaisons inter-routeurs). Quelles affirmations sur le plan VLSM sont exactes ?',
    options: [
      'Le LAN Vert a besoin de 62 adresses hôtes (60 postes + DNS + passerelle) → un préfixe /26 (62 hôtes utiles) convient exactement.',
      'Le LAN Bleu a besoin de 32 adresses hôtes (30 postes + serveur Web + passerelle) → un /27 (30 hôtes) est TROP PETIT, il faut un /26 (62 hôtes) !',
      'Le LAN Jaune a besoin de 31 adresses hôtes (30 postes + passerelle) → un /27 (30 hôtes) est TROP PETIT, il faut un /26 (62 hôtes) !',
      'Les 3 liaisons du triangle de routeurs nécessitent chacune un /30 (2 hôtes utilisables par liaison).',
      'Un /27 suffit pour 30 postes + 1 passerelle.'
    ],
    answers: [0, 1, 2, 3],
    explanation: 'PIÈGE CLASSIQUE DU TP8 ET DE L’EXAMEN ! Il faut TOUJOURS compter la passerelle (interface du routeur) et les serveurs dans le besoin en hôtes ! 30 postes + 1 passerelle = 31 adresses > 30 (capacité d’un /27), donc /27 NE SUFFIT PAS : il faut passer au /26 (62 hôtes) !',
    ficheTitle: 'TP8 : Piège VLSM — Passerelle & Serveurs inclus !',
    ficheNote: 'TOUJOURS additionner postes + serveurs + passerelle ! Ex: 30 postes + 1 passerelle = 31 > 30 (/27 trop petit → /26 obligatoire !).'
  },
  {
    id: 'tp8_02', topic: 'tp8', type: 'multi', diff: 2,
    prompt: 'TP8 — Le LAN Vert utilise DHCP mais héberge le serveur DNS en adressage fixe (1re IP utilisable du LAN Vert). Le LAN Bleu héberge le serveur Web `www.mairie.fr` (1re IP utilisable du LAN Bleu) en adressage statique. Quelles configurations sont indispensables ?',
    options: [
      'Exclure l’adresse IP du serveur DNS ET celle de la passerelle dans la configuration DHCP du LAN Vert (`ip dhcp excluded-address`).',
      'Créer un enregistrement DNS (type A) sur le serveur DNS associant `www.mairie.fr` à l’adresse IPv4 du serveur Web du LAN Bleu.',
      'Indiquer l’adresse IP du serveur DNS aux clients (dans les pools DHCP des LAN Jaune/Vert et en statique dans le LAN Bleu).',
      'Attribuer l’IP du serveur Web en DHCP dynamique sans réservation.'
    ],
    answers: [0, 1, 2],
    explanation: 'Un serveur critique (Web, DNS) doit toujours avoir une IP STATIQUE (jamais en DHCP non réservé), et si un serveur fixe vit dans un LAN DHCP (cas du serveur DNS dans le LAN Vert), son IP doit impérativement être exclue du pool DHCP (`ip dhcp excluded-address`) pour éviter tout conflit !',
    ficheTitle: 'TP8 : Exclusions DHCP & Serveurs DNS/Web',
    ficheNote: 'Serveurs Web/DNS = IP statique (1re IP utile). Si DHCP sur le même LAN → EXCLURE passerelle + serveur DNS du pool DHCP ! DNS enregistrement A : www.mairie.fr → IP Web.'
  },
  {
    id: 'tp8_03', topic: 'tp8', type: 'single', diff: 2,
    prompt: 'TP8 — Dans quel ordre logique se déroulent les échanges réseau lorsqu’un employé du LAN Jaune (cache ARP et DNS vides) tape `http://www.mairie.fr` dans son navigateur ?',
    options: [
      '1) HTTP GET vers le serveur Web → 2) DNS → 3) ARP',
      '1) Requête ARP pour obtenir la MAC de sa passerelle → 2) Requête/Réponse DNS (résolution de www.mairie.fr en IP du serveur Web) → 3) Échange TCP/HTTP vers l’IP du serveur Web (routé vers le LAN Bleu)',
      '1) Requête ARP broadcast qui traverse les routeurs jusqu’au serveur Web → 2) HTTP',
      '1) DHCPDISCOVER → 2) ARP vers le serveur Web directement'
    ],
    answer: 1,
    explanation: 'Question de synthèse de la Partie 4 du TP8 ! Pour contacter le serveur DNS (situé sur un autre LAN, le LAN Vert), le PC doit d’abord résoudre par ARP la MAC de sa PASSERELLE par défaut. Ensuite il interroge le serveur DNS pour obtenir l’IP de `www.mairie.fr`, puis ouvre la connexion TCP/HTTP vers cette IP via le routeur.',
    ficheTitle: 'TP8 : Chaîne complète accès Web (ARP → DNS → TCP/HTTP)',
    ficheNote: 'Accès http://www.mairie.fr (caches vides, DNS sur autre LAN) : 1) ARP pour MAC passerelle → 2) DNS (nom → IP Web) → 3) TCP/HTTP vers IP Web (via routeur).'
  },
  {
    id: 'tp8_04', topic: 'tp8', type: 'single', diff: 1,
    prompt: 'TP8 — Quel est l’intérêt architectural d’interconnecter les 3 routeurs de la mairie en « triangle » (3 liaisons entre R1, R2 et R3) ?',
    options: [
      'Augmenter le nombre de domaines de collision',
      'Assurer une redondance partielle (un chemin alternatif existe si une liaison inter-routeurs tombe en panne)',
      'Supprimer le besoin de configurer des adresses IP sur les routeurs',
      'Fusionner les trois LANs en un seul domaine de diffusion'
    ],
    answer: 1,
    explanation: 'TP8 cahier des charges page 2 : un triangle de routeurs (topologie maillée) assure une redondance partielle entre les zones de la mairie.',
    ficheTitle: 'TP8 : Triangle de routeurs (Redondance)',
    ficheNote: 'Triangle de routeurs = maillage partiel offrant une redondance (chemin de secours en cas de coupure d’un lien).'
  },
  // --- COMPLÉMENTS TP1–TP8 & FICHES TECHNIQUES ---
  {
    id: 'tp1_09', topic: 'tp1', type: 'multi', diff: 2,
    prompt: 'Fiche « IP Address Configuration » & TP1 — Quelles affirmations sur la configuration réseau Linux/Windows sont exactes ?',
    options: [
      'Sous Linux, `sysctl -w net.ipv6.conf.all.disable_ipv6=1` désactive IPv6 pour éviter les interférences lors des tests IPv4.',
      'Sous Windows PowerShell, `Get-NetRoute` affiche la table de routage et `Set-DnsClientServerAddress` configure les serveurs DNS.',
      'Sous Linux, si NetworkManager ne gère pas l’interface, on modifie `/etc/NetworkManager/NetworkManager.conf` (managed=true) puis `systemctl enable/start NetworkManager.service`.',
      'Sous Linux, la commande `ip -c r` affiche la table de routage.',
      'Sous Windows, la commande `ifconfig` (avec un f) est la commande native de l’invite de commandes.'
    ],
    answers: [0, 1, 2, 3],
    explanation: 'Sous Windows c’est `ipconfig` (avec un **p**, pas `ifconfig` !). Toutes les autres commandes viennent directement de la fiche « IP Address Configuration.pdf » et des TP1–TP4.',
    ficheTitle: 'Linux vs Windows CLI (ip -c r / ipconfig / PowerShell)',
    ficheNote: 'Linux : ip -c a (IP), ip -c r (routes), sysctl -w net.ipv6.conf.all.disable_ipv6=1. Windows : ipconfig /all, route print, Get-NetAdapter, Get-NetIPAddress, Get-NetRoute, Set-DnsClientServerAddress.'
  },
  {
    id: 'tp1_10', topic: 'tp1', type: 'single', diff: 1,
    prompt: 'TP1 — Peut-on se connecter depuis un Laptop Windows vers un PC Linux via Telnet (ou SSH) s’ils sont dans le même réseau et que le serveur correspondant tourne sur le PC Linux ?',
    options: [
      'Non, Telnet et SSH ne fonctionnent qu’entre deux machines ayant le même système d’exploitation',
      'Oui : les protocoles réseau (TCP/IP, Telnet, SSH, ICMP) sont indépendants du système d’exploitation (interopérabilité des normes ouvertes)',
      'Oui uniquement via un routeur Cisco',
      'Non, Windows ne peut pas communiquer en IPv4 avec Linux'
    ],
    answer: 1,
    explanation: 'Question posée explicitement au TP1 page 6 (« Est-il possible de se connecter du LAPTOP2 sous Windows sur le PC3 Linux via Telnet ? »). Grâce aux protocoles standardisés (RFC), un client Windows se connecte sans problème à un serveur Linux !',
    ficheTitle: 'TP1 : Interopérabilité Windows ↔ Linux',
    ficheNote: 'Les protocoles standardisés (IP, ICMP, Telnet, SSH, Netcat, HTTP) sont indépendants de l’OS : client Windows ↔ serveur Linux fonctionne nativement.'
  },
  {
    id: 'tp2_06', topic: 'tp2', type: 'single', diff: 2,
    prompt: 'TP2 (Partie 3 & 5) — Après avoir modifié la passerelle par défaut via l’interface graphique (NetworkManager) sur un PC Linux de l’école, quelle action est indispensable pour que le changement soit réellement appliqué ?',
    options: [
      'Redémarrer le routeur Cisco',
      'Désactiver (éteindre) puis réactiver (allumer) l’interface réseau',
      'Lancer Wireshark en root',
      'Débrancher le câble console'
    ],
    answer: 1,
    explanation: 'Rappelé à plusieurs reprises dans le TP2 (pages 6 et 10) : après modification dans NetworkManager GUI, il faut désactiver puis réactiver l’interface réseau (et vérifier avec `ip -c a` et `ip -c r`) pour que les nouveaux paramètres prennent effet.',
    ficheTitle: 'TP2 : Appliquer changement NetworkManager Linux',
    ficheNote: 'Après modif IP/DGW dans NetworkManager GUI : éteindre puis rallumer l’interface réseau, puis vérifier via ip -c a et ip -c r.'
  },
  {
    id: 'tp3_07', topic: 'tp3', type: 'single', diff: 2,
    prompt: 'TP3 (Partie 5) — Dans `iptables`, à quoi correspondent les 3 chaînes par défaut de la table `filter` (`INPUT`, `OUTPUT`, `FORWARD`) ?',
    options: [
      'INPUT = trafic à destination du routeur lui-même ; OUTPUT = trafic émis par le routeur lui-même ; FORWARD = trafic qui TRAVERSE le routeur d’une interface à une autre',
      'INPUT = trafic sortant vers Internet ; OUTPUT = trafic entrant ; FORWARD = uniquement le NAT',
      'Toutes les trois servent uniquement à traduire les adresses IP',
      'FORWARD concerne uniquement les paquets loopback 127.0.0.1'
    ],
    answer: 0,
    explanation: 'Distinction essentielle du TP3 : le trafic entre le réseau interne et le réseau externe TRAVERSE le PC Routeur Linux → il passe donc par la chaîne **`FORWARD`** (d’où `iptables -P FORWARD DROP` et les règles `-A FORWARD -i ... -o ...`).',
    ficheTitle: 'TP3 : Chaînes iptables (INPUT / OUTPUT / FORWARD)',
    ficheNote: 'filter : INPUT (vers le routeur), OUTPUT (depuis le routeur), FORWARD (traverse le routeur entre 2 LAN). nat : PREROUTING (avant routage → DNAT), POSTROUTING (après routage → SNAT/MASQUERADE).'
  },
  {
    id: 'tp3_08', topic: 'tp3', type: 'multi', diff: 2,
    prompt: 'TP3 (Partie 7 — Réinitialisation pare-feu & NAT Linux) — Pour remettre à zéro complètement `iptables` (filter + nat) et tout ré-autoriser à la fin du TP3, quelles commandes exécute-t-on ?',
    options: [
      'iptables -P INPUT ACCEPT ; iptables -P FORWARD ACCEPT ; iptables -P OUTPUT ACCEPT',
      'iptables -F  et  iptables -X',
      'iptables -t nat -F  et  iptables -t nat -X',
      'iptables -P FORWARD DROP'
    ],
    answers: [0, 1, 2],
    explanation: 'TP3 page 11 : on remet les politiques par défaut à `ACCEPT` (`INPUT`, `FORWARD`, `OUTPUT`), on vide les règles (`-F`) et supprime les chaînes perso (`-X`) des deux tables `filter` et `nat`, puis on vérifie avec `iptables -L` et `iptables -t nat -L`.',
    ficheTitle: 'TP3 : Reset complet iptables',
    ficheNote: 'Reset iptables : -P INPUT/FORWARD/OUTPUT ACCEPT, puis -F, -X, -t nat -F, -t nat -X, vérif -L et -t nat -L.'
  },
  {
    id: 'tp4_08', topic: 'tp4', type: 'single', diff: 2,
    prompt: 'TP4 (Partie 6 — ARP Poisoning bidirectionnel) — Pour qu’un attaquant C intercepte le trafic dans LES DEUX SENS (A → B ET B → A) en Man-In-The-Middle entre A (192.168.1.10) et B (192.168.1.20) sur l’interface `eth0`, que doit-il faire ?',
    options: [
      'Lancer une seule fois `arpspoof` uniquement vers A et laisser `ip_forward=0`',
      'Activer `sysctl -w net.ipv4.ip_forward=1` ET lancer deux commandes `arpspoof` : une ciblant A en usurpant B (`-t 192.168.1.10 192.168.1.20`) et une ciblant B en usurpant A (`-t 192.168.1.20 192.168.1.10`)',
      'Désactiver sa propre carte réseau `eth0`',
      'Configurer une route par défaut vers 127.0.0.1'
    ],
    answer: 1,
    explanation: 'Pour un MITM complet (aller + retour), C doit empoisonner le cache de A (en se faisant passer pour B) ET le cache de B (en se faisant passer pour A), tout en activant `ip_forward=1` pour relayer les paquets de façon transparente !',
    ficheTitle: 'TP4 : MITM bidirectionnel avec arpspoof',
    ficheNote: 'MITM complet A↔B : 1) sysctl -w net.ipv4.ip_forward=1 ; 2) arpspoof -i IF -t IP_A IP_B ; 3) arpspoof -i IF -t IP_B IP_A.'
  },
  {
    id: 'tp4_09', topic: 'tp4', type: 'single', diff: 2,
    prompt: 'TP4 (Partie 6) — Comment un administrateur peut-il DÉTECTER une attaque d’ARP Cache Poisoning sur un réseau local ?',
    options: [
      'En observant dans les tables ARP (`arp -a` / `ip n`) que deux adresses IP différentes (ex. un hôte et la passerelle) sont associées à la MÊME adresse MAC, ou que les entrées changent brutalement',
      'En vérifiant que la passerelle est dans le même sous-réseau',
      'En faisant un `ping 127.0.0.1`',
      'Il est totalement impossible de le voir dans les tables ARP ou Wireshark'
    ],
    answer: 0,
    explanation: 'Tableau TP4 page 11 : en fonctionnement normal, les tables ARP sont stables et cohérentes (1 IP ↔ 1 MAC distincte). Sous ARP poisoning, on repère des entrées changeantes, un flot de réponses ARP non sollicitées dans Wireshark, et la MÊME adresse MAC (celle de l’attaquant) associée à plusieurs IP différentes !',
    ficheTitle: 'TP4 : Détection d’ARP Poisoning',
    ficheNote: 'Indice d’ARP Poisoning : même @MAC associée à plusieurs @IP différentes dans arp -a / ip n + flood de réponses ARP dans Wireshark.'
  },
  {
    id: 'tp5_05', topic: 'tp5', type: 'multiinput', diff: 3,
    prompt: 'TP5/TP6 — Complétez les commandes Cisco IOS exactes pour configurer l’interface GigabitEthernet0/0/0 avec l’IP 192.168.10.1/26, l’activer, puis ajouter une route statique vers 10.20.30.0/24 via le Next Hop 172.16.0.2.',
    fields: [
      { label: 'Adresse IP + Masque (sans "ip address")', answers: ['192.168.10.1 255.255.255.192'], displayAnswer: '192.168.10.1 255.255.255.192', placeholder: 'ex: 192.168.10.1 255.255.255.x' },
      { label: 'Commande d’activation de l’interface', answers: ['no shutdown', 'no shut'], displayAnswer: 'no shutdown', placeholder: 'ex: no ...' },
      { label: 'Commande complète de route statique', answers: ['ip route 10.20.30.0 255.255.255.0 172.16.0.2'], displayAnswer: 'ip route 10.20.30.0 255.255.255.0 172.16.0.2', placeholder: 'ip route ...' }
    ],
    explanation: '1) `/26` correspond au masque `255.255.255.192` → `ip address 192.168.10.1 255.255.255.192`.\n2) Activer l’interface → `no shutdown`.\n3) Route statique → `ip route 10.20.30.0 255.255.255.0 172.16.0.2`.',
    ficheTitle: 'TP5/TP6 : Configuration interface & route statique',
    ficheNote: 'interface g0/0/0 → ip address <IP> <MASK> → no shutdown | (config)# ip route <Net> <Mask> <NextHop>.'
  },
  {
    id: 'tp6_06', topic: 'tp6', type: 'single', diff: 2,
    prompt: 'TP6 — Quelle différence existe-t-il entre `login` et `login local` sous `line vty 0 4` sur un routeur Cisco ?',
    options: [
      '`login` utilise le mot de passe défini directement sur la ligne (`password ...`), tandis que `login local` authentifie les utilisateurs à partir de la base locale créée avec `username <nom> ...` (obligatoire pour SSH)',
      '`login` active SSH et `login local` active Telnet',
      'Ce sont deux synonymes strictement identiques',
      '`login local` désactive tous les mots de passe'
    ],
    answer: 0,
    explanation: 'TP6 page 9 : sur `line console 0`, on utilise `password ...` + `login`. Sur `line vty 0 4` avec SSH, on utilise `login local` qui vérifie le couple identifiant/mot de passe défini par `username <nom> privilege 15 secret <mdp>`.',
    ficheTitle: 'TP6 : login vs login local (Cisco IOS)',
    ficheNote: 'login = utilise le password de la ligne (console) | login local = utilise la base locale username ... (requis pour SSH sur VTY).'
  },
  {
    id: 'tp7_05', topic: 'tp7', type: 'single', diff: 2,
    prompt: 'TP7 (Partie 4 — Masque générique / Wildcard ACL Cisco) — Dans `access-list 1 permit 192.168.5.0 0.0.0.255`, que représente `0.0.0.255` ?',
    options: [
      'Un masque de sous-réseau standard /8',
      'Le masque générique (wildcard) inverse de 255.255.255.0 : 0 = octet à vérifier exactement (192.168.5), 255 = n’importe quelle valeur sur le 4e octet',
      'L’adresse IP du serveur DHCP',
      'L’adresse de passerelle par défaut'
    ],
    answer: 1,
    explanation: 'En Cisco ACL, le masque générique (wildcard) est l’inverse bit à bit du masque de sous-réseau : `255.255.255.255 − Masque`. Pour un `/24` (`255.255.255.0`), le wildcard vaut `0.0.0.255`.',
    ficheTitle: 'TP7 : Wildcard mask ACL Cisco',
    ficheNote: 'Wildcard = 255.255.255.255 − Masque (ex: /24 → 0.0.0.255). 0 = bit vérifié, 1 = bit ignoré.'
  },
  {
    id: 'tp7_06', topic: 'tp7', type: 'single', diff: 2,
    prompt: 'TP7 (Partie 4) — Sur un routeur Cisco configuré en PAT, si l’on capture sur Wireshark le trafic d’un ping parti de PC-A (LAN1 interne `192.1.1.10`) vers PC-B (LAN2 externe) sur le lien EXTERNE après R1, quelle adresse IP source observe-t-on ?',
    options: [
      'Toujours 192.1.1.10 (non traduite)',
      'L’adresse IP de l’interface externe (`ip nat outside`, G0/0/1) de R1, grâce à la traduction PAT',
      '0.0.0.0',
      '255.255.255.255'
    ],
    answer: 1,
    explanation: 'TP7 page 6 : c’est exactement ce que l’on vérifie dans Wireshark et via `show ip nat translations` ! En sortant par `g0/0/1` (`ip nat outside`), l’IP source privée du LAN1 est remplacée par l’IP de `g0/0/1` de R1 (Inside Global).',
    ficheTitle: 'TP7 : Vérification PAT dans Wireshark',
    ficheNote: 'Après R1 (côté outside), l’IP source privée du LAN1 est remplacée par l’IP de l’interface outside de R1 (visible dans show ip nat translations).'
  },
  {
    id: 'tp8_05', topic: 'tp8', type: 'single', diff: 1,
    prompt: 'Fiche « Eléments à Installer » & TP3 — Quels services web et paquet d’attaque ARP sont installés dans les TPs sous Linux ?',
    options: [
      'Apache2 (serveur Web HTTP, port 80) et `dsniff` (qui fournit la commande `arpspoof`)',
      'IIS sous Linux et `tracert`',
      'Uniquement PuTTY',
      'Uniquement Cisco Packet Tracer'
    ],
    answer: 0,
    explanation: 'Fiche « Eléments à Installer.pdf » : sous Linux on installe `telnetd`, `openssh-server/client`, `apache2` (serveur Web), `putty`, `wireshark`, et `dsniff` (pour `arpspoof`). Sous Windows : TelnetClient, OpenSSH, serveur Web IIS, PuTTY, Wireshark, Packet Tracer, Nmap (qui inclut Netcat `ncat`).',
    ficheTitle: 'Outils des TPs (Linux vs Windows)',
    ficheNote: 'Linux : apache2 (Web), telnetd, openssh-server, wireshark, tcpdump, dsniff (arpspoof), nc. Windows : IIS (Web), PuTTY, Wireshark, Packet Tracer, Nmap/Netcat.'
  }
];

