import MyWords from "@/components/myWords";
import Seo, { SITE_URL } from "@/components/Seo";
import { CardColour, getCardColourBg } from "@/enum/color";
import { FaChrome } from "@react-icons/all-files/fa/FaChrome";
import { FaFirefox } from "@react-icons/all-files/fa/FaFirefox";
import { FaGithub } from "@react-icons/all-files/fa/FaGithub";
import { MdOpenInNew } from "@react-icons/all-files/md/MdOpenInNew";
import type { ReactNode } from "react";

const title = "Apps — Ioannis Tsiakkas";
const description =
  "Apps and side projects by Ioannis Tsiakkas: sinemas.gr, reSkroutzed, salaryzer.com, anamnesis.page and noisysofa.app.";

type LinkIcon = "external" | "chrome" | "firefox" | "github";

type AppLink = {
  label: string;
  href: string;
  icon: LinkIcon;
  primary?: boolean;
};

type App = {
  id: string;
  name: string;
  tagline: string;
  description: string;
  colour: CardColour;
  links: AppLink[];
  upcoming?: boolean;
};

const linkIcons: Record<LinkIcon, ReactNode> = {
  external: <MdOpenInNew size="16px" aria-hidden="true" />,
  chrome: <FaChrome size="15px" aria-hidden="true" />,
  firefox: <FaFirefox size="15px" aria-hidden="true" />,
  github: <FaGithub size="16px" aria-hidden="true" />,
};

const storeBadges: Partial<Record<LinkIcon, { src: string; alt: string }[]>> = {
  chrome: [
    {
      src: "https://img.shields.io/chrome-web-store/users/amglnkndjeoojnjjeepeheobhneeogcl",
      alt: "Chrome Web Store Users",
    },
    {
      src: "https://img.shields.io/chrome-web-store/v/amglnkndjeoojnjjeepeheobhneeogcl",
      alt: "Chrome Web Store Version",
    },
    {
      src: "https://img.shields.io/chrome-web-store/rating/amglnkndjeoojnjjeepeheobhneeogcl",
      alt: "Chrome Rating",
    },
  ],
  firefox: [
    {
      src: "https://img.shields.io/amo/users/reskroutzed",
      alt: "Firefox Add-on Users",
    },
    {
      src: "https://img.shields.io/amo/v/reskroutzed",
      alt: "Firefox Version",
    },
    {
      src: "https://img.shields.io/amo/stars/reskroutzed",
      alt: "Firefox Rating",
    },
  ],
};

const apps: App[] = [
  {
    id: "sinemas",
    name: "sinemas.gr",
    tagline: "Every cinema in Greece, in one place.",
    description:
      "A cinema aggregator that makes it effortless to browse showtimes and movie listings across Greece. Pick a region or city, find your local cinema and see what is playing tonight.",
    colour: "yellow",
    links: [
      {
        label: "Visit sinemas.gr",
        href: "https://sinemas.gr",
        icon: "external",
        primary: true,
      },
    ],
  },
  {
    id: "reskroutzed",
    name: "reSkroutzed",
    tagline: "Shop smarter on Skroutz.",
    description:
      "An open-source browser extension that flags and hides sponsored listings on skroutz.gr, with price comparison, dark mode and other enhancements. Featured on the Chrome Web Store, rated 5.0 by 1000+ users.",
    colour: "orange",
    links: [
      {
        label: "Get for Chrome",
        href: "https://chromewebstore.google.com/detail/reskroutzed/amglnkndjeoojnjjeepeheobhneeogcl",
        icon: "chrome",
      },
      {
        label: "Get for Firefox",
        href: "https://addons.mozilla.org/en-US/firefox/addon/reskroutzed",
        icon: "firefox",
      },
      {
        label: "GitHub",
        href: "https://github.com/keybraker/skroutz-sponsored-flagger",
        icon: "github",
        primary: true,
      },
    ],
  },
  {
    id: "noisysofa",
    name: "noisysofa.app",
    tagline: "Party games to light up the sofa!",
    description:
      "Party games for one big screen and everyone's phones. Host a shared game session and let players join from their own devices.",
    colour: "pink",
    links: [
      {
        label: "Visit noisysofa.app",
        href: "https://www.noisysofa.app/",
        icon: "external",
        primary: true,
      },
    ],
  },
  {
    id: "salaryzer",
    name: "salaryzer.com",
    tagline: "Know exactly what your salary is worth.",
    description:
      "The most complete salary analysis tool for Greece and Cyprus. Convert gross to net, build a team and compare countries — all locally in your browser, with no data ever leaving the session.",
    colour: "cyan",
    links: [
      {
        label: "Visit salaryzer.com",
        href: "https://salaryzer.com",
        icon: "external",
        primary: true,
      },
    ],
  },
  {
    id: "anamnesis",
    name: "anamnesis.page",
    tagline: "Never forget a step.",
    description:
      "Local-first checklists for the things you do again and again — trips, moves, rentals and big decisions. Reusable templates, named runs and a history worth keeping. No account. No cloud. Free.",
    colour: "purple",
    links: [
      {
        label: "Visit anamnesis.page",
        href: "https://anamnesis.page",
        icon: "external",
        primary: true,
      },
    ],
  },
  {
    id: "coming-next",
    name: "Coming next",
    tagline: "",
    description: "",
    colour: "yellow",
    links: [],
    upcoming: true,
  },
];

