/* ==========================================================================
   BANQUE EXHAUSTIVE COURS — CHAPITRES 1 À 4 (ESIEA 3A Réseaux)
   Couvre 100 % des diapositives des 4 chapitres + pièges des examens blancs
   ========================================================================== */

window.COURS_QUESTIONS = [
  // ======================== CHAPITRE 1 : INTRO & BASES IPV4 ========================
  {
    id: 'ch1_01', topic: 'ch1', type: 'tf', diff: 1,
    prompt: 'La description « ARPANET » correspond à « Système historique transmettant des messages en code Morse ».',
    answer: false,
    explanation: 'FAUX. C’est le Télégraphe (1800, guerre de Sécession) qui transmettait des messages en code Morse. ARPANET (1972, issu de l’ARPA 1960) est le réseau à commutation de paquets reliant des universités, ancêtre d’Internet.',
    ficheTitle: 'Histoire des réseaux (Télégraphe / RTC / ARPANET)',
    ficheNote: 'Télégraphe (1800) = code Morse | RTC (1900) = voix | ARPA (1960) → ARPANET (1972) = ancêtre Internet (universités + Défense).'
  },
  {
    id: 'ch1_02', topic: 'ch1', type: 'single', diff: 1,
    prompt: 'À quel système historique (1900) correspond la fonction « transmission de la voix » ?',
    options: ['Télégraphe', 'RTC historique (Réseau Téléphonique Commuté)', 'ARPANET', 'Metro Ethernet'],
    answer: 1,
    explanation: 'Le RTC (Réseau Téléphonique Commuté), apparu vers 1900 dans la frise du cours, est dédié à la transmission de la voix.',
    ficheTitle: 'RTC historique (1900)',
    ficheNote: 'RTC (Réseau Téléphonique Commuté, 1900) = transmission de la voix.'
  },
  {
    id: 'ch1_03', topic: 'ch1', type: 'tf', diff: 2,
    prompt: 'La description « Duplex intégral (Full-duplex) » correspond à « Mode bidirectionnel où chacun émet à son tour ».',
    answer: false,
    explanation: 'FAUX. « Bidirectionnel où chacun émet à son tour » est la définition du Semi-duplex (Half-duplex). En Duplex intégral (Full-duplex), les deux équipements émettent et reçoivent SIMULTANÉMENT. En Simplex, la communication est unidirectionnelle.',
    ficheTitle: 'Directions de flux (Simplex / Half / Full-duplex)',
    ficheNote: 'Simplex = 1 seul sens | Semi-duplex (Half) = 2 sens chacun son tour | Duplex intégral (Full) = 2 sens simultanément.'
  },
  {
    id: 'ch1_04', topic: 'ch1', type: 'multi', diff: 2,
    prompt: 'Quelles affirmations suivantes sont exactes concernant les équipements et liaisons ?',
    options: [
      'La description « lien dédié à deux équipements » correspond à « Connexion point à point ».',
      'L’équipement appelé « Routeur » relie plusieurs réseaux IP.',
      'L’équipement appelé « Répéteur » relie plusieurs réseaux IP.',
      'L’équipement appelé « Routeur » régénère un signal affaibli.',
      'L’équipement appelé « Répéteur » régénère un signal affaibli.'
    ],
    answers: [0, 1, 4],
    explanation: 'Une connexion point à point est dédiée à 2 équipements (vs multipoint partagée). Le Routeur (couche 3) interconnecte plusieurs réseaux IP. Le Répéteur (couche 1) régénère un signal affaibli par la distance.',
    ficheTitle: 'Équipements intermédiaires & Liaisons',
    ficheNote: 'Point à point = lien dédié à 2 équipements | Multipoint = lien partagé. Répéteur (C1) régénère signal | Hub (C1) diffuse à tous les ports | Pont (C2) filtre entre 2 segments | Switch (C2) commute dans un LAN | Routeur (C3) relie réseaux IP | AP = Wi-Fi.'
  },
  {
    id: 'ch1_05', topic: 'ch1', type: 'single', diff: 1,
    prompt: 'Quel rôle joue une caméra IP lorsqu’elle envoie un flux vidéo vers un serveur ?',
    options: ['Répéteur', 'Commutateur', 'Dispositif terminal source', 'Routeur'],
    answer: 2,
    explanation: 'Une caméra IP (comme un capteur IoT) est un dispositif terminal (End Device) qui joue le rôle de SOURCE des données applicatives. Une imprimante ou une TV connectée joue un rôle de destination.',
    ficheTitle: 'Dispositifs terminaux (Source vs Destination)',
    ficheNote: 'Terminaux source : caméra IP, capteur IoT | Destination : imprimante réseau, TV connectée | Les deux : PC, smartphone, serveur web.'
  },
  {
    id: 'ch1_06', topic: 'ch1', type: 'multi', diff: 2,
    prompt: 'Quelles affirmations sur les équipements intermédiaires sont exactes ?',
    options: [
      'L’équipement appelé « Pont » répète les signaux reçus sur tous ses autres ports.',
      'L’équipement appelé « Pont » filtre le trafic entre deux segments de réseau.',
      'L’équipement appelé « Concentrateur » filtre le trafic entre deux segments de réseau.',
      'L’équipement appelé « Concentrateur » répète les signaux reçus sur ses autres ports.',
      'L’équipement appelé « Point d’accès » permet aux appareils de se connecter en Wi-Fi.'
    ],
    answers: [1, 3, 4],
    explanation: 'Le Pont (Bridge, couche 2) segmente et filtre le trafic entre deux segments. Le Concentrateur (Hub, couche 1) répète les signaux sur tous ses autres ports sans distinction. Le Point d’accès (AP) fournit l’accès sans fil Wi-Fi.',
    ficheTitle: 'Pont vs Concentrateur (Hub) vs Point d’accès',
    ficheNote: 'Pont (Bridge, C2) = filtre trafic entre 2 segments | Hub (C1) = répète sur tous les autres ports | Point d’accès (AP) = accès Wi-Fi.'
  },
  {
    id: 'ch1_07', topic: 'ch1', type: 'single', diff: 1,
    prompt: 'Quel type de réseau couvre un bâtiment ou un campus ?',
    options: ['PAN', 'MAN', 'LAN', 'WAN'],
    answer: 2,
    explanation: 'PAN = personnel (1–10 m, Bluetooth) ; LAN = local (bâtiment/campus, quelques dizaines/centaines de mètres) ; MAN = métropolitain (ville, jusqu’à 50 km) ; WAN = étendu (pays/continents, interconnecte des LAN).',
    ficheTitle: 'Catégories de réseaux (PAN / LAN / MAN / WAN)',
    ficheNote: 'PAN (1–10 m, Bluetooth) | LAN (bâtiment/campus, Ethernet/Wi-Fi) | MAN (ville ≤50 km) | WAN (pays/monde, interconnecte LAN, géré par FAI).'
  },
  {
    id: 'ch1_08', topic: 'ch1', type: 'multi', diff: 1,
    prompt: 'Quelles affirmations sont exactes ?',
    options: [
      'Un réseau personnel à proximité d’une personne est appelé « PAN ».',
      'Un réseau reliant plusieurs sites d’une même ville (jusqu’à 50 km) est appelé « WAN ».',
      'Un réseau reliant des sites dans plusieurs pays est appelé « WAN ».',
      'Le terme « internet » avec un i minuscule désigne de multiples réseaux interconnectés, tandis qu’« Internet » avec un I majuscule désigne le réseau mondial.'
    ],
    answers: [0, 2, 3],
    explanation: 'Une ville (jusqu’à 50 km) correspond à un MAN, pas un WAN. Le cours distingue bien « internet » (minuscule : interconnexion de réseaux) et « Internet » (majuscule : réseau mondial).',
    ficheTitle: 'MAN vs WAN & internet vs Internet',
    ficheNote: 'MAN = zone urbaine (≤50 km). WAN = plusieurs villes/pays. "internet" (i min) = réseaux interconnectés | "Internet" (I maj) = réseau mondial.'
  },
  {
    id: 'ch1_09', topic: 'ch1', type: 'single', diff: 1,
    prompt: 'Quelle topologie utilise un câble principal partagé entre tous les postes ?',
    options: ['Maillée', 'Étoile', 'Bus', 'Anneau'],
    answer: 2,
    explanation: 'En topologie Bus, tous les postes partagent un câble principal : si ce câble est coupé, tout le réseau s’arrête. En Étoile, ils sont reliés à un switch/hub central. En Anneau, chaque poste est relié à 2 voisins en cercle. En Maillée, plusieurs chemins redondants existent.',
    ficheTitle: 'Topologies physiques (Bus, Étoile, Anneau, Maillée)',
    ficheNote: 'Bus : câble partagé (coupure = panne totale) | Étoile : switch central (panne switch = panne totale, panne 1 câble = 1 poste) | Anneau : cercle 2 voisins | Maillée : redondance maximale, coût élevé.'
  },
  {
    id: 'ch1_10', topic: 'ch1', type: 'multi', diff: 2,
    prompt: 'Quelles affirmations sur les topologies de réseau sont exactes ?',
    options: [
      'La topologie « Maillée » offre plusieurs chemins redondants entre les équipements.',
      'La topologie « Anneau » relie chaque poste à deux voisins pour former un cercle.',
      'La topologie « Étoile » utilise un câble principal partagé.',
      'Dans une topologie en étoile, la panne du câble d’un seul poste bloque tout le réseau.',
      'Dans une topologie en étoile, la panne du switch central unique affecte tous les postes de cette étoile.'
    ],
    answers: [0, 1, 4],
    explanation: 'En étoile, couper un câble n’affecte que le poste concerné, mais si l’équipement central (switch) tombe en panne, tous les postes de l’étoile sont affectés.',
    ficheTitle: 'Conséquences des pannes selon la topologie',
    ficheNote: 'Bus coupé = tout le bus interrompu. Étoile : 1 câble coupé = 1 poste isolé ; switch central HS = toute l’étoile HS. Maillée = tolérance aux pannes.'
  },
  {
    id: 'ch1_11', topic: 'ch1', type: 'match', diff: 2,
    prompt: 'Étude de déploiement. Associez chaque situation à la connexion, topologie, technologie d’accès ou conséquence de panne appropriée.',
    choices: [
      'Point à point',
      'Multipoint',
      'Étoile',
      'Satellite',
      'Metro Ethernet',
      'Le bus est interrompu'
    ],
    rows: [
      { label: 'Une liaison dédiée entre deux équipements', answer: 'Point à point' },
      { label: 'Plusieurs équipements partagent un même lien', answer: 'Multipoint' },
      { label: 'Les postes sont connectés à un seul switch central', answer: 'Étoile' },
      { label: 'Un site isolé sans réseau terrestre nécessite Internet', answer: 'Satellite' },
      { label: 'Deux bureaux d’une même ville nécessitent un accès Ethernet urbain', answer: 'Metro Ethernet' }
    ],
    explanation: 'Correspondances directes du Chapitre 1 : Point à point (2 équipements), Multipoint (partagé), Étoile (switch central), Satellite (site isolé/désert), Metro Ethernet (accès Ethernet urbain entre bureaux d’une même ville).',
    ficheTitle: 'Technologies d’accès Entreprises & Particuliers',
    ficheNote: 'Particuliers : Dial-up (RTC ≤56 kbit/s, bloque tel), DSL (cuivre tel + Internet simultané), Câble (coaxial TV triple play), Cellulaire (3G/4G/5G), Fibre. Entreprises : Ligne louée dédiée, SDSL pro, Metro Ethernet (urbain), Satellite (site isolé).'
  },
  {
    id: 'ch1_12', topic: 'ch1', type: 'multi', diff: 2,
    prompt: 'Quelles affirmations sur les technologies d’accès Internet sont exactes ?',
    options: [
      'L’accès « Dial-up » utilise un modem RTC et atteint au maximum 56 kbit/s dans le cours.',
      'La technologie « DSL » permet de téléphoner et d’accéder à Internet simultanément sur une ligne téléphonique.',
      'Le support « Câble coaxial » permet de fournir Internet par le réseau de télévision câblée (triple play).',
      'La technologie « Dial-up » permet de téléphoner et d’utiliser Internet en même temps.',
      'L’accès « Cellulaire » utilise les antennes relais d’un réseau mobile.'
    ],
    answers: [0, 1, 2, 4],
    explanation: 'En Dial-up (modem RTC ≤ 56 kbit/s), l’utilisation d’Internet EMPÊCHE les appels téléphoniques simultanés. C’est le DSL qui permet les deux en même temps.',
    ficheTitle: 'Dial-up vs DSL vs Câble',
    ficheNote: 'Dial-up = modem RTC ≤56 kbit/s (PAS d’appel simultané). DSL = cuivre téléphonique + appels simultanés. Câble = coaxial TV (triple play).'
  },
  {
    id: 'ch1_13', topic: 'ch1', type: 'single', diff: 2,
    prompt: 'Comment les informations sont-elles transmises sur un canal sans fil d’après le cours ?',
    options: [
      'Uniquement par impulsions électriques continues',
      'Par modulation des paramètres d’une onde électromagnétique (amplitude ASK, fréquence FSK, phase PSK/QAM)',
      'Par impulsions lumineuses dans un cœur de verre',
      'Par codage Manchester sur paires torsadées'
    ],
    answer: 1,
    explanation: 'Les supports guidés utilisent des impulsions électriques (cuivre/coax) ou lumineuses (fibre). Le canal sans fil (non guidé) module l’amplitude (ASK/OOK), la fréquence (FSK), la phase (PSK/QAM) ou la polarisation d’ondes électromagnétiques.',
    ficheTitle: 'Médias guidés vs non guidés',
    ficheNote: 'Guidés : Cuivre/Coax (impulsions électriques), Fibre (lumière). Non guidés : Sans fil (modulation d’ondes : ASK, FSK, PSK, QAM).'
  },
  {
    id: 'ch1_14', topic: 'ch1', type: 'multi', diff: 1,
    prompt: 'Quelles affirmations concernant les adresses IPv4 sont exactes ?',
    options: [
      'Une adresse IPv4 contient 32 bits répartis en 4 octets.',
      'Un octet contient 8 bits et sa valeur décimale maximale est 255.',
      'La représentation IPv4 par quatre nombres séparés par des points est appelée « Notation décimale à points ».',
      'Une adresse IPv4 contient 8 octets.'
    ],
    answers: [0, 1, 2],
    explanation: 'Une adresse IPv4 = 32 bits = 4 octets de 8 bits (0 à 255 chacun), écrite en notation décimale à points (ex. 192.168.1.10).',
    ficheTitle: 'Structure IPv4 (32 bits / 4 octets)',
    ficheNote: 'IPv4 = 32 bits = 4 octets de 8 bits (0 à 255), écrit en « notation décimale à points ». Total = 2³² ≈ 4,29 milliards d’adresses.'
  },
  {
    id: 'ch1_15', topic: 'ch1', type: 'multi', diff: 2,
    prompt: 'Quelles affirmations sur le masque de sous-réseau et le calcul réseau sont exactes ?',
    options: [
      'Le paramètre appelé « Masque de sous-réseau » distingue les parties réseau et hôte d’une adresse IPv4.',
      'L’opération appelée « ET logique » (AND) permet de calculer l’adresse réseau à partir d’une IPv4 et de son masque.',
      'Le nombre de bits à 1 du masque, écrit après une barre oblique (/n), est appelé « Longueur du préfixe ».',
      'La partie commune aux hôtes d’un même sous-réseau est appelée « Partie hôte ».'
    ],
    answers: [0, 1, 2],
    explanation: 'La partie commune aux hôtes d’un même réseau est la « Partie réseau » (bits à 1 dans le masque). La « Partie hôte » (bits à 0) est unique pour chaque hôte. Adresse réseau = IP AND Masque.',
    ficheTitle: 'Masque, Préfixe & ET logique',
    ficheNote: 'Masque = bits à 1 (partie réseau, commune) suivis de bits à 0 (partie hôte, unique). /n = longueur du préfixe. @Réseau = IP AND Masque.'
  },
  {
    id: 'ch1_16', topic: 'ch1', type: 'gap', diff: 1,
    prompt: 'Complétez la phrase en choisissant le terme approprié.',
    before: 'L’adresse dont tous les bits hôtes sont à zéro est appelée « ',
    after: ' ».',
    options: ['Adresse de diffusion', 'Adresse réseau', 'Passerelle par défaut', 'Premier hôte'],
    answer: 'Adresse réseau',
    explanation: 'Tous les bits hôtes à 0 = Adresse réseau. Tous à 0 sauf le dernier à 1 = Premier hôte (Réseau + 1). Tous à 1 sauf le dernier à 0 = Dernier hôte (Broadcast - 1). Tous les bits hôtes à 1 = Adresse de diffusion (Broadcast).',
    ficheTitle: 'Les 4 adresses clés d’un sous-réseau',
    ficheNote: 'Bits hôtes tous à 0 = @Réseau | 00..01 = 1er hôte (@Réseau+1) | 11..10 = Dernier hôte (@Broadcast-1) | tous à 1 = @Diffusion (Broadcast).'
  },
  {
    id: 'ch1_17', topic: 'ch1', type: 'multi', diff: 1,
    prompt: 'Quelles affirmations sont exactes concernant les adresses d’un sous-réseau ?',
    options: [
      'La première adresse utilisable correspond à « Adresse réseau plus un ».',
      'L’adresse dont tous les bits hôtes sont à un est appelée « Adresse de diffusion ».',
      'La dernière adresse utilisable a tous ses bits hôtes à un.',
      'Pour h bits hôtes, le nombre d’adresses IP utilisables pour les hôtes vaut 2^h − 2.'
    ],
    answers: [0, 1, 3],
    explanation: 'La dernière adresse utilisable a tous ses bits hôtes à 1 SAUF le dernier bit à 0 (Broadcast − 1). On retire toujours 2 adresses (réseau + broadcast) aux 2^h adresses totales.',
    ficheTitle: 'Nombre d’adresses totales vs utilisables',
    ficheNote: 'Avec h = 32 − n bits hôtes : IP totales = 2^h | Hôtes utilisables = 2^h − 2 (on retire @Réseau et @Broadcast).'
  },

  // ======================== CHAPITRE 2 : MODÈLES, C1, C2 & SWITCH ========================
  {
    id: 'ch2_01', topic: 'ch2', type: 'single', diff: 1,
    prompt: 'Quelle couche du modèle OSI assure la segmentation, le réassemblage des données et le contrôle de flux (livraison service à service via ports) ?',
    options: ['Physique', 'Liaison de données', 'Réseau', 'Transport'],
    answer: 3,
    explanation: 'La couche 4 (Transport : TCP/UDP) assure la connexion de bout en bout, la segmentation/réassemblage, le contrôle de flux et la livraison service-à-service grâce aux numéros de ports.',
    ficheTitle: 'Modèle OSI — 7 couches & rôles',
    ficheNote: 'C7 Application (services) | C6 Présentation (format, chiffrement, compression) | C5 Session (dialogues) | C4 Transport (segmentation, ports, service-to-service) | C3 Réseau (IP, routage, end-to-end) | C2 Liaison (MAC, trames, hop-to-hop) | C1 Physique (bits, signaux).'
  },
  {
    id: 'ch2_02', topic: 'ch2', type: 'multi', diff: 2,
    prompt: 'Quelles affirmations concernant les couches du modèle OSI sont exactes ?',
    options: [
      'La couche « Présentation » assure la conversion, la compression et le chiffrement des données.',
      'La couche « Présentation » gère les sessions de communication.',
      'La couche « Session » gère les sessions de communication.',
      'La couche « Réseau » est responsable de l’adressage IP et du routage.',
      'La couche « Physique » comprend le contenu applicatif des données.'
    ],
    answers: [0, 2, 3],
    explanation: 'Présentation (C6) = conversion, chiffrement, compression. Session (C5) = gestion des sessions. Réseau (C3) = IP + routage. La couche Physique (C1) transporte uniquement des bits bruts sans comprendre leur contenu.',
    ficheTitle: 'Piège Présentation (C6) vs Session (C5)',
    ficheNote: 'C6 Présentation = conversion, chiffrement, compression. C5 Session = gestion des sessions. C1 Physique ne comprend PAS les données.'
  },
  {
    id: 'ch2_03', topic: 'ch2', type: 'single', diff: 1,
    prompt: 'Quelle unité de données (PDU) obtient-on après avoir encapsulé un paquet IP dans Ethernet ?',
    options: ['Segment TCP', 'Paquet IP', 'Trame', 'Bit'],
    answer: 2,
    explanation: 'Encapsulation descendante : Données (C7-C5) → Segment TCP / Datagramme UDP (C4) → Paquet IP (C3) → Trame Ethernet (C2) → Bits (C1).',
    ficheTitle: 'PDU par couche (Encapsulation)',
    ficheNote: 'C7-5 Données → C4 Segment (TCP)/Datagramme (UDP) → C3 Paquet IP → C2 Trame Ethernet → C1 Bits.'
  },
  {
    id: 'ch2_04', topic: 'ch2', type: 'match', diff: 2,
    prompt: 'Associez chaque type de livraison ou concept réseau à la couche OSI correspondante.',
    choices: ['Couche 1 (Physique)', 'Couche 2 (Liaison de données)', 'Couche 3 (Réseau)', 'Couche 4 (Transport)'],
    rows: [
      { label: 'Transmission saut par saut (Hop-to-Hop) à l’aide des adresses MAC', answer: 'Couche 2 (Liaison de données)' },
      { label: 'Livraison de bout en bout (End-to-End) à l’aide des adresses IP', answer: 'Couche 3 (Réseau)' },
      { label: 'Livraison service à service (Service-to-Service) grâce aux ports', answer: 'Couche 4 (Transport)' },
      { label: 'Encodage du signal et transmission binaire sur le support', answer: 'Couche 1 (Physique)' }
    ],
    explanation: 'C’est une distinction clé du Chapitre 2 : C1 = bits/signaux, C2 = Hop-to-Hop (MAC), C3 = End-to-End (IP), C4 = Service-to-Service (ports).',
    ficheTitle: 'Hop-to-Hop vs End-to-End vs Service-to-Service',
    ficheNote: 'C2 Liaison = Hop-to-Hop (MAC) | C3 Réseau = End-to-End (IP) | C4 Transport = Service-to-Service (Ports TCP/UDP).'
  },
  {
    id: 'ch2_05', topic: 'ch2', type: 'single', diff: 2,
    prompt: 'Selon le cours (slide FTP couches 5, 6 et 7), que se passe-t-il si l’adresse IP d’un utilisateur change pendant une session FTP active ?',
    options: [
      'La session continue de façon transparente grâce à la couche Session native de FTP',
      'L’utilisateur doit se reconnecter au serveur FTP car FTP s’appuie sur les couches 3 et 4 pour reconnaître les utilisateurs',
      'Le switch met à jour automatiquement la session FTP',
      'FTP bascule automatiquement en UDP'
    ],
    answer: 1,
    explanation: 'FTP omet la couche Session intrinsèque et s’appuie sur les informations des couches 3 (IP) et 4 (ports) pour reconnaître un utilisateur : si son IP change, il doit se reconnecter.',
    ficheTitle: 'Cas particulier FTP (Couches 5–7)',
    ficheNote: 'FTP n’a pas d’identifiant de session indépendant : il s’appuie sur C3/C4 → si l’IP change, reconnexion obligatoire.'
  },
  {
    id: 'ch2_06', topic: 'ch2', type: 'single', diff: 1,
    prompt: 'Quel mode de livraison vise un groupe sélectionné de destinataires abonnés ?',
    options: ['Unicast', 'Multicast', 'Broadcast', 'Anycast'],
    answer: 1,
    explanation: 'Unicast = 1 source → 1 destinataire. Multicast = 1 source → un groupe sélectionné de destinataires. Broadcast = 1 source → tous les hôtes du réseau local.',
    ficheTitle: 'Modes de livraison (Unicast / Multicast / Broadcast)',
    ficheNote: 'Unicast = 1 dest | Multicast = groupe sélectionné (IP 224–239, MAC 01-00-5E-XX-XX-XX) | Broadcast = tous les hôtes locaux (MAC FF:FF:FF:FF:FF:FF).'
  },
  {
    id: 'ch2_07', topic: 'ch2', type: 'multi', diff: 2,
    prompt: 'Quelles affirmations sur les organismes de normalisation et les RFC sont exactes ?',
    options: [
      'L’organisme « IETF » développe et entretient les technologies Internet et TCP/IP au moyen des RFC.',
      'L’organisme « IRTF » mène la recherche à long terme sur Internet et les protocoles TCP/IP.',
      'L’organisme « IEEE » est responsable du projet de normalisation LAN 802.',
      'Un brouillon Internet (Internet Draft) a un statut officiel permanent dès sa création.',
      'La norme TIA/EIA-568 définit le câblage commercial UTP (longueurs, connecteurs RJ-45, brochage).'
    ],
    answers: [0, 1, 2, 4],
    explanation: 'Un Internet Draft est un document de travail SANS statut officiel et d’une durée de validité de 6 mois avant de pouvoir éventuellement devenir une RFC. IETF = standards/RFC, IRTF = recherche, IEEE = projet 802, TIA/EIA-568 = câblage commercial.',
    ficheTitle: 'Organismes de normalisation & RFC',
    ficheNote: 'Internet Draft (6 mois, non officiel) → RFC. IETF = standards TCP/IP (RFC) | IRTF = recherche | ISOC = évolution Internet | IAB = architecture | ICANN/IANA = IP & domaines | IEEE = Projet 802 | TIA/EIA-568 = câblage UTP/RJ-45.'
  },
  {
    id: 'ch2_08', topic: 'ch2', type: 'gap', diff: 1,
    prompt: 'Complétez la phrase en choisissant le terme approprié.',
    before: 'Le codage étudié dans le cours pour Ethernet 10BASE-T est appelé « ',
    after: ' ».',
    options: ['4B/5B', '8B/10B', 'Manchester', 'NRZ'],
    answer: 'Manchester',
    explanation: 'Encodages du cours : 10BASE-T = Manchester (bit 0 = baisse de tension, bit 1 = hausse de tension au milieu de la période) ; 100BASE-TX = 4B/5B ; 1000BASE-T = 8B/10B.',
    ficheTitle: 'Encodages Ethernet (Couche 1)',
    ficheNote: '10BASE-T = Manchester (0=baisse, 1=hausse) | 100BASE-TX = 4B/5B | 1000BASE-T = 8B/10B.'
  },
  {
    id: 'ch2_09', topic: 'ch2', type: 'tf', diff: 2,
    prompt: 'Le débit des bits effectivement transférés sur le support pendant une période donnée est appelé « Bande passante ».',
    answer: false,
    explanation: 'FAUX. C’est le Throughput (Débit) qui mesure les bits réellement transférés. La Bande passante est la capacité théorique maximale. Le Goodput (débit applicatif) ne compte que les données applicatives utiles (Goodput < Throughput ≤ Bande passante).',
    ficheTitle: 'Bande passante vs Throughput vs Goodput vs Latence',
    ficheNote: 'Bande passante = capacité théorique max | Throughput = bits réellement transférés | Goodput = données utiles (Throughput − surcharge/retransmissions) | Latence = temps de trajet A→B.'
  },
  {
    id: 'ch2_10', topic: 'ch2', type: 'tf', diff: 2,
    prompt: 'Le temps de trajet des données entre deux points est appelé « Bande passante ».',
    answer: false,
    explanation: 'FAUX. Le temps de trajet des données entre deux points est appelé « Latence ».',
    ficheTitle: 'Latence vs Bande passante',
    ficheNote: 'Latence = temps de trajet (ms). Goulot d’étranglement = le segment le plus lent limite tout le chemin.'
  },
  {
    id: 'ch2_11', topic: 'ch2', type: 'tf', diff: 3,
    prompt: 'En Ethernet 1000 Mbit/s, les bits voyagent physiquement 10 fois plus vite dans le câble cuivre qu’en Ethernet 100 Mbit/s.',
    answer: false,
    explanation: 'FAUX (piège classique du cours, Ch2 slide 46 !). En 100 Mbit/s comme en 1000 Mbit/s, la vitesse de propagation physique est identique (0,64 × C, facteur de vélocité du support). C’est la quantité de bits émis par seconde (bande passante) qui augmente, pas la vitesse de propagation.',
    ficheTitle: 'Piège vitesse des bits (Facteur de vélocité)',
    ficheNote: '100 Mbit/s et 1000 Mbit/s ont la MÊME vitesse de propagation physique (0,64 × C) : seule la quantité de bits par seconde change.'
  },
  {
    id: 'ch2_12', topic: 'ch2', type: 'multi', diff: 2,
    prompt: 'Quelles affirmations sur les défauts de transmission et la couche physique sont exactes ?',
    options: [
      'La perte d’énergie d’un signal avec la distance est appelée « Atténuation ».',
      'La modification de la forme d’un signal est appelée « Distorsion ».',
      'Une perturbation entre conducteurs voisins dans un câble cuivre est appelée « Diaphonie » (Crosstalk).',
      'La modification de la forme d’un signal est appelée « Diaphonie ».',
      'Le support appelé « Fibre optique » est totalement insensible aux perturbations électromagnétiques (EMI/RFI).'
    ],
    answers: [0, 1, 2, 4],
    explanation: 'Atténuation = perte d’énergie/amplitude avec la distance. Distorsion = changement de forme. Diaphonie (Crosstalk) = interférence entre fils voisins. La fibre optique transmet de la lumière et est totalement immunisée contre EMI/RFI.',
    ficheTitle: 'Défauts de transmission (C1)',
    ficheNote: 'Atténuation = perte d’énergie avec distance | Distorsion = changement de forme | Diaphonie (Crosstalk) = interférence entre conducteurs voisins | EMI/RFI = parasites électromagnétiques (fibre 100% immunisée).'
  },
  {
    id: 'ch2_13', topic: 'ch2', type: 'single', diff: 1,
    prompt: 'Quel sigle désigne un câble à paires torsadées blindées ?',
    options: ['UTP', 'STP', 'RJ-45', 'SFP'],
    answer: 1,
    explanation: 'STP = Shielded Twisted Pair (paires torsadées blindées). UTP = Unshielded Twisted Pair (non blindées, les plus courantes, connecteur RJ-45). SFP = module émetteur-récepteur fibre optique.',
    ficheTitle: 'Câbles cuivre UTP / STP & Connecteurs',
    ficheNote: 'UTP = non blindé (connecteur RJ-45, max 100 m) | STP = blindé | SFP = module fibre sur switch/routeur.'
  },
  {
    id: 'ch2_14', topic: 'ch2', type: 'match', diff: 2,
    prompt: 'Associez chaque type de câble cuivre (sans Auto-MDIX) à son usage ou sa norme.',
    choices: ['Câble droit (T568A-A ou T568B-B)', 'Câble croisé (T568A à T568B)', 'Câble Rollover (inversé Cisco)'],
    rows: [
      { label: 'Relier un PC à un Switch, ou un Switch à un Routeur', answer: 'Câble droit (T568A-A ou T568B-B)' },
      { label: 'Relier deux équipements similaires (Routeur–Routeur, Switch–Switch, PC–PC)', answer: 'Câble croisé (T568A à T568B)' },
      { label: 'Relier un PC au port Console d’un routeur ou switch Cisco', answer: 'Câble Rollover (inversé Cisco)' }
    ],
    explanation: 'Droit = équipements différents (même séquence couleur aux 2 bouts). Croisé = équipements identiques (T568A d’un côté, T568B de l’autre ; remplacé aujourd’hui par Auto-MDIX). Rollover = câble console propriétaire Cisco.',
    ficheTitle: 'Câbles Droit vs Croisé vs Rollover',
    ficheNote: 'Droit (T568A/A ou B/B) = différents (PC-Switch, Switch-Routeur). Croisé (T568A/B) = identiques (R-R, S-S, PC-PC) sauf Auto-MDIX. Rollover = câble console Cisco.'
  },
  {
    id: 'ch2_15', topic: 'ch2', type: 'multi', diff: 2,
    prompt: 'Quelles affirmations concernant la fibre optique et les normes Ethernet sont exactes ?',
    options: [
      'Une gaine jaune identifie une fibre optique monomode.',
      'Une gaine orange ou aqua identifie une fibre optique multimode.',
      'La norme « 100BASE-FX » utilise un support en fibre optique.',
      'La norme « 100BASE-TX » utilise un support cuivre UTP.',
      'En fibre optique, un seul brin de fibre suffit historiquement pour le duplex intégral (Full-duplex).'
    ],
    answers: [0, 1, 2, 3],
    explanation: 'La lumière ne circulant historiquement que dans un sens par brin, DEUX fibres sont nécessaires pour le mode duplex intégral (cordons duplex). Monomode = jaune (longue distance, jusqu’à 100 km), Multimode = orange/aqua. 100BASE-FX = fibre, 100BASE-TX = UTP Cat5.',
    ficheTitle: 'Fibre optique & Normes 100/1000BASE',
    ficheNote: 'Monomode = jaune | Multimode = orange/aqua | Full-duplex = 2 fibres. 100BASE-TX = UTP | 100BASE-FX = fibre | 1000BASE-T = UTP 4 paires | 1000BASE-SX/LX = fibre | 1000BASE-CX = STP.'
  },
  {
    id: 'ch2_16', topic: 'ch2', type: 'multi', diff: 2,
    prompt: 'Quelles affirmations sur la trame Ethernet 802.3 sont exactes ?',
    options: [
      'Le Préambule (7 octets) et le SFD (1 octet, 10101011) servent à la synchronisation et délimitent le début de la trame.',
      'La taille minimale d’une trame Ethernet valide (sans préambule) est de 64 octets et sa taille maximale est de 1518 octets.',
      'Une trame de moins de 64 octets (fragment de collision / avorton) est abandonnée par le récepteur.',
      'Si le champ Longueur/Type est supérieur à 1536, il indique le type de PDU couche 3 encapsulé.',
      'Le champ FCS (4 octets) utilise un CRC pour la détection d’erreurs en queue de bande.'
    ],
    answers: [0, 1, 2, 3, 4],
    explanation: 'Toutes ces caractéristiques de la trame 802.3 sont exactes (Chapitre 2, slide 90) : Préambule 7o + SFD 1o (10101011) + MAC Dest 6o + MAC Src 6o + Longueur/Type 2o (<1518 = longueur, >1536 = type) + Données + FCS 4o (CRC). Taille valide : 64 à 1518 octets (<64 = avorton, >1518 = jumbo).',
    ficheTitle: 'Trame Ethernet 802.3 (Champs & Tailles)',
    ficheNote: 'Préambule (7o) + SFD (1o, 10101011) + MAC Dst (6o) + MAC Src (6o) + Type/Long (2o : <1518=long, >1536=type) + Data + FCS CRC (4o). Taille : min 64o (<64 avorton rejeté), max 1518o (>1518 jumbo).'
  },
  {
    id: 'ch2_17', topic: 'ch2', type: 'single', diff: 2,
    prompt: 'Dans une trame Wi-Fi IEEE 802.11, quel champ assure le contrôle du séquencement et des trames fragmentées ?',
    options: ['Durée', 'Contrôle de séquence', 'Adresse 4', 'FCS'],
    answer: 1,
    explanation: 'Dans 802.11 (slide 92) : « Contrôle de séquence » gère le séquencement et la fragmentation. « Adresse 4 » n’est utilisée qu’en mode ad hoc. « FCS » sert au contrôle d’erreur L2.',
    ficheTitle: 'Trame Wi-Fi 802.11',
    ficheNote: '802.11 : Contrôle de séquence = séquencement & fragmentation | Adresse 4 = mode ad hoc uniquement | FCS = détection d’erreurs.'
  },
  {
    id: 'ch2_18', topic: 'ch2', type: 'tf', diff: 2,
    prompt: 'Une adresse MAC Ethernet s’écrit avec 48 chiffres hexadécimaux.',
    answer: false,
    explanation: 'PIÈGE CLASSIQUE DE L’EXAMEN BLANC ! Une adresse MAC Ethernet contient 48 BITS (6 octets), ce qui correspond à 12 chiffres hexadécimaux (car 1 chiffre hexa = 4 bits : 12 × 4 = 48 bits).',
    ficheTitle: 'Piège Adresse MAC (Bits vs Hexa & OUI)',
    ficheNote: 'MAC = 48 BITS = 6 octets = 12 chiffres hexadécimaux (PAS 48 hexa !). OUI = 3 premiers octets (24 bits / 6 hexa) attribués par l’IEEE au constructeur.'
  },
  {
    id: 'ch2_19', topic: 'ch2', type: 'multi', diff: 2,
    prompt: 'Quelles affirmations concernant les adresses MAC Ethernet sont exactes ?',
    options: [
      'Le préfixe constructeur de 3 octets (24 bits) d’une adresse MAC est appelé « OUI ».',
      'Une adresse MAC Ethernet s’écrit avec 12 chiffres hexadécimaux.',
      'L’adresse MAC de diffusion (Broadcast) est FF:FF:FF:FF:FF:FF (48 bits à 1).',
      'Une adresse MAC Multicast IPv4 commence par le préfixe 01-00-5E.',
      'Une adresse MAC Ethernet contient 32 bits.'
    ],
    answers: [0, 1, 2, 3],
    explanation: 'MAC = 48 bits = 12 hexa (32 bits c’est IPv4 !). OUI = 24 bits (3 octets) assignés par l’IEEE. Broadcast MAC = FF:FF:FF:FF:FF:FF. Multicast IPv4→MAC commence par 01-00-5E.',
    ficheTitle: 'MAC Broadcast & Multicast',
    ficheNote: 'Broadcast MAC = FF:FF:FF:FF:FF:FF | Multicast MAC = 01-00-5E-XX-XX-XX (+ 23 bits inférieurs de l’IP multicast).'
  },
  {
    id: 'ch2_20', topic: 'ch2', type: 'tf', diff: 2,
    prompt: 'Le commutateur (switch) apprend les entrées de sa table MAC en examinant le champ « MAC destination » des trames entrantes.',
    answer: false,
    explanation: 'PIÈGE ABSOLU ! Le switch APPREND (construit sa table MAC / Table CAM) en examinant la « MAC SOURCE » et le port entrant. Il CHOISIT le port de sortie (commute) en examinant la « MAC DESTINATION ».',
    ficheTitle: 'Switch : Apprentissage vs Commutation',
    ficheNote: 'Table MAC = Table CAM. Phase 1 Apprentissage = lit MAC SOURCE (+ port entrant). Phase 2 Transfert = lit MAC DESTINATION (connue → unicast sur ce port ; inconnue ou FF:FF:FF:FF:FF:FF → flooding sur tous les ports SAUF port entrant = N−1).'
  },
  {
    id: 'ch2_21', topic: 'ch2', type: 'gap', diff: 1,
    prompt: 'Complétez la phrase en choisissant le terme approprié.',
    before: 'La table des adresses MAC d’un commutateur (switch) est aussi appelée « ',
    after: ' ».',
    options: ['Table ARP', 'Table CAM', 'Table NAT', 'Table de routage'],
    answer: 'Table CAM',
    explanation: 'CAM = Content Addressable Memory. C’est le synonyme officiel de la table d’adresses MAC d’un switch dans le cours (Chapitre 2, slide 109).',
    ficheTitle: 'Table CAM (Switch)',
    ficheNote: 'Table MAC d’un switch = Table CAM (Content Addressable Memory).'
  },
  {
    id: 'ch2_22', topic: 'ch2', type: 'multi', diff: 2,
    prompt: 'Que fait un hôte terminal lorsqu’il reçoit une trame Ethernet ?',
    options: [
      'Si la MAC destination est FF:FF:FF:FF:FF:FF (Broadcast), il accepte et désencapsule la trame.',
      'Si la MAC destination est unicast et différente de sa propre MAC, il rejette la trame.',
      'Si la MAC destination est multicast et que l’hôte n’est pas membre du groupe, il rejette la trame.',
      'Si la MAC destination est unicast et égale à sa propre MAC, il accepte, désencapsule et transmet le paquet à la couche 3.'
    ],
    answers: [0, 1, 2, 3],
    explanation: 'Toutes les 4 règles proviennent exactement de l’organigramme du Chapitre 2 (slide 105) sur le traitement des trames au niveau des dispositifs terminaux.',
    ficheTitle: 'Traitement des trames par un hôte terminal',
    ficheNote: 'Broadcast → accepte | Unicast = sa MAC → accepte, sinon rejette | Multicast = membre du groupe → accepte, sinon rejette.'
  },

  // ======================== CHAPITRE 3 : COUCHE RÉSEAU, ROUTAGE, FLSM, VLSM ========================
  {
    id: 'ch3_01', topic: 'ch3', type: 'multi', diff: 2,
    prompt: 'Quelles sont les caractéristiques fondamentales du protocole IP décrites dans le cours ?',
    options: [
      'Sans connexion (aucune session établie avant l’envoi du paquet)',
      'Acheminement au mieux (Best-Effort : ne garantit pas la livraison)',
      'Indépendant vis-à-vis des supports (cuivre, fibre, sans fil)',
      'Zéro fiabilité (ne retransmet pas et ne réordonne pas les paquets)',
      'Garantit la livraison dans l’ordre grâce aux accusés de réception IP'
    ],
    answers: [0, 1, 2, 3],
    explanation: 'IP est sans connexion, best-effort, indépendant du support et sans fiabilité. La fiabilité (retransmission, ordre, accusés de réception) est assurée par TCP en couche 4, pas par IP.',
    ficheTitle: '4 propriétés du protocole IP',
    ficheNote: 'IP = Sans connexion + Acheminement au mieux (Best-Effort) + Indépendant du support + Zéro fiabilité (4 opérations C3 : adressage, encapsulation, routage, désencapsulation).'
  },
  {
    id: 'ch3_02', topic: 'ch3', type: 'single', diff: 1,
    prompt: 'Quel champ de l’en-tête IPv4 contient la valeur binaire 0100 ?',
    options: ['Protocole', 'Services différenciés (DS)', 'Version', 'TTL'],
    answer: 2,
    explanation: 'Le champ Version (4 bits) vaut 0100 (4 en décimal) pour un paquet IPv4.',
    ficheTitle: 'En-tête IPv4 — Champs clés',
    ficheNote: 'Version (4b = 0100) | DS / ex-ToS (8b, priorité QoS) | TTL (8b, −1 par routeur, rejet à 0) | Protocole (1=ICMP, 6=TCP, 17=UDP) | Identification + Flags + Décalage (fragmentation) | IP src (32b) | IP dst (32b).'
  },
  {
    id: 'ch3_03', topic: 'ch3', type: 'single', diff: 1,
    prompt: 'Comment appelle-t-on le champ IPv4 de 8 bits servant à la priorité des paquets, anciennement nommé ToS (Type of Service) ?',
    options: ['Identification', 'TTL', 'Services différenciés (DS)', 'Somme de contrôle'],
    answer: 2,
    explanation: 'Le champ DS (Services différenciés, 8 bits), anciennement Type of Service (ToS), définit la priorité QoS de chaque paquet IPv4.',
    ficheTitle: 'Champ DS (Services différenciés)',
    ficheNote: 'DS (Services différenciés, 8 bits) = ex-ToS, définit la priorité (QoS) du paquet IPv4.'
  },
  {
    id: 'ch3_04', topic: 'ch3', type: 'multi', diff: 2,
    prompt: 'Quelles affirmations sur les champs de l’en-tête IPv4 sont exactes ?',
    options: [
      'Le champ Protocole d’IPv4 vaut 1 pour ICMP.',
      'Le champ Protocole d’IPv4 vaut 6 pour TCP.',
      'Le champ Protocole d’IPv4 vaut 17 pour UDP.',
      'Les champs Identification, Indicateurs et Décalage de fragment assurent le suivi d’un paquet fragmenté.',
      'Le champ TTL vaut 17 pour UDP.'
    ],
    answers: [0, 1, 2, 3],
    explanation: 'Valeurs du champ Protocole IPv4 à connaître par cœur : 1 = ICMP, 6 = TCP, 17 = UDP. TTL limite la durée de vie (nombre de routeurs traversés).',
    ficheTitle: 'Champ Protocole IPv4 (1 / 6 / 17)',
    ficheNote: 'Champ Protocole IPv4 : ICMP = 1 | TCP = 6 | UDP = 17. Suivi fragmentation = Identification + Indicateurs + Décalage de fragment.'
  },
  {
    id: 'ch3_05', topic: 'ch3', type: 'tf', diff: 2,
    prompt: 'Le champ Protocole d’IPv4 vaut TTL pour ICMP.',
    answer: false,
    explanation: 'FAUX (piège de substitution de l’examen blanc). Le champ Protocole d’IPv4 vaut 1 pour ICMP (6 pour TCP, 17 pour UDP).',
    ficheTitle: 'Valeurs Protocole IPv4',
    ficheNote: 'ICMP = 1, TCP = 6, UDP = 17.'
  },
  {
    id: 'ch3_06', topic: 'ch3', type: 'multi', diff: 1,
    prompt: 'Quelles adresses appartiennent aux plages IPv4 privées (RFC 1918, non routables sur Internet) ?',
    options: [
      '10.25.4.1 (bloc 10.0.0.0/8)',
      '172.20.1.1 (bloc 172.16.0.0/12 : 172.16.0.0 à 172.31.255.255)',
      '172.32.5.1',
      '192.168.45.1 (bloc 192.168.0.0/16)',
      '192.169.1.1'
    ],
    answers: [0, 1, 3],
    explanation: 'Les 3 blocs privés RFC 1918 : 10.0.0.0/8 (10.x.x.x), 172.16.0.0/12 (172.16 à 172.31 uniquement ! Donc 172.32.5.1 est PUBLIQUE), et 192.168.0.0/16 (192.168.x.x).',
    ficheTitle: 'Plages IPv4 privées RFC 1918',
    ficheNote: '10.0.0.0/8 | 172.16.0.0/12 (172.16..31 ONLY, 172.32 est publique !) | 192.168.0.0/16. Non routables Internet → traduites par NAT.'
  },
  {
    id: 'ch3_07', topic: 'ch3', type: 'single', diff: 1,
    prompt: 'Quel mécanisme traduit des adresses IPv4 privées en adresses IPv4 publiques à la frontière du réseau d’entreprise ?',
    options: ['ARP', 'DNS', 'NAT', 'APIPA'],
    answer: 2,
    explanation: 'NAT (Network Address Translation) traduit les adresses IPv4 privées en publiques sur le routeur reliant le réseau interne au FAI. PAT (NAT Overload) ajoute la traduction de ports pour partager une seule IP publique.',
    ficheTitle: 'NAT / PAT',
    ficheNote: 'NAT = traduit IPv4 privées → publiques sur le routeur de sortie. PAT (Overload) = partage 1 IP publique grâce aux ports.'
  },
  {
    id: 'ch3_08', topic: 'ch3', type: 'multi', diff: 2,
    prompt: 'Quelles affirmations sur les adresses IPv4 spéciales sont exactes ?',
    options: [
      'L’adresse 127.0.0.1 (bloc 127.0.0.0/8) sert à tester la pile TCP/IP locale (Loopback).',
      'Le bloc 169.254.0.0/16 correspond aux adresses lien-local APIPA attribuées automatiquement si aucun serveur DHCP ne répond.',
      'Le bloc 169.254.0.0/16 sert à tester le routage mondial sur Internet.',
      'En IPv6, l’adresse de bouclage (Loopback) correspond à ::1.'
    ],
    answers: [0, 1, 3],
    explanation: '127.0.0.0/8 (127.0.0.1, ::1 en IPv6) = Loopback (test pile TCP/IP locale). 169.254.0.0/16 = APIPA / Link-Local (auto-configuration si absence de serveur DHCP).',
    ficheTitle: 'Adresses spéciales (Loopback & APIPA)',
    ficheNote: '127.0.0.0/8 (127.0.0.1 / IPv6 ::1) = Loopback (test pile TCP/IP) | 169.254.0.0/16 = APIPA (pas de serveur DHCP).'
  },
  {
    id: 'ch3_09', topic: 'ch3', type: 'match', diff: 2,
    prompt: 'Associez chaque classe historique IPv4 (RFC 790) à sa plage du 1er octet ou son masque par défaut.',
    choices: ['Classe A', 'Classe B', 'Classe C', 'Classe D', 'Classe E'],
    rows: [
      { label: '0 à 127 — masque par défaut /8 (50 % de l’espace IPv4)', answer: 'Classe A' },
      { label: '128 à 191 — masque par défaut /16 (25 % de l’espace IPv4)', answer: 'Classe B' },
      { label: '192 à 223 — masque par défaut /24', answer: 'Classe C' },
      { label: '224 à 239 — Multicast (Multidiffusion)', answer: 'Classe D' },
      { label: '240 à 255 — Adresses expérimentales', answer: 'Classe E' }
    ],
    explanation: 'Ancien adressage par classe (RFC 790, 1981) : A = 0–127 (/8, 50%), B = 128–191 (/16, 25%), C = 192–223 (/24), D = 224–239 (Multicast), E = 240–255 (Expérimental).',
    ficheTitle: 'Classes historiques IPv4 (RFC 790)',
    ficheNote: 'A: 0–127 (/8, 50%) | B: 128–191 (/16, 25%) | C: 192–223 (/24) | D: 224–239 (Multicast) | E: 240–255 (Expér.).'
  },
  {
    id: 'ch3_10', topic: 'ch3', type: 'tf', diff: 2,
    prompt: 'L’autorité centrale appelée « IANA » gère les blocs d’adresses IPv4/IPv6 mondiaux et les attribue aux RIR (Registres Internet Régionaux).',
    answer: true,
    explanation: 'VRAI (Ch3 slide 16). Hiérarchie : IANA (autorité centrale mondiale) → RIR (5 registres régionaux ex. RIPE NCC) → FAI → Entreprises / particuliers. Attention au piège inverse : « L’autorité centrale appelée RIR gère les blocs d’adresses Internet » est FAUX (l’autorité centrale est l’IANA, les RIR sont régionaux).',
    ficheTitle: 'Hiérarchie attribution IP (IANA → RIR → FAI)',
    ficheNote: 'IANA (autorité centrale mondiale) → RIR (registres régionaux : RIPE, ARIN...) → FAI → Entreprises.'
  },
  {
    id: 'ch3_11', topic: 'ch3', type: 'tf', diff: 3,
    prompt: 'L’autorité centrale appelée « RIR » gère les blocs d’adresses Internet au niveau mondial.',
    answer: false,
    explanation: 'FAUX (piège exact de l’examen blanc tentative 2 Q44 !). L’autorité centrale mondiale est l’IANA. Les RIR sont les organismes régionaux d’enregistrement qui reçoivent leurs blocs de l’IANA.',
    ficheTitle: 'Piège IANA vs RIR',
    ficheNote: 'Autorité centrale mondiale = IANA (PAS RIR !). RIR = régional.'
  },
  {
    id: 'ch3_12', topic: 'ch3', type: 'multi', diff: 2,
    prompt: 'Quelles affirmations concernant les zones réseau et le routage sont exactes ?',
    options: [
      'La partie interne d’une entreprise accessible uniquement en interne (IP privées) est appelée « Intranet ».',
      'La zone contenant des ressources exposées sur Internet (ex. serveur Web, IP publiques) est appelée « DMZ ».',
      'Un réseau associé à une interface active et configurée du routeur est appelé « Réseau directement connecté ».',
      'Dans le cours, une liaison inter-routeurs point à point de deux hôtes utilise habituellement le préfixe /30.',
      'Sous Windows, la commande « route print » (ou « netstat -r ») affiche la table de routage.'
    ],
    answers: [0, 1, 2, 3, 4],
    explanation: 'Toutes ces 5 affirmations sont exactes et reviennent constamment dans l’examen blanc.',
    ficheTitle: 'Intranet / DMZ / Routage / Windows route print',
    ficheNote: 'Intranet = interne privé | DMZ = ressources exposées Internet | Liaison R-R = /30 (2 hôtes) | Windows table routage = route print ou netstat -r.'
  },
  {
    id: 'ch3_13', topic: 'ch3', type: 'single', diff: 1,
    prompt: 'Quelle règle permet à un routeur de choisir l’entrée la plus spécifique lorsque plusieurs routes correspondent à une adresse IP de destination ?',
    options: ['Route par défaut', 'Préfixe le plus long (Longest Prefix Match)', 'Passerelle par défaut', 'ET logique simple'],
    answer: 1,
    explanation: 'Le routeur applique toujours la règle du préfixe le plus long (Longest Prefix Matching) : ex. entre /16, /24 et /26 qui matchent tous une IP, il choisit /26. Si aucune route ne correspond, il utilise la route par défaut 0.0.0.0/0, sinon il abandonne le paquet.',
    ficheTitle: 'Règle du préfixe le plus long (LPM)',
    ficheNote: 'Longest Prefix Match = parmi les routes qui matchent l’IP dest, toujours choisir le préfixe /n le plus grand. Sinon 0.0.0.0/0, sinon paquet abandonné.'
  },
  {
    id: 'ch3_14', topic: 'ch3', type: 'multi', diff: 2,
    prompt: 'Quelles affirmations comparent correctement le routage statique et le routage dynamique ?',
    options: [
      'Une route statique est configurée manuellement par l’administrateur.',
      'Une route statique doit être ajustée manuellement en cas de modification de la topologie.',
      'Le routage dynamique (ex. OSPF) découvre automatiquement les réseaux distants et actualise les chemins si la topologie change.',
      'Une route statique s’adapte automatiquement aux pannes sans intervention humaine.'
    ],
    answers: [0, 1, 2],
    explanation: 'Le routage statique est manuel (idéal petits réseaux non redondants) et ne s’adapte pas seul aux changements. Le routage dynamique (ex. OSPF) découvre et met à jour les chemins automatiquement.',
    ficheTitle: 'Routage Statique vs Dynamique',
    ficheNote: 'Statique = manuel (petits réseaux), à modifier à la main si panne/changement. Dynamique (ex. OSPF) = découverte & mise à jour auto.'
  },
  {
    id: 'ch3_15', topic: 'ch3', type: 'tf', diff: 1,
    prompt: 'L’équipement appelé « Routeur » arrête normalement la propagation des broadcasts entre réseaux.',
    answer: true,
    explanation: 'VRAI. Les switches propagent les broadcasts sur tous leurs autres ports (1 même domaine de diffusion). Le routeur est le seul équipement qui sépare et arrête les domaines de broadcast : chaque interface d’un routeur délimite un domaine de diffusion distinct.',
    ficheTitle: 'Domaines de diffusion (Broadcast)',
    ficheNote: 'Switch propage broadcasts (1 domaine). Routeur ARRÊTE les broadcasts : 1 interface routeur = 1 domaine de diffusion.'
  },
  {
    id: 'ch3_16', topic: 'ch3', type: 'multi', diff: 2,
    prompt: 'Quelles affirmations distinguent correctement FLSM et VLSM ?',
    options: [
      'La méthode FLSM (Fixed Length Subnet Mask) utilise le même masque pour tous les sous-réseaux.',
      'La méthode VLSM (Variable Length Subnet Mask) permet de sous-réseauter un sous-réseau avec des masques différents pour éviter le gaspillage d’adresses IP.',
      'Dans un plan VLSM, il faut toujours commencer par allouer le sous-réseau ayant le PLUS GRAND besoin en hôtes.',
      'Dans un plan VLSM, on commence toujours par allouer les liaisons /30 avant les grands LAN.'
    ],
    answers: [0, 1, 2],
    explanation: 'Règle d’or du VLSM : TOUJOURS trier et allouer du plus grand besoin en hôtes au plus petit (et les liens WAN /30 en dernier) afin d’éviter tout chevauchement d’adresses.',
    ficheTitle: 'FLSM vs VLSM (Règle d’or)',
    ficheNote: 'FLSM = même masque partout (gaspillage sur liens /30). VLSM = masques variables ; TOUJOURS allouer du PLUS GRAND besoin au plus petit (/30 en dernier).'
  },
  {
    id: 'ch3_17', topic: 'ch3', type: 'single', diff: 2,
    prompt: 'Quelles sont les caractéristiques obligatoires d’une passerelle par défaut (DGW) pour un hôte ?',
    options: [
      'Avoir une adresse IP dans un autre sous-réseau que l’hôte',
      'Avoir une adresse IP dans le même sous-réseau que l’hôte et être capable de transférer le trafic hors du réseau local',
      'Être obligatoirement un switch de couche 2',
      'Avoir l’adresse 127.0.0.1'
    ],
    answer: 1,
    explanation: 'Une passerelle par défaut (interface du routeur local) doit impérativement appartenir au MÊME sous-réseau que l’hôte (sinon l’hôte ne peut pas l’atteindre via ARP sur son LAN).',
    ficheTitle: 'Passerelle par défaut (DGW)',
    ficheNote: 'DGW = interface du routeur dans le MÊME sous-réseau que l’hôte. Absente ou mauvais réseau → local OK, distant KO.'
  },

  // ======================== CHAPITRE 4 : LOCAL/DISTANT, DNS, ARP, ICMP, DHCP ========================
  {
    id: 'ch4_01', topic: 'ch4', type: 'multi', diff: 2,
    prompt: 'Un hôte A envoie un paquet vers un serveur web situé sur un réseau distant (derrière un routeur R). Quelles affirmations sont exactes pour le PREMIER saut (entre A et R) ?',
    options: [
      'L’IP de destination du paquet est l’IPv4 du serveur distant.',
      'L’IP source du paquet est l’IPv4 de l’hôte A.',
      'La MAC de destination de la trame est la MAC de la passerelle par défaut (interface de R côté A).',
      'La MAC de destination de la trame est la MAC du serveur distant.',
      'L’IP de destination du paquet est l’IPv4 de la passerelle par défaut.'
    ],
    answers: [0, 1, 2],
    explanation: 'Règle d’or Paquet vs Trame : les adresses IP (source & destination) restent FIXES de bout en bout (IP dst = serveur distant). Les adresses MAC changent à CHAQUE saut : au 1er saut vers un réseau distant, MAC dst = MAC de la passerelle par défaut !',
    ficheTitle: 'Paquet vs Trame (Local vs Distant)',
    ficheNote: 'IP src & IP dst = FIXES de bout en bout (IP dst = serveur final). MAC src & MAC dst = changent à chaque saut (Local → MAC hôte final ; Distant 1er saut → MAC passerelle par défaut).'
  },
  {
    id: 'ch4_02', topic: 'ch4', type: 'single', diff: 2,
    prompt: 'Quel protocole permet à un hôte de trouver l’adresse IP correspondant à un nom de domaine (ex. harvard.edu) ?',
    options: ['ARP', 'DHCP', 'DNS', 'ICMP'],
    answer: 2,
    explanation: 'DNS (Domain Name System, créé en 1983 par Paul Mockapetris et Jon Postel, RFC 1034 et 1035, port 53) traduit un nom de domaine en adresse IP.',
    ficheTitle: 'DNS (RFC 1034 / 1035)',
    ficheNote: 'DNS (port UDP/TCP 53, RFC 1034/1035) = Nom de domaine → @IP. Panne typique : ping IP OK, nom impossible → DNS.'
  },
  {
    id: 'ch4_03', topic: 'ch4', type: 'multi', diff: 2,
    prompt: 'Quelles affirmations concernant le protocole ARP sont exactes ?',
    options: [
      'ARP associe une adresse IPv4 locale connue à une adresse MAC inconnue.',
      'La structure qui mémorise temporairement les associations IPv4–MAC est appelée « Cache ARP » (ou table ARP).',
      'Une requête ARP normale est envoyée dans une trame Ethernet en mode « Broadcast » (MAC destination FF:FF:FF:FF:FF:FF).',
      'Dans le contenu d’une requête ARP, le champ MAC cible inconnue vaut 00:00:00:00:00:00.',
      'Une réponse ARP sollicitée est envoyée dans une trame Ethernet en mode « Unicast ».',
      'Un routeur relaie les requêtes ARP broadcast vers ses autres réseaux.'
    ],
    answers: [0, 1, 2, 3, 4],
    explanation: 'Un routeur NE RELAIE JAMAIS les broadcasts ARP vers ses autres interfaces. Toutes les autres affirmations résument parfaitement ARP (requête en Broadcast FF:FF:FF:FF:FF:FF avec Target MAC 00:00:00:00:00:00, réponse en Unicast).',
    ficheTitle: 'ARP — Requête, Réponse, Cache & Routeur',
    ficheNote: 'ARP résout IPv4 locale → MAC. Requête = Broadcast Ethernet (FF:FF:FF:FF:FF:FF), Target MAC = 00:00:00:00:00:00. Réponse = Unicast. Routeur ne relaie PAS ARP.'
  },
  {
    id: 'ch4_04', topic: 'ch4', type: 'single', diff: 2,
    prompt: 'Lorsqu’une requête ARP broadcast arrive sur un réseau local, que font les hôtes dont l’IPv4 NE correspond PAS à l’IPv4 cible ?',
    options: [
      'Ils renvoient une réponse ARP négative',
      'Ils rejettent la trame et ne répondent pas',
      'Ils la transmettent au routeur par défaut',
      'Ils vident leur cache ARP'
    ],
    answer: 1,
    explanation: 'Toutes les cartes réseau traitent la trame broadcast, désencapsulent la requête ARP et comparent l’IP cible à la leur. Les hôtes non ciblés rejettent la trame sans répondre. Seul l’hôte cible met à jour sa table ARP (avec l’émetteur) et renvoie une réponse ARP unicast.',
    ficheTitle: 'Traitement Requête ARP par hôtes non ciblés',
    ficheNote: 'Requête ARP : tous désencapsulent le broadcast ; non-ciblés rejettent sans répondre ; seul le ciblé met à jour sa table ARP et répond en unicast.'
  },
  {
    id: 'ch4_05', topic: 'ch4', type: 'single', diff: 1,
    prompt: 'Comment appelle-t-on l’attaque qui associe l’adresse IPv4 d’un tiers à l’adresse MAC de l’attaquant dans les caches ARP des victimes ?',
    options: ['DNS Spoofing', 'Empoisonnement ARP (ARP Poisoning / ARP Spoofing)', 'Flooding CAM', 'NAT Overload'],
    answer: 1,
    explanation: 'L’empoisonnement ARP (ARP Cache Poisoning / ARP Spoofing) consiste à envoyer des réponses ARP falsifiées associant l’IP d’un tiers (victime ou passerelle) à la MAC de l’attaquant pour détourner le trafic.',
    ficheTitle: 'ARP Spoofing / Empoisonnement ARP',
    ficheNote: 'Attaquant envoie fausses réponses ARP (IP tiers → MAC attaquant) → trafic détourné (MITM si ip_forward=1, coupure sinon).'
  },
  {
    id: 'ch4_06', topic: 'ch4', type: 'match', diff: 2,
    prompt: 'Associez chaque code ICMPv4 « Destination Unreachable » (Ch4 slide 26) à sa signification exacte.',
    choices: ['Réseau inaccessible', 'Hôte inaccessible', 'Protocole inaccessible', 'Port inaccessible'],
    rows: [
      { label: 'Code 0', answer: 'Réseau inaccessible' },
      { label: 'Code 1', answer: 'Hôte inaccessible' },
      { label: 'Code 2', answer: 'Protocole inaccessible' },
      { label: 'Code 3', answer: 'Port inaccessible' }
    ],
    explanation: 'Codes ICMPv4 Destination Inaccessible du cours : 0 = Réseau inaccessible, 1 = Hôte inaccessible, 2 = Protocole inaccessible, 3 = Port inaccessible (mnémotechnique : R-H-P-P).',
    ficheTitle: 'Codes ICMP Destination Unreachable (0–3)',
    ficheNote: 'ICMP Dest Unreachable : 0 = Réseau | 1 = Hôte | 2 = Protocole | 3 = Port (R-H-P-P).'
  },
  {
    id: 'ch4_07', topic: 'ch4', type: 'multi', diff: 2,
    prompt: 'Quelles affirmations concernant ICMP, ping et traceroute sont exactes ?',
    options: [
      'La commande ping envoie des messages ICMP « Echo Request » et attend des « Echo Reply ».',
      'Le premier ping peut expirer le temps que la résolution ARP s’effectue.',
      'Un échec de ping peut résulter d’un filtrage ICMP (pare-feu), même si l’hôte est allumé.',
      'Lorsque le TTL d’un paquet atteint 0 en transit, le routeur renvoie un message ICMP « Time Exceeded » (Délai dépassé).',
      'La première série de sondes de traceroute utilise un TTL initial de 1, puis l’incrémente (2, 3, 4...).',
      'Dans le résultat de traceroute, un astérisque (*) signifie que le saut a répondu instantanément.'
    ],
    answers: [0, 1, 2, 3, 4],
    explanation: 'Dans traceroute, un astérisque (*) indique un paquet perdu ou un routeur qui n’a pas répondu (filtrage ICMP ou panne). Toutes les autres affirmations sont exactes.',
    ficheTitle: 'ICMP : ping, traceroute & TTL',
    ficheNote: 'ping = Echo Request (type 8) / Echo Reply (type 0). 1er ping peut expirer (ARP). Échec possible par pare-feu ICMP. traceroute = TTL 1, 2, 3... → ICMP Time Exceeded ; "*" = pas de réponse.'
  },
  {
    id: 'ch4_08', topic: 'ch4', type: 'multi', diff: 2,
    prompt: 'Quelles affirmations concernant le protocole DHCPv4 sont exactes ?',
    options: [
      'DHCP peut fournir dynamiquement l’adresse IPv4, le masque, la passerelle par défaut et l’adresse du serveur DNS.',
      'L’ensemble des adresses disponibles pour attribution est appelé « Pool d’adresses » et la durée limitée d’attribution est appelée « Bail ».',
      'Un routeur Cisco peut être configuré pour fournir un service serveur DHCPv4.',
      'Lors de l’acquisition initiale (DORA), le client envoie un DHCPDISCOVER depuis l’IP source 0.0.0.0 vers l’IP destination 255.255.255.255.',
      'Lors du renouvellement d’un bail (2 étapes), le client envoie directement un DHCPREQUEST au serveur d’origine, qui confirme par un DHCPACK.'
    ],
    answers: [0, 1, 2, 3, 4],
    explanation: 'Acquisition initiale DHCP en 4 étapes (DORA) : 1. DHCPDISCOVER (0.0.0.0:68 → 255.255.255.255:67), 2. DHCPOFFER (serveur :67 → :68, yiaddr + lifetime), 3. DHCPREQUEST (broadcast), 4. DHCPACK. Renouvellement en 2 étapes : DHCPREQUEST (unicast) → DHCPACK.',
    ficheTitle: 'DHCPv4 : DORA (4 étapes) & Renouvellement (2 étapes)',
    ficheNote: 'DHCP (UDP 67 serveur / 68 client) fournit IP, masque, passerelle, DNS depuis un Pool pour un Bail. Init (DORA) : DISCOVER (0.0.0.0→255.255.255.255) → OFFER → REQUEST → ACK. Renouvellement : REQUEST (unicast) → ACK.'
  },
  {
    id: 'ch4_09', topic: 'ch4', type: 'match', diff: 2,
    prompt: 'Diagnostic d’incidents. Associez chaque observation indépendante au protocole dont la fonction est directement concernée.',
    choices: ['DHCP', 'DNS', 'ARP', 'ICMP'],
    rows: [
      { label: 'Aucune configuration IP automatique reçue ; acquisition du bail à examiner', answer: 'DHCP' },
      { label: 'IP et masque corrects ; adresse MAC du voisin IPv4 inconnue', answer: 'ARP' },
      { label: 'Une sonde expire en transit lorsque son TTL atteint zéro', answer: 'ICMP' },
      { label: 'Accès par adresse IP réussi ; résolution du nom de domaine impossible', answer: 'DNS' }
    ],
    explanation: 'Association classique de l’examen blanc : bail/config auto → DHCP ; MAC d’une IP locale → ARP ; TTL=0 / ping / traceroute → ICMP ; IP OK mais nom KO → DNS.',
    ficheTitle: 'Diagnostic rapide d’incidents (Ch4)',
    ficheNote: 'Pas d’IP auto / 169.254.x.x → DHCP | MAC locale inconnue → ARP | TTL=0 / ping KO → ICMP | IP OK mais nom KO → DNS.'
  },
  {
    id: 'ch4_10', topic: 'ch4', type: 'match', diff: 2,
    prompt: 'Associez chaque étape du processus DHCPv4 (DORA) aux ports UDP ou adresses utilisés dans l’exemple du cours.',
    choices: [
      '0.0.0.0:68 → 255.255.255.255:67',
      'IP serveur:67 → 255.255.255.255:68 (contient yiaddr & lifetime)',
      'DHCPREQUEST (unicast vers le serveur d’origine)',
      'DHCPACK (confirmation finale & paramètres réseau)'
    ],
    rows: [
      { label: '1. DHCPDISCOVER (client sans IP cherche un serveur)', answer: '0.0.0.0:68 → 255.255.255.255:67' },
      { label: '2. DHCPOFFER (le serveur propose une IP disponible)', answer: 'IP serveur:67 → 255.255.255.255:68 (contient yiaddr & lifetime)' },
      { label: '4. Validation du bail par le serveur', answer: 'DHCPACK (confirmation finale & paramètres réseau)' },
      { label: 'Étape 1 du renouvellement de bail avant expiration', answer: 'DHCPREQUEST (unicast vers le serveur d’origine)' }
    ],
    explanation: 'Dans l’exemple Ch4 slide 40 : le client utilise toujours le port UDP 68 (et l’IP source 0.0.0.0 avant obtention du bail), le serveur utilise le port UDP 67 et propose l’adresse dans le champ yiaddr.',
    ficheTitle: 'DHCP Ports & Champs (67/68, 0.0.0.0, yiaddr)',
    ficheNote: 'Client = UDP 68 (IP init 0.0.0.0) | Serveur = UDP 67 | Broadcast = 255.255.255.255 | IP proposée = champ yiaddr.'
  },
  {
    id: 'ch4_11', topic: 'ch4', type: 'tf', diff: 2,
    prompt: 'Dans l’exemple DHCP du cours, le client utilise initialement l’IP source « 255.255.255.255 » lors du DHCPDISCOVER.',
    answer: false,
    explanation: 'FAUX ! Lors du DHCPDISCOVER, l’IP SOURCE est 0.0.0.0 (le client n’a pas encore d’IP) et l’IP DESTINATION est 255.255.255.255 (broadcast limité).',
    ficheTitle: 'Piège DHCPDISCOVER (Src vs Dst)',
    ficheNote: 'DHCPDISCOVER : IP Source = 0.0.0.0 | IP Destination = 255.255.255.255 (ne pas inverser !).'
  },
  {
    id: 'ch4_12', topic: 'ch4', type: 'tf', diff: 2,
    prompt: 'Lorsqu’un bail DHCP expire sans être renouvelé, le serveur DHCP renvoie l’adresse IPv4 dans le pool pour pouvoir la réattribuer.',
    answer: true,
    explanation: 'VRAI (Ch4 slide 37). Le mécanisme de bail évite que des machines déconnectées ou éteintes bloquent définitivement des adresses IP.',
    ficheTitle: 'Expiration du bail DHCP',
    ficheNote: 'Bail expiré → adresse retournée au pool pour réattribution.'
  },
  // --- COMPLÉMENTS CH1–CH4 (Détails précis des diapositives & pièges) ---
  {
    id: 'ch1_18', topic: 'ch1', type: 'single', diff: 2,
    prompt: 'Quelle zone réseau d’une organisation offre un accès sécurisé à des partenaires ou clients externes autorisés (fournisseurs, collaborateurs) ?',
    options: ['Intranet', 'Extranet', 'DMZ uniquement', 'PAN'],
    answer: 1,
    explanation: 'Intranet = réseau interne privé réservé aux membres de l’organisation. Extranet = extension sécurisée vers des partenaires/fournisseurs externes. DMZ = zone hébergeant des serveurs exposés sur Internet (ex. serveur Web public).',
    ficheTitle: 'Intranet vs Extranet vs DMZ',
    ficheNote: 'Intranet = interne privé | Extranet = partenaires externes autorisés | DMZ = serveurs exposés publiquement (IP publiques).'
  },
  {
    id: 'ch1_19', topic: 'ch1', type: 'single', diff: 2,
    prompt: 'Pour une banque devant relier ses agences à son siège avec une bande passante élevée, constante et garantie point à point, quelle technologie d’accès entreprise du cours est la plus adaptée ?',
    options: ['Dial-up RTC', 'Ligne louée dédiée', 'Bluetooth PAN', 'Satellite'],
    answer: 1,
    explanation: 'Dans le tableau Ch1 slide 38 : Ligne louée dédiée = connexion point à point privée, bande passante garantie (10 Mbps à plusieurs Gbps), exemple typique : banque reliant ses agences à son siège ou interconnexion de datacenters.',
    ficheTitle: 'Ligne louée dédiée (Entreprise)',
    ficheNote: 'Ligne louée dédiée = point à point privée, débit garanti élevé (ex: banque agences ↔ siège, datacenters).'
  },
  {
    id: 'ch1_20', topic: 'ch1', type: 'single', diff: 1,
    prompt: 'Quelle est la portée géographique approximative et la technologie typique d’un réseau MAN (Metropolitan Area Network) ?',
    options: [
      '1 à 10 m — Bluetooth / USB',
      'Quelques dizaines à centaines de mètres — Ethernet / Wi-Fi',
      'Quelques kilomètres (jusqu’à 50 km) — Fibre optique / WiMAX',
      'Plusieurs milliers de kilomètres — Fibre sous-marine / Satellite'
    ],
    answer: 2,
    explanation: 'Tableau Ch1 slide 27 : MAN couvre une zone urbaine (jusqu’à 50 km, ex. mairies/écoles d’une ville) via Fibre optique ou WiMAX.',
    ficheTitle: 'Portée MAN',
    ficheNote: 'MAN = zone urbaine jusqu’à 50 km (Fibre optique, WiMAX ; ex: établissements municipaux).'
  },
  {
    id: 'ch2_23', topic: 'ch2', type: 'match', diff: 2,
    prompt: 'Associez chaque norme IEEE 802 ou Ethernet (Ch2 slides 82–88) à son support ou protocole.',
    choices: ['Ethernet filaire', 'Wi-Fi (WLAN)', 'WPAN (Bluetooth / ZigBee)', 'Fast Ethernet UTP 4 fils Cat3', 'Gigabit Ethernet fibre ondes courtes/longues'],
    rows: [
      { label: 'IEEE 802.3', answer: 'Ethernet filaire' },
      { label: 'IEEE 802.11', answer: 'Wi-Fi (WLAN)' },
      { label: 'IEEE 802.15', answer: 'WPAN (Bluetooth / ZigBee)' },
      { label: '100BASE-T4', answer: 'Fast Ethernet UTP 4 fils Cat3' },
      { label: '1000BASE-SX / 1000BASE-LX', answer: 'Gigabit Ethernet fibre ondes courtes/longues' }
    ],
    explanation: 'Projet 802 : 802.3 = Ethernet, 802.11 = Wi-Fi, 802.15 = WPAN. Fast Ethernet : 100BASE-TX (UTP Cat5), 100BASE-FX (fibre), 100BASE-T4 (UTP Cat3 4 fils). Gigabit : 1000BASE-SX/LX (fibre), 1000BASE-CX (STP), 1000BASE-T (UTP Cat5 4 paires).',
    ficheTitle: 'Normes IEEE 802 & Ethernet (100/1000BASE)',
    ficheNote: '802.3=Ethernet | 802.11=Wi-Fi | 802.15=WPAN. 100BASE-TX=UTP Cat5, FX=fibre, T4=UTP Cat3. 1000BASE-T=UTP, CX=STP, SX/LX=fibre.'
  },
  {
    id: 'ch2_24', topic: 'ch2', type: 'single', diff: 2,
    prompt: 'Quelle est la distance maximale standard d’un câble cuivre UTP Ethernet (Ch2 slide 71) ?',
    options: ['10 mètres', '100 mètres', '1 000 mètres', '100 000 mètres'],
    answer: 1,
    explanation: 'Tableau comparatif UTP vs Fibre (Ch2 slide 71) : UTP = courte distance (1 à 100 mètres), débit 10 Mbit/s–10 Gbit/s ; Fibre optique = longue distance (1 à 100 000 mètres), débit 10 Mbit/s–100 Gbit/s.',
    ficheTitle: 'UTP vs Fibre optique (Chiffres clés)',
    ficheNote: 'UTP : max 100 m, 10M–10G, sensible EMI/RFI, coût faible. Fibre : jusqu’à 100 km, 10M–100G, immunité totale EMI/RFI, coût plus élevé.'
  },
  {
    id: 'ch2_25', topic: 'ch2', type: 'single', diff: 2,
    prompt: 'Comment s’appelle une trame Ethernet dont la taille est inférieure à 64 octets (et que fait le récepteur) ?',
    options: [
      'Trame Jumbo — elle est fragmentée',
      'Fragment de collision (ou trame d’avorton / runt) — elle est abandonnée',
      'Trame Broadcast — elle est diffusée',
      'Trame SFD — elle est mise en cache'
    ],
    answer: 1,
    explanation: 'Ch2 slide 90 : taille valide 802.3 = 64 à 1518 octets (hors préambule). < 64 octets = fragment de collision / trame d’avorton ; > 1518 octets = trame Jumbo / baby giant. Dans les deux cas hors normes, le récepteur abandonne la trame.',
    ficheTitle: 'Tailles hors-normes 802.3 (Avorton & Jumbo)',
    ficheNote: '< 64 octets = fragment de collision / avorton (abandonnée) | > 1518 octets = Jumbo / baby giant (abandonnée si non supportée).'
  },
  {
    id: 'ch2_26', topic: 'ch2', type: 'single', diff: 2,
    prompt: 'Dans un réseau à segments multiples (ex. lien A à 1 Gbit/s, lien B à 10 Mbit/s, lien C à 10 Gbit/s), quel est le débit maximal possible de bout en bout ?',
    options: [
      'La moyenne des trois liaisons',
      '10 Gbit/s (la liaison la plus rapide)',
      '10 Mbit/s (la liaison la plus lente crée un goulot d’étranglement)',
      '1 Gbit/s (la première liaison)'
    ],
    answer: 2,
    explanation: 'Ch2 slide 47 : le débit de bout en bout ne peut jamais dépasser celui de la liaison la plus lente du chemin (goulot d’étranglement / bottleneck).',
    ficheTitle: 'Goulot d’étranglement (Bottleneck)',
    ficheNote: 'Le débit global d’un trajet multi-segments est limité par la liaison la plus lente du chemin.'
  },
  {
    id: 'ch2_27', topic: 'ch2', type: 'single', diff: 2,
    prompt: 'Quelles sont les trois parties de base communes à toute structure générale de trame de couche 2 (Ch2 slide 83) ?',
    options: [
      'Préambule, IP source, IP destination',
      'En-tête (Header), Données (Payload), Queue de bande (Trailer / détection d’erreur)',
      'Port source, Port destination, Checksum',
      'Version, TTL, Protocole'
    ],
    answer: 1,
    explanation: 'Toute trame de couche liaison comporte 3 blocs fondamentaux : En-tête (début de trame, MAC, Type, Contrôle), Données (le paquet L3 encapsulé), et Queue de bande (détection d’erreur FCS/CRC et fin de trame).',
    ficheTitle: 'Structure générale d’une trame L2',
    ficheNote: '3 parties : En-tête (MAC, Type, Contrôle) + Données (paquet IP) + Queue de bande (détection d’erreur FCS).'
  },
  {
    id: 'ch2_28', topic: 'ch2', type: 'single', diff: 1,
    prompt: 'Dans le modèle TCP/IP classique à 4 couches, quelles couches du modèle OSI sont regroupées dans la couche « Application » ?',
    options: [
      'Physique et Liaison de données',
      'Réseau et Transport',
      'Application, Présentation et Session (C7, C6, C5)',
      'Transport, Session et Présentation'
    ],
    answer: 2,
    explanation: 'Correspondance OSI (7) ↔ TCP/IP (4) : C7+C6+C5 → Application ; C4 → Transport ; C3 → Internet ; C2+C1 → Accès réseau. (Certaines sources présentent TCP/IP en 5 couches en séparant C1 Physique et C2 Liaison.)',
    ficheTitle: 'Correspondance OSI (7) ↔ TCP/IP (4)',
    ficheNote: 'OSI C7+C6+C5 = TCP/IP Application | C4 = Transport | C3 = Internet | C2+C1 = Accès réseau.'
  },
  {
    id: 'ch2_29', topic: 'ch2', type: 'single', diff: 2,
    prompt: 'Que fait un switch lorsque la MAC SOURCE d’une trame entrante EXISTE DÉJÀ dans sa table MAC sur ce port ?',
    options: [
      'Il supprime immédiatement l’entrée',
      'Il met à jour (réinitialise) la minuterie de rafraîchissement (aging timer) de cette entrée',
      'Il diffuse la trame en broadcast',
      'Il rejette la trame'
    ],
    answer: 1,
    explanation: 'Organigramme Ch2 slide 110 : si la MAC source existe déjà dans la table, le switch réinitialise sa minuterie de rafraîchissement. Si elle n’existe pas, il l’ajoute avec le numéro du port entrant.',
    ficheTitle: 'Minuterie de rafraîchissement Switch',
    ficheNote: 'MAC source déjà connue → reset du timer de rafraîchissement. Inconnue → ajout (MAC, port entrant).'
  },
  {
    id: 'ch3_18', topic: 'ch3', type: 'single', diff: 2,
    prompt: 'Que fait un routeur lorsqu’il reçoit une trame dont l’adresse IP de destination ne correspond à AUCUNE route de sa table de routage et qu’AUCUNE passerelle de dernier recours (0.0.0.0/0) n’est configurée ?',
    options: [
      'Il diffuse le paquet sur toutes ses interfaces',
      'Il abandonne (rejette) le paquet',
      'Il le renvoie sur le port d’entrée',
      'Il crée automatiquement une route statique'
    ],
    answer: 1,
    explanation: 'Organigramme Ch3 slides 42–43 : correspondance trouvée → transfère vers l’interface indiquée (nouvelle encapsulation L2 avec nouvelles MAC). Pas de correspondance → vérifie passerelle de dernier recours (0.0.0.0/0) ; si absente → paquet abandonné !',
    ficheTitle: 'Décision de routage si aucune route',
    ficheNote: 'Table routage : match (LPM) → transfère ; sinon route par défaut 0.0.0.0/0 ; sinon paquet ABANDONNÉ.'
  },
  {
    id: 'ch3_19', topic: 'ch3', type: 'multi', diff: 2,
    prompt: 'Selon le cours (Ch3 slide 61), quels sont les avantages majeurs de la segmentation en sous-réseaux (subnetting) ?',
    options: [
      'Réduire la taille des domaines de diffusion (moins de trafic broadcast) et améliorer les performances réseau',
      'Permettre d’appliquer des politiques de sécurité entre différents sous-réseaux',
      'Limiter le nombre de dispositifs impactés par une tempête ou erreur de diffusion locale',
      'Supprimer totalement le besoin d’utiliser des routeurs entre sous-réseaux'
    ],
    answers: [0, 1, 2],
    explanation: 'La segmentation réduit les domaines de diffusion, améliore les performances, isole les incidents et permet le filtrage/sécurité entre zones. En revanche, elle NÉCESSITE un routeur pour faire communiquer deux sous-réseaux différents !',
    ficheTitle: 'Intérêts du Subnetting',
    ficheNote: 'Subnetting = petits domaines de broadcast → meilleures perfs, sécurité inter-zones, isolation des incidents (mais routeur requis entre sous-réseaux).'
  },
  {
    id: 'ch3_20', topic: 'ch3', type: 'single', diff: 2,
    prompt: 'Un hôte reçoit un paquet IPv4 dont l’adresse IP destination est 224.10.10.5. Que fait-il selon l’organigramme du cours (Ch3 slide 27) ?',
    options: [
      'Il accepte toujours le paquet car c’est un broadcast',
      'Il l’accepte et le désencapsule UNIQUEMENT s’il est membre du groupe Multicast 224.10.10.5 ; sinon il le rejette',
      'Il le renvoie systématiquement à sa passerelle par défaut',
      'Il le rejette toujours car la classe D est invalide'
    ],
    answer: 1,
    explanation: '224.0.0.0 à 239.255.255.255 = plage Multicast (classe D). L’hôte accepte le paquet seulement s’il est abonné au groupe multicast ; sinon il le rejette.',
    ficheTitle: 'Traitement paquet Multicast (224–239)',
    ficheNote: 'IP 224.0.0.0–239.255.255.255 = Multicast : accepté seulement si membre du groupe, sinon rejeté.'
  },
  {
    id: 'ch3_21', topic: 'ch3', type: 'single', diff: 2,
    prompt: 'Quelle adresse IP source figure TOUJOURS dans un paquet IPv4 normal émis par un hôte (Ch3 slide 22) ?',
    options: [
      'Une adresse de diffusion (Broadcast)',
      'Une adresse Multicast',
      'L’adresse IP unicast de l’hôte source',
      'L’adresse MAC du routeur'
    ],
    answer: 2,
    explanation: 'Ch3 slide 22 : « L’@ source de tout paquet est toujours l’@ unicast de l’hôte source. » Seule l’@IP de destination peut être unicast, multicast ou broadcast (exception : 0.0.0.0 lors du DHCPDISCOVER).',
    ficheTitle: 'IP source d’un paquet IPv4',
    ficheNote: 'L’IP source est toujours unicast (sauf 0.0.0.0 au DHCPDISCOVER). L’IP dest peut être unicast, multicast ou broadcast.'
  },
  {
    id: 'ch3_22', topic: 'ch3', type: 'single', diff: 2,
    prompt: 'Dans l’exemple VLSM du cours (Ch3 slides 75–78), pourquoi découper 192.168.20.0/24 en 8 sous-réseaux /27 (FLSM) puis redécouper le dernier /27 en /30 pour les 3 liaisons WAN ?',
    options: [
      'Parce que les routeurs ne supportent pas les masques /27',
      'Parce que 3 liaisons WAN /27 gaspillaient 28 adresses chacune (84 adresses perdues), alors qu’un /30 ne comporte que 2 hôtes utilisables (0 adresse hôte gaspillée)',
      'Parce que /30 offre 30 hôtes utilisables',
      'Pour augmenter la taille du domaine de broadcast'
    ],
    answer: 1,
    explanation: 'Un /27 donne 30 hôtes ; sur une liaison inter-routeurs (2 interfaces = 2 hôtes), 28 adresses sont gaspillées par lien (3 × 28 = 84 adresses !). En subdivisant un /27 en huit /30 (2 hôtes chacun), on élimine ce gaspillage.',
    ficheTitle: 'Pourquoi /30 sur liens inter-routeurs ?',
    ficheNote: 'Un /30 (255.255.255.252) = 4 IP totales → 2 hôtes utiles (exactement 2 interfaces de routeur, 0 gaspillage).'
  },
  {
    id: 'ch4_13', topic: 'ch4', type: 'single', diff: 2,
    prompt: 'Lors d’un envoi vers un serveur distant via 1 routeur R (Saut 1 : PC → R, Saut 2 : R → Serveur), qu’advient-il de l’en-tête Ethernet (MAC) et de l’en-tête IP lors du passage par le routeur R ?',
    options: [
      'Le routeur garde les mêmes MAC et change les IP',
      'Le routeur désencapsule la trame 1, garde les mêmes IP source et destination, puis ré-encapsule le paquet dans une NOUVELLE trame 2 avec MAC src = interface sortante de R et MAC dst = MAC du serveur (ou prochain routeur)',
      'Le routeur remplace l’IP destination par sa propre IP',
      'Le routeur ne modifie ni les MAC ni le TTL'
    ],
    answer: 1,
    explanation: 'Ch4 slides 4–5 : le routeur change les MAC à chaque saut (nouvelle trame L2) et décrémente le TTL de 1, tout en conservant intactes l’IP source et l’IP destination (hors NAT).',
    ficheTitle: 'Trame 1 vs Trame 2 à travers un routeur',
    ficheNote: 'Passage routeur : IP src & dst inchangées (hors NAT), TTL − 1, NOUVELLE trame L2 (MAC src = interface sortie R, MAC dst = prochain saut / serveur).'
  },
  {
    id: 'ch4_14', topic: 'ch4', type: 'single', diff: 2,
    prompt: 'Un administrateur lance `ping 127.0.0.1` sur un poste et obtient un message d’erreur. Que peut-il en conclure (Ch4 slide 29) ?',
    options: [
      'Le câble Ethernet est débranché du switch',
      'Le serveur DNS ne répond pas',
      'La pile logicielle TCP/IP n’est pas correctement installée ou opérationnelle sur l’hôte local',
      'La passerelle par défaut est éteinte'
    ],
    answer: 2,
    explanation: '127.0.0.1 teste uniquement la pile TCP/IP interne de l’hôte (sans même sortir sur la carte réseau physique). Un échec indique un dysfonctionnement local de la pile TCP/IP.',
    ficheTitle: 'Diagnostic ping progressif (Ch4)',
    ficheNote: '1) ping 127.0.0.1 → pile TCP/IP locale | 2) ping DGW → LAN + interface routeur OK | 3) ping distant → routage inter-réseaux OK.'
  }
];

