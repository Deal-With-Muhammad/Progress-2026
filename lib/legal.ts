// The words of the /privacy and /terms pages. Keep them true to what this site's code does.

export type LegalSection = { heading: string; body: (string | string[])[] };
export type LegalDoc = {
  path: "/privacy" | "/terms";
  title: string;
  description: string;
  intro?: string;
  sections: LegalSection[];
};

export const LEGAL_UPDATED = "5 November 2026";

export const PRIVACY: LegalDoc = {
  path: "/privacy",
  title: "Privacy Policy",
  intro:
    "Progress is a live year progress bar. It needs only one thing about you, your time zone, and here's how it gets it.",
  description:
    "How Progress detects your time zone with ipapi.co, what the visit counter records, and what's stored in your browser.",
  sections: [
    {
      heading: "Who runs this site",
      body: [
        "Progress (progress.dealwithmuhammad.com) is run by me, Muhammad Ahmad, an individual based in Kuala Lumpur, Malaysia. It's a personal project, not a company, and there's no registered business behind it.",
        "You can reach me at me@dealwithmuhammad.com or on WhatsApp at +60 11-3986 5270.",
      ],
    },
    {
      heading: "What's collected and why",
      body: [
        [
          "Your time zone and city :: to measure the year where you are, your browser asks ipapi.co directly when the page opens. ipapi.co receives your IP address and returns your approximate city, country and time zone. That answer stays in the page and isn't sent to my server. If the request fails, the site uses your browser's own time zone instead.",
          "A city you pick :: a place you choose with the Location button stays in the page. Only the fact that you changed it is counted.",
          "Year ranges :: a range you pick is added to the page's address, so you can share it. Anyone you send that link to sees the range.",
          "Visit counts :: every page loads dwm.js, a small counter script from my portfolio site, www.dealwithmuhammad.com. It reports the page path (without the query string), where you came from (saved only as a source name, such as Google), any utm_source or ref tag in the link, the host and path of external links you click, and the name of certain actions: changing the time zone or year range, and sharing. Only that you did it, not which city or range. That request also carries your IP address and browser details. My server uses them to make a one-way daily code, so you count once a day per site, and adds your browser, operating system, device type and country (from Vercel) to running totals. The IP address and browser string aren't saved with the totals.",
        ],
        "I have no accounts, and my code doesn't write your IP address to a database.",
      ],
    },
    {
      heading: "Who it's shared with",
      body: [
        [
          "Vercel :: hosts the site. Like any web host it receives your IP address, browser details and the addresses you request, and it may keep request logs under its own policy. I can't turn that off, and I don't control how long Vercel keeps them.",
          "ipapi.co :: receives your IP address from your browser on each visit, under its own privacy policy.",
          "Upstash :: runs the Redis database that holds the visit counter's daily codes and totals. The database is in the United States.",
        ],
        "I don't sell your data, and there are no ads or ad trackers on this site. Some of these providers are outside Malaysia, so your data may be handled in other countries, including the United States.",
      ],
    },
    {
      heading: "Cookies and browser storage",
      body: [
        "My code sets no cookies. It uses your browser's localStorage for theme (light or dark mode) and dwm:ignore, only if you add ?dwm-ignore=1 to a link, which stops the visit counter in that browser (?dwm-ignore=0 turns it back on). It doesn't store your location, so it's detected again next visit.",
      ],
    },
    {
      heading: "How long it's kept",
      body: [
        [
          "Your location :: gone when you close the page. I don't control how long ipapi.co keeps what it receives.",
          "Daily visitor codes :: expire after 2 days.",
          "Visit totals :: have no expiry date, and I keep them while the site runs. They're counts rather than records about a person, and they're public at https://www.dealwithmuhammad.com/stats/progress.",
          "The counter's abuse limit :: uses your IP address in server memory for a one-minute window. It isn't written to a database, and it's gone when that server instance shuts down.",
          "Vercel's logs :: kept for as long as Vercel keeps them.",
        ],
      ],
    },
    {
      heading: "Security",
      body: [
        "The site is served over HTTPS and has no accounts or forms. I hold no security certifications. No system is perfectly secure.",
      ],
    },
    {
      heading: "Your rights",
      body: [
        "You can ask me for access to, correction of, or deletion of personal data I hold about you. Email me@dealwithmuhammad.com and I'll reply as soon as I can. I don't keep your IP address or location, so there's usually nothing to find. For what ipapi.co holds, you'd need to ask ipapi.co.",
        "Malaysia's Personal Data Protection Act 2010 is the local law on personal data. If you're in the EU or UK, you also have rights under the GDPR, including the right to object to or restrict how your data is used, to ask for a copy in a portable format, and to complain to your data protection authority.",
      ],
    },
    {
      heading: "Children",
      body: [
        "This site isn't for children under 13, and I don't knowingly collect their data.",
      ],
    },
    {
      heading: "Changes to this policy",
      body: [
        "If what the site does with data changes, I'll update this page and the date at the top.",
      ],
    },
  ],
};

export const TERMS: LegalDoc = {
  path: "/terms",
  title: "Terms of Use",
  intro:
    "By using Progress you agree to these terms. They're short, and they're written by me, Muhammad Ahmad, an individual, not a company.",
  description:
    "The rules for using Progress, a free live year progress bar from Muhammad Ahmad.",
  sections: [
    {
      heading: "What this is",
      body: [
        "Progress shows how much of the year has passed in your time zone, updated every second, with the day of the year, ISO week number and days left, plus pages for days left in the year, days until New Year and the current week.",
      ],
    },
    {
      heading: "Free, and provided as-is",
      body: [
        "It's free, with no account and no ads. It's a simple tool for interest and planning. I run it on my own time, and I can change it, limit it or shut it down at any time.",
      ],
    },
    {
      heading: "Acceptable use",
      body: [
        "Please use Progress lawfully. In particular, don't:",
        [
          "use it for anything illegal, or to harass anyone",
          "abuse the site, including heavy scraping or automated traffic meant to skew the public visit counts",
          "copy the site's name or logo to pass something off as mine, or use any content you don't have the right to use",
        ],
      ],
    },
    {
      heading: "Blocking abuse",
      body: [
        "I can block any address or person from the site if I think they're abusing it, with or without notice.",
      ],
    },
    {
      heading: "No warranties, and limited liability",
      body: [
        "The numbers depend on your device's clock and the detected time zone, which can be wrong, for example on a VPN. Don't rely on them for deadlines or anything important.",
        "I make no promises that the site will be accurate, available, secure or fit for any particular purpose. As far as the law allows, I'm not liable for any loss or damage that comes from using it or from being unable to use it. Nothing here limits liability that the law doesn't allow me to limit.",
      ],
    },
    {
      heading: "Governing law",
      body: [
        "Malaysian law governs these terms. If the law where you live gives you rights that can't be taken away, you keep those rights.",
      ],
    },
    {
      heading: "Contact",
      body: [
        "Questions about these terms: me@dealwithmuhammad.com or WhatsApp +60 11-3986 5270. I'm an individual in Kuala Lumpur, Malaysia, not a company.",
      ],
    },
  ],
};
