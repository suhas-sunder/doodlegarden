import type { Route } from "./+types/home";
import { json } from "@remix-run/node";

/* =========================================================
   META
========================================================= */
export function meta({}: Route.MetaArgs) {
  const title = "DoodleGarden | Plushie Art Showcase & Creative Universe";
  const description =
    "DoodleGarden is the official showcase of plushie, mandala, and line-art illustrations - connecting a creative network of art, habits, calm, and imagination.";
  const url = "https://doodlegarden.com/";

  return [
    { title },
    { name: "description", content: description },
    {
      name: "keywords",
      content: [
        "doodlegarden",
        "plushie art",
        "mandala geometry",
        "creative showcase",
        "coloring page art",
        "kawaii line art",
        "calm design",
        "doodle illustration portfolio",
        "creative network",
      ].join(", "),
    },
    { name: "robots", content: "index,follow,max-image-preview:large" },
    { property: "og:title", content: title },
    { property: "og:description", content: description },
    { property: "og:type", content: "website" },
    { property: "og:url", content: url },
    { property: "og:image", content: `${url}og-image.jpg` },
    { name: "twitter:card", content: "summary_large_image" },
    { name: "twitter:title", content: title },
    { name: "twitter:description", content: description },
    { rel: "canonical", href: url },
    { name: "theme-color", content: "#F9A8D4" },
  ];
}

/* =========================================================
   LOADER
========================================================= */
export function loader() {
  return json({ nowISO: new Date().toISOString() });
}