const appsJsonLd = {
  "@context": "https://schema.org",
  "@type": "CollectionPage",
  name: title,
  description,
  url: `${SITE_URL}/apps`,
  mainEntity: {
    "@type": "ItemList",
    itemListElement: apps
      .filter((app) => app.links.length > 0)
      .map((app, index) => ({
        "@type": "ListItem",
        position: index + 1,
        name: app.name,
        url: app.links[0].href,
      })),
  },
};

function LinkButton({ link }: { link: AppLink }) {
  const styles = link.primary
    ? "border-tsiakkas-dark bg-tsiakkas-dark text-tsiakkas-light hover:bg-tsiakkas-dark/85"
    : "border-tsiakkas-dark/25 bg-tsiakkas-dark/[0.04] text-tsiakkas-dark hover:border-tsiakkas-dark/50 hover:bg-tsiakkas-dark/[0.08]";

  return (
    <a
      href={link.href}
      target="_blank"
      rel="noopener noreferrer"
      className={`
        inline-flex items-center justify-center gap-2 rounded-full border-2
        px-4 py-2 text-sm font-bold transition-colors duration-300
        focus-visible:outline-none focus-visible:ring-2
        focus-visible:ring-tsiakkas-dark/30
        ${styles}
      `}
    >
      {linkIcons[link.icon]}
      <span>{link.label}</span>
    </a>
  );
}

export default function AppsPage() {
  return (
    <div className="mx-auto w-full">
      <Seo
        title={title}
        description={description}
        path="/apps"
        jsonLd={appsJsonLd}
      />

      <main className="flex w-full flex-col items-center gap-12 sm:gap-16">
        <div className="flex w-full flex-col items-center text-center">
          <MyWords text="My ideas, in my own apps" />
        </div>

        <div className="grid w-full gap-8 sm:gap-10 eq:grid-cols-2">
          {apps.map((app) => (
            <article
              key={app.id}
              id={app.id}
              className={`
                flex scroll-mt-32 flex-col gap-5 rounded-xl p-6 sm:p-8
                ${getCardColourBg(app.colour)}
              `}
            >
              <div>
                <h2 className="text-3xl font-extrabold leading-tight text-tsiakkas-dark">
                  {app.name}
                </h2>
                {app.tagline && (
                  <p className="mt-2 text-lg font-semibold text-tsiakkas-dark/80">
                    {app.tagline}
                  </p>
                )}
              </div>

              {app.upcoming ? (
                <div className="flex min-h-40 flex-1 items-center justify-center">
                  <span
                    className="select-none font-bold text-[10rem] leading-none text-black sm:text-[12rem]"
                    aria-hidden="true"
                  >
                    ?
                  </span>
                </div>
              ) : (
                <p className="text-md font-medium leading-relaxed text-tsiakkas-dark/70">
                  {app.description}
                </p>
              )}

              <div className="mt-auto flex flex-col gap-3 pt-1">
                {app.id === "reskroutzed" && (
                  <div className="flex flex-wrap items-start gap-4">
                    {app.links.map((link) => {
                      const badges = storeBadges[link.icon];
                      if (!badges) return null;
                      return (
                        <div
                          key={link.href}
                          className="flex flex-col items-start gap-1"
                        >
                          {badges.map((badge) => (
                            <img
                              key={badge.src}
                              src={badge.src}
                              alt={badge.alt}
                            />
                          ))}
                        </div>
                      );
                    })}
                  </div>
                )}
                <div className="flex flex-wrap gap-3">
                  {app.links.map((link) => (
                    <LinkButton key={link.href} link={link} />
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>

        <div className="flex w-full flex-col items-center gap-4 px-8 py-10 text-center">
          <p className="
            font-serif text-2xl font-extralight italic tracking-wide
            text-tsiakkas-dark dark:text-tsiakkas-light
          ">
            My work, in my own code
          </p>
          <p className="
            flex flex-col items-center gap-[6px] text-md font-semibold
            text-tsiakkas-dark dark:text-tsiakkas-light
          ">
            <span>Find all my work at</span>
            <a
              href="https://github.com/keybraker"
              target="_blank"
              rel="noopener noreferrer"
              className="text-lg font-extrabold underline-offset-4 hover:underline"
            >
              github.com/keybraker
            </a>
          </p>
        </div>
      </main>
    </div>
  );
}
