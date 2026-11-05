import NextLink from "next/link";

import { Logo } from "@/components/icons";
import { ThemeSwitch } from "@/components/theme-switch";
import { LEGAL_UPDATED, type LegalDoc, type LegalSection } from "@/lib/legal";

const LINK_CLASS = "text-primary hover:underline";
const STRONG_CLASS = "font-semibold text-default-900";
const TEXT_CLASS = "mt-3 text-default-600 leading-relaxed";
const LIST_CLASS =
  "mt-3 flex list-disc flex-col gap-2 pl-5 text-default-600 leading-relaxed";

const LINKS =
  /(me@dealwithmuhammad\.com|\+60 11-3986 5270|https?:\/\/[^\s),]*[^\s),.])/g;

/** Plain text with the contact details and web addresses turned into links. */
function Rich({ text }: { text: string }) {
  return (
    <>
      {text.split(LINKS).map((part, i) => {
        if (i % 2 === 0) return part;
        const href = part.startsWith("me@")
          ? `mailto:${part}`
          : part.startsWith("+60")
            ? "https://wa.me/601139865270"
            : part;

        return (
          <a key={part + i} className={LINK_CLASS} href={href}>
            {part}
          </a>
        );
      })}
    </>
  );
}

/** "Label :: text" shows the label in bold. */
function Item({ text }: { text: string }) {
  const split = text.indexOf(" :: ");

  if (split < 0) return <Rich text={text} />;

  return (
    <>
      <strong className={STRONG_CLASS}>{text.slice(0, split)}:</strong>{" "}
      <Rich text={text.slice(split + 4)} />
    </>
  );
}

function Body({ body }: { body: LegalSection["body"] }) {
  return (
    <>
      {body.map((block) =>
        typeof block === "string" ? (
          <p key={block.slice(0, 40)} className={TEXT_CLASS}>
            <Rich text={block} />
          </p>
        ) : (
          <ul key={block[0].slice(0, 40)} className={LIST_CLASS}>
            {block.map((item) => (
              <li key={item.slice(0, 40)}>
                <Item text={item} />
              </li>
            ))}
          </ul>
        ),
      )}
    </>
  );
}

/** The shared layout of /privacy and /terms: a plain page inside the site's footer. */
export function LegalPage({ doc }: { doc: LegalDoc }) {
  const other =
    doc.path === "/privacy"
      ? { href: "/terms", label: "Terms of Use" }
      : { href: "/privacy", label: "Privacy Policy" };

  return (
    <div className="mx-auto w-full max-w-3xl pb-16">
      <header className="flex items-center justify-between gap-3 py-4">
        <NextLink
          aria-label="Progress home"
          className="flex items-center gap-2.5"
          href="/"
        >
          <Logo className="rounded-[9px]" size={32} />
          <span className="font-semibold">Progress</span>
        </NextLink>
        <div className="flex items-center gap-3">
          <ThemeSwitch />
          <dwm-apps current="progress" />
        </div>
      </header>
      <h1 className="mt-8 text-3xl font-bold tracking-tight sm:text-4xl">
        {doc.title}
      </h1>
      <p className="mt-2 text-sm text-default-500">
        Last updated {LEGAL_UPDATED}
      </p>
      {doc.intro ? <p className={TEXT_CLASS}>{doc.intro}</p> : null}
      <div className="mt-10 flex flex-col gap-9">
        {doc.sections.map((s) => (
          <section key={s.heading}>
            <h2 className="text-xl font-semibold text-default-900">
              {s.heading}
            </h2>
            <Body body={s.body} />
          </section>
        ))}
      </div>
      <p className="mt-10 text-sm text-default-500">
        See also the{" "}
        <NextLink className={LINK_CLASS} href={other.href}>
          {other.label}
        </NextLink>
        .
      </p>
    </div>
  );
}