/* =========================================================
   PAGE
========================================================= */
export default function Home({ loaderData: { nowISO } }: Route.ComponentProps) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        name: "DoodleGarden",
        url: "https://doodlegarden.com/",
        description:
          "DoodleGarden is the personal art showcase and creative hub connecting a family of calm, educational, and art-inspired websites.",
      },
      {
        "@type": "Organization",
        name: "DoodleGarden",
        url: "https://doodlegarden.com/",
        logo: "https://doodlegarden.com/logo.png",
        sameAs: [
          "https://www.youtube.com/@DoodleGardenYT",
          "https://www.instagram.com/doodlegarden.art/",
          "https://www.pinterest.com/doodlegarden/",
        ],
      },
    ],
  } as const;

  return (
    <main className="bg-pink-50/30 text-pink-950">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      {/* HEADER */}
      <header className="border-b border-pink-100 bg-white/70 backdrop-blur-sm">
        <div className="mx-auto max-w-7xl px-4 py-3 text-center text-sm text-pink-800">
          🌸 Updated {new Date(nowISO).toLocaleDateString()} • DoodleGarden.com
          – A Creative Universe by Suhas Sunder
        </div>
      </header>

      {/* HERO */}
      <section className="mx-auto max-w-7xl px-4 py-16 text-center space-y-5">
        <h1 className="text-4xl md:text-5xl font-extrabold text-pink-900 leading-tight">
          Welcome to DoodleGarden
        </h1>
        <p className="text-lg md:text-xl text-pink-800 max-w-3xl mx-auto leading-relaxed">
          A calm, creative space where plushie art, mandala geometry, and
          imagination come together. DoodleGarden is both an illustration
          showcase and the hub connecting a network of creative projects built
          around art, mindfulness, and playful learning.
        </p>
      </section>

      {/* ABOUT */}
      <section className="mx-auto max-w-7xl px-4 py-10 space-y-6 leading-relaxed text-pink-800">
        <h2 className="text-2xl font-bold text-pink-900">About DoodleGarden</h2>
        <p>
          <strong>DoodleGarden</strong> began as a personal art archive -
          drawings of plushie animals, geometric mandalas, and fantasy-inspired
          doodles meant to bring calm and joy to everyday life. Today, it acts
          as a central creative hub connecting multiple themed projects that
          explore art, education, and relaxation. Each site within the network
          reflects the same gentle design philosophy: clean lines, friendly
          characters, and mindful storytelling.
        </p>
        <p>
          This space serves as both a portfolio and a map. Visitors can explore
          unique worlds of art and creativity, each with its own tone but linked
          by the same visual identity - soft geometry, clear outlines, and a
          sense of wonder.
        </p>
      </section>

      {/* CREATIVE NETWORK HUB */}
      <section
        id="network"
        className="mx-auto max-w-7xl px-4 py-12 space-y-8 leading-relaxed text-pink-800"
      >
        <h2 className="text-2xl font-bold text-pink-900 text-center">
          🌸 The DoodleGarden Creative Network
        </h2>
        <p className="text-center max-w-3xl mx-auto">
          Explore the interconnected projects that form the DoodleGarden
          ecosystem - creative, educational, and habit-based experiences that
          grow from the same artistic roots.
        </p>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          <div>
            <h3 className="text-lg font-semibold text-pink-900 mb-2">
              🎨 Art & Creativity
            </h3>
            <ul className="space-y-2">
              <li>
                <a
                  href="https://ilovecoloringpage.com"
                  className="font-medium text-pink-900 hover:underline"
                >
                  iLoveColoringPage.com
                </a>{" "}
                – Free printable and digital coloring pages.
              </li>
              <li>
                <a
                  href="https://coloringcardgames.com"
                  className="font-medium text-pink-900 hover:underline"
                >
                  ColoringCardGames.com
                </a>{" "}
                – Playable coloring-based card games.
              </li>
              <li>
                <a
                  href="https://wordmythology.com"
                  className="font-medium text-pink-900 hover:underline"
                >
                  WordMythology.com
                </a>{" "}
                – Art and storytelling inspired by language and folklore.
              </li>
              <li>
                <a
                  href="https://dinowordgame.com"
                  className="font-medium text-pink-900 hover:underline"
                >
                  DinoWordGame.com
                </a>{" "}
                – Prehistoric plushie puzzles and dino-inspired art.
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-lg font-semibold text-pink-900 mb-2">
              🌿 Habits, Calm & Focus
            </h3>
            <ul className="space-y-2">
              <li>
                <a
                  href="https://ilovehabits.com"
                  className="font-medium text-pink-900 hover:underline"
                >
                  iLoveHabits.com
                </a>{" "}
                – The main hub for habit, focus, and mindfulness tools.
              </li>
              <li>
                <a
                  href="https://moodhabits.com"
                  className="font-medium text-pink-900 hover:underline"
                >
                  MoodHabits.com
                </a>{" "}
                – Explore emotional balance and daily mindset habits.
              </li>
              <li>
                <a
                  href="https://ilovecalm.com"
                  className="font-medium text-pink-900 hover:underline"
                >
                  iLoveCalm.com
                </a>{" "}
                – A minimal guide to focus, slow living, and creative calm.
              </li>
              <li>
                <a
                  href="https://sleepingzoo.com"
                  className="font-medium text-pink-900 hover:underline"
                >
                  SleepingZoo.com
                </a>{" "}
                – Cozy art and Lo-Fi visuals for rest and relaxation.
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-lg font-semibold text-pink-900 mb-2">
              💡 Learning & Tools
            </h3>
            <ul className="space-y-2">
              <li>
                <a
                  href="https://ilovegpacalculator.com"
                  className="font-medium text-pink-900 hover:underline"
                >
                  iLoveGpaCalculator.com
                </a>{" "}
                – Simple GPA and grade planning tools.
              </li>
              <li>
                <a
                  href="https://ilovesteps.com"
                  className="font-medium text-pink-900 hover:underline"
                >
                  iLoveSteps.com
                </a>{" "}
                – Steps, calories, and walking habit trackers.
              </li>
              <li>
                <a
                  href="https://financedoodles.com"
                  className="font-medium text-pink-900 hover:underline"
                >
                  FinanceDoodles.com
                </a>{" "}
                – Finance made visual through doodles and analogies.
              </li>
              <li>
                <a
                  href="https://indoorplantsinfo.com"
                  className="font-medium text-pink-900 hover:underline"
                >
                  IndoorPlantsInfo.com
                </a>{" "}
                – Indoor plant guides and care tips.
              </li>
            </ul>
          </div>
        </div>

        <p className="text-center pt-8 text-sm text-pink-700">
          💖 Together, these projects form the DoodleGarden Creative Network - a
          connected universe of calm art, creative learning, and mindful design.
        </p>
      </section>

      {/* ART PHILOSOPHY & PROCESS */}
      <section
        id="art-philosophy"
        className="mx-auto max-w-7xl px-4 py-10 space-y-6 leading-relaxed text-pink-800"
      >
        <h2 className="text-2xl font-bold text-pink-900">
          The Art Philosophy Behind DoodleGarden
        </h2>
        <p>
          Every drawing inside <strong>DoodleGarden</strong> begins with the
          same intention - to create balance through simplicity. Plushie animals
          and mandala geometry might seem playful on the surface, but each
          illustration is carefully structured around proportion, rhythm, and
          calm symmetry. The process starts as hand sketches in notebooks, later
          refined digitally to emphasize clarity and flow. Bold outlines are
          balanced by open spaces, allowing colorists and viewers to breathe
          between lines.
        </p>
        <p>
          The <em>plushie design language</em> is central to the brand: rounded
          forms, soft curves, and gentle expressions that communicate warmth
          without words. These shapes are influenced by minimalist toy design
          and Japanese visual harmony principles. The result is artwork that
          looks welcoming at any age - comforting for children and nostalgic for
          adults who grew up loving tactile simplicity.
        </p>
        <p>
          The second core pillar is <em>mandala geometry</em>. Rather than
          serving a spiritual purpose, DoodleGarden’s mandalas are used to
          express balance, repetition, and natural rhythm. Circular arrangements
          and mirrored structures appear behind or within each plushie,
          representing both motion and calm. This blend of structure and
          softness gives DoodleGarden its instantly recognizable identity -
          peaceful yet playful, intricate yet clear.
        </p>
      </section>

      {/* CALM CREATIVITY */}
      <section
        id="calm-creativity"
        className="mx-auto max-w-7xl px-4 py-10 space-y-6 leading-relaxed text-pink-800"
      >
        <h2 className="text-2xl font-bold text-pink-900">
          The Meaning of Calm Creativity
        </h2>
        <p>
          DoodleGarden is built on the belief that creativity can also be rest.
          In a culture that equates productivity with pressure, this space
          offers a slower rhythm. Drawing, coloring, or even just observing the
          art is meant to lower mental noise and invite quiet focus. The art
          does not shout for attention - it welcomes it gently.
        </p>
        <p>
          Each illustration is made to hold stillness. The characters rarely
          express extreme motion or conflict; instead, they inhabit a state of
          gentle curiosity. The backgrounds are calm, the compositions balanced.
          This makes DoodleGarden a visual refuge - a small moment of peace that
          exists entirely within the viewer’s control. In this sense, coloring
          becomes meditation, line art becomes architecture for calm, and art
          becomes a form of digital breathing space.
        </p>
        <p>
          For artists and educators, these drawings can be tools for focus
          exercises, visual journaling, or design studies. For everyone else,
          they are reminders that creativity need not be loud to be alive. In
          every stroke and every plushie face, there’s an invitation to slow
          down, observe closely, and enjoy the quiet act of creation.
        </p>
      </section>

      {/* FUTURE UNIVERSE */}
      <section
        id="future"
        className="mx-auto max-w-7xl px-4 py-10 space-y-6 leading-relaxed text-pink-800"
      >
        <h2 className="text-2xl font-bold text-pink-900">
          The Future of the DoodleGarden Universe
        </h2>
        <p>
          The DoodleGarden creative network continues to grow, connecting
          projects that expand its artistic philosophy into new forms of
          learning, play, and wellness. Each site in the ecosystem - from{" "}
          <a
            href="https://ilovehabits.com"
            className="text-pink-900 font-medium hover:underline"
          >
            iLoveHabits.com
          </a>{" "}
          to{" "}
          <a
            href="https://financedoodles.com"
            className="text-pink-900 font-medium hover:underline"
          >
            FinanceDoodles.com
          </a>{" "}
          - uses creativity as a bridge between information and calm engagement.
        </p>
        <p>
          Future expansions will include a digital archive of art collections,
          printable series, and limited print editions that preserve the same
          clean monochrome style for framing or coloring. Visitors will be able
          to trace the lineage of each design across projects - discovering how
          a single character might appear in multiple contexts: as a plushie in
          DoodleGarden, a mascot in StudyPlushies, or a visual metaphor in
          FinanceDoodles.
        </p>
        <p>
          DoodleGarden will also serve as the umbrella portfolio for ongoing
          YouTube and educational initiatives that teach creativity, focus, and
          slow design. It’s not just an archive - it’s the living blueprint of a
          creative ecosystem that grows with time, linking art, mindfulness, and
          digital storytelling into one continuous narrative.
        </p>
      </section>

      {/* FAQ */}
      <section
        id="faq"
        className="mx-auto max-w-7xl px-4 py-10 space-y-6 leading-relaxed text-pink-800"
      >
        <h2 className="text-2xl font-bold text-pink-900 text-center">
          Frequently Asked Questions
        </h2>
        <div className="max-w-3xl mx-auto space-y-6">
          <div>
            <h3 className="font-semibold text-pink-900">
              What is DoodleGarden?
            </h3>
            <p>
              DoodleGarden is the personal art hub showcasing plushie,
              mandala-style, and geometric illustrations. It connects a network
              of creative projects inspired by calm design and visual learning.
            </p>
          </div>
          <div>
            <h3 className="font-semibold text-pink-900">
              Is DoodleGarden a submission site?
            </h3>
            <p>
              No. It’s a curated portfolio and brand ecosystem for original art
              and connected websites within the creative network.
            </p>
          </div>
          <div>
            <h3 className="font-semibold text-pink-900">
              Can I use DoodleGarden art for personal projects?
            </h3>
            <p>
              Yes, for personal or educational purposes with credit to
              DoodleGarden.com. Commercial use is not permitted.
            </p>
          </div>
          <div>
            <h3 className="font-semibold text-pink-900">
              How often is new work added?
            </h3>
            <p>
              New art and linked project updates appear throughout each year as
              the network expands.
            </p>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="border-t border-pink-200 bg-white/60 py-8 text-pink-800">
        <div className="mx-auto max-w-7xl px-4 text-center text-sm">
          © {new Date().getFullYear()} DoodleGarden • Created by Suhas Sunder •
          Draw. Relax. Create.
        </div>
      </footer>
    </main>
  );
}
