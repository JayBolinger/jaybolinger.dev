// Project cards for the home page and the projects page. Porchlight leads, then newest first.
// status: 'done' shows as Complete, 'active' as In progress, 'planned' as Planned.
export const projects = [
  {
    "slug": "porchlight",
    "title": "Porchlight",
    "href": "/projects/porchlight/",
    "external": false,
    "status": "active",
    "date": "2026 to now",
    "summary": "An endpoint security suite for Windows: malware scanning, parental controls, and a password manager in one install, with an AI assistant in testing that explains what the scanner finds.",
    "applies": "Building the tools that raise alerts teaches me how they see an attack, which makes their alerts easier for me to read.",
    "tags": [
      "Claude",
      "Python",
      "Rust",
      "YARA",
      "Chrome MV3"
    ]
  },
  {
    "slug": "christmas-swim-rpg",
    "title": "Christmas Eve Swim RPG",
    "href": "/projects/christmas-swim-rpg/",
    "external": false,
    "status": "done",
    "date": "December 2026",
    "summary": "A Christmas Eve tradition that turns a hard practice into a game. It started in 2023 as a series of challenge sets and has grown every year since, into a full RPG in 2026 with hit points, damage, and a tracker I built with Claude.",
    "applies": "It shows that I can build what I picture, and that I keep growing what I build.",
    "tags": [
      "Claude",
      "JavaScript",
      "CSS"
    ]
  },
  {
    "slug": "swim-importers",
    "title": "Swim results importers",
    "href": "/projects/swim-analytics/#importers",
    "external": false,
    "status": "done",
    "date": "December 2026",
    "summary": "Claude and Google Apps Script importers for my two teams. A meet results PDF updates Lovejoy's best times, event rankings, and athlete time tracker, and a photo of a Metroplex test set becomes logged times.",
    "applies": "Turning messy input into clean records is the same job as getting logs parsed before they reach a SIEM.",
    "tags": [
      "Claude",
      "Apps Script",
      "Google Sheets"
    ]
  },
  {
    "slug": "swim-analytics",
    "title": "Swim analytics",
    "href": "/projects/swim-analytics/",
    "external": false,
    "status": "done",
    "date": "July 2026",
    "summary": "A Google Apps Script tool I built for my coaching staff that compares swimmers, predicts race times, and builds group reports.",
    "applies": "Alert triage takes the same skills: clean up messy data, find the signal, and explain it to someone who has to make a decision.",
    "tags": [
      "Apps Script",
      "Google Sheets"
    ]
  },
  {
    "slug": "soc-lab",
    "title": "Home SOC lab",
    "href": "/projects/soc-lab/",
    "external": false,
    "status": "done",
    "date": "March 2026",
    "summary": "Splunk and Sysmon running on my own Windows 11 machine, with ten rules that search the logs for signs of an attack and raise an alert when they find one.",
    "applies": "A SOC analyst does this every day: getting clean data in, then turning it into alerts someone can act on.",
    "tags": [
      "Splunk",
      "Sysmon",
      "SPL",
      "ATT&CK"
    ]
  },
  {
    "slug": "hash-scanner",
    "title": "Hash-based malware scanner",
    "href": "https://github.com/JayBolinger/Cyber-Sec-Projects/blob/main/mal_scan_v1.py",
    "external": true,
    "status": "done",
    "date": "October 2025",
    "summary": "The 192-line Python script that became Porchlight. It hashes every file in a folder and checks each one against a public database of known malware.",
    "applies": "A hash lookup is one of the first checks an analyst runs on a suspicious file, and writing one showed me where that check falls short.",
    "tags": [
      "Python",
      "hashlib"
    ]
  },
  {
    "slug": "red-blue-capstone",
    "title": "Red team and blue team capstone",
    "href": "/projects/red-blue-capstone/",
    "external": false,
    "status": "done",
    "date": "September 2025",
    "summary": "With two teammates, I planted a backdoor on a Linux server that came back after every reboot. Then we switched sides to find it, remove it, and lock the server down.",
    "applies": "It is incident response from both sides, from how an attacker holds on to how you prove they are gone.",
    "tags": [
      "msfvenom",
      "Metasploit",
      "systemd",
      "UFW"
    ]
  },
  {
    "slug": "pentest-report",
    "title": "Network penetration test",
    "href": "/projects/pentest-report/",
    "external": false,
    "status": "done",
    "date": "September 2025",
    "summary": "Broke into all four machines on a lab network, starting with a web form that would run any command I typed and ending with administrator access on both Windows hosts.",
    "applies": "Seeing how an attacker moves from one machine to the next tells me what to look for in the logs when I am the one defending.",
    "tags": [
      "Nmap",
      "Metasploit",
      "PsExec"
    ]
  }
];

const pick = (slug) => {
  const found = projects.find((p) => p.slug === slug);
  if (!found) throw new Error(`No project named ${slug}`);
  return found;
};

/** The three shown on the home page. */
export const home = ['soc-lab', 'red-blue-capstone', 'pentest-report'].map(pick);
