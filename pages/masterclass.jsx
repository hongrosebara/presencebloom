import Head from "next/head";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import s from "../styles/Masterclass.module.scss";

const key = "presence-bloom-class-v1";
const names = ["Discover", "Plan", "Generate", "Build", "Refine"];
const minutes = [3, 5, 3, 12, 7];
const actions = [
  "Plan my page →",
  "Generate my prompt →",
  "Build my website →",
  "Refine my draft →",
  "Finish class →",
];
const initial = {
  step: 0,
  unlocked: 0,
  answers: Array(6).fill(""),
  checks: Array(4).fill(false),
};

function generate(answers) {
  const [name, offer, who, colours, style, goal] = answers.map((a) => a.trim());
  return `Build a responsive one-page website for ${name}. Show a working preview. Use one self-contained index.html with embedded CSS.

Offer: ${offer}
Audience: ${who}
Visual style: ${style}
Colours: ${colours}
Main visitor action: ${goal}

Start with a clear headline, one sentence about the offer and a prominent action button. Add three benefits grounded in the brief, a short explanation of how it works and a final invitation. Use plain language. Ask me for missing facts. Never invent reviews, credentials or prices.

Use accessible contrast, semantic headings and a layout that works on phones. Use labelled image placeholders. Mark any missing booking or purchase link as a placeholder. Do not collect data, connect payments or publish the site. Show me what to check before launch.`;
}
function Guide({ step, changed, answers, checks }) {
  const count = answers.filter((a) => a.trim()).length;
  const left = checks.filter((c) => !c).length;
  const tips = [
    [
      changed
        ? "See how the new button tells you exactly what happens next? Try switching back to compare."
        : "Hi, I’m Pip! Try “Preview the change” below. Watch what happens to the colour and the button.",
      "A change to try",
      "Ask for one specific edit at a time. For a yoga site, try “Change ‘Learn more’ to ‘Book a trial class’. Keep everything else the same.”",
    ],
    [
      count === 6
        ? "Your brief is ready. Select “Generate my prompt” below."
        : count
          ? "Keep going! You’ve filled in " + count + " of 6 answers."
          : "Start with one thing you sell. You can always add more later.",
      "Show an example",
      "For a bakery, try “A box of six cupcakes for local birthday parties.” That gives AI more to work with than “baked goods.”",
    ],
    [
      "Read the prompt once, then copy it. Keep this tab open for the next step.",
      "What should I check?",
      "Look for your offer, your audience and the action visitors should take. Use Back to edit your answers before you copy.",
    ],
    [
      "Paste your prompt into your AI tool. Once the preview opens, check what a new visitor sees first.",
      "Lost your prompt?",
      "Go back one lesson to copy or download it again. Your answers are still here.",
    ],
    [
      left
        ? "Try one edit, then review your page using the checklist below."
        : "All four checks done! Select “Finish class” to wrap up.",
      "Try a quick test",
      "Show the page to a friend for five seconds. Ask what you sell and where they’d click. Their answer can guide your next edit.",
    ],
    [
      "You did it! Keep your draft and your prompt together so you can pick up where you left off.",
      "One last tip",
      "Save a copy of the version you like before asking AI to change it. That way you can always go back.",
    ],
  ];
  const [message, label, hint] = tips[step];
  return (
    <div className={s.guide}>
      <img
        src={step === 0 && !changed ? "/bloom/pip.webp" : "/bloom/pip-poses.webp"}
        style={{
          aspectRatio: "1",
          objectFit: "cover",
          objectPosition: step === 5 || (step === 4 && !left) ? "right" : step === 0 ? "left" : "center",
        }}
        width="100"
        height="100"
        alt="Pip, a little purple monster with a sprout"
      />
      <div>
        <strong>Pip</strong>
        <p aria-live="polite">{message}</p>
        <details>
          <summary>{label}</summary>
          <p>{hint}</p>
        </details>
      </div>
    </div>
  );
}

export default function Masterclass() {
  const [state, setState] = useState(initial);
  const { step, unlocked, answers, checks } = state;
  const [ready, setReady] = useState(false);
  const [changed, setChanged] = useState(false);
  const [status, setStatus] = useState("");
  const [storage, setStorage] = useState("Progress saves in this browser.");
  const heading = useRef(null);
  const output = useRef(null);
  const focus = useRef(false);
  const prompt = generate(answers);
  useEffect(() => {
    try {
      const saved = JSON.parse(localStorage.getItem(key));
      if (
        saved &&
        Number.isInteger(saved.step) &&
        Number.isInteger(saved.unlocked) &&
        saved.step >= 0 &&
        saved.step <= saved.unlocked &&
        saved.unlocked <= 5 &&
        Array.isArray(saved.answers) &&
        saved.answers.length === 6 &&
        saved.answers.every((a) => typeof a === "string") &&
        Array.isArray(saved.checks) &&
        saved.checks.length === 4 &&
        saved.checks.every((c) => typeof c === "boolean")
      )
        setState(saved);
    } catch {
      setStorage("Storage unavailable. Keep this tab open.");
    }
    setReady(true);
  }, []);
  useEffect(() => {
    if (!ready) return;
    try {
      localStorage.setItem(key, JSON.stringify(state));
      setStorage("Progress saved in this browser.");
    } catch {
      setStorage("Storage unavailable. Keep this tab open.");
    }
  }, [ready, state]);
  useEffect(() => {
    if (focus.current) {
      heading.current?.focus({ preventScroll: true });
      window.scrollTo(0, 0);
      focus.current = false;
    }
  }, [step]);
  function go(i) {
    focus.current = true;
    setStatus("");
    setState({ ...state, step: i, unlocked: Math.max(unlocked, i) });
  }
  function answer(i, value) {
    setState({
      ...state,
      unlocked: 1,
      checks: initial.checks,
      answers: answers.map((a, j) => (j === i ? value : a)),
    });
  }
  async function copy() {
    try {
      await navigator.clipboard.writeText(prompt);
      setStatus("Copied. Paste into your AI tool.");
    } catch {
      output.current?.select();
      setStatus("Text selected. Use Copy or press ⌘C / Ctrl+C.");
    }
  }
  function clear() {
    if (!window.confirm("Clear your answers and start the class again?"))
      return;
    setChanged(false);
    setState(initial);
    setStatus("");
    window.scrollTo(0, 0);
  }
  const guide = (
    <Guide
      key={step}
      step={step}
      answers={answers}
      checks={checks}
      changed={changed}
    />
  );
  return (
    <div className={s.classroom}>
      <Head>
        <title>Free Vibe Coding Masterclass | Presence Bloom</title>
        <meta
          name="description"
          content="Build your first website with AI in five free self-paced lessons. Plan a page, generate a personalised prompt and refine your website preview."
        />
        <link rel="canonical" href="https://presencebloom.com/masterclass" />
      </Head>
      <header>
        <Link className={s.brand} href="/">
          Presence Bloom
        </Link>
        <Link href="/">Exit class ↗</Link>
      </header>
      <main>
        <aside>
          <b>{unlocked} of 5 lessons complete</b>
          <progress max={5} value={unlocked} aria-label="Completed lessons" />
          <nav aria-label="Lessons">
            {names.map((name, i) => (
              <button
                key={name}
                disabled={i > unlocked}
                aria-current={i === step ? "step" : undefined}
                aria-label={name}
                onClick={() => go(i)}
              >
                0{i + 1} <span>{name}</span>
              </button>
            ))}
          </nav>
        </aside>
        <div>
          <p className={s.kicker}>
            {step === 5
              ? "Masterclass complete"
              : `Lesson ${step + 1} of 5 · ${minutes[step]} min`}
          </p>
          <form
            onSubmit={(e) => {
              e.preventDefault();
              if (step < 5) go(step + 1);
            }}
          >
            {step === 0 && (
              <section>
                <h1 tabIndex={-1} ref={heading}>
                  Vibe code your <em>first website.</em>
                </h1>
                {guide}
                <p>
                  Hi, I’m Rose. In five lessons you’ll turn one product or
                  service into a website preview. Have a laptop and an AI coding
                  tool that can preview a web page handy for lesson four.
                </p>
                <h2>Try giving design feedback</h2>
                <p>
                  Vibe coding means describing what you want, checking the
                  result and asking AI for specific changes. Try this example
                  from a mindfulness website.
                </p>
                <blockquote id="request">
                  “Use a deep plum background and change the button to ‘Read the
                  journal’.”
                </blockquote>
                <div
                  className={changed ? s.demo + " " + s.dark : s.demo}
                  id="demo"
                >
                  <strong>Everyday Cultivation</strong>
                  <p>Explore mindful movement and daily practice.</p>
                  <span id="action">
                    {changed ? "Read the journal" : "Learn more"}
                  </span>
                </div>
                <button
                  id="try"
                  type="button"
                  onClick={() => setChanged(!changed)}
                >
                  {changed ? "Show original" : "Preview the change"}
                </button>
                <small>
                  This example is interactive. The button inside the design is a
                  sample.
                </small>
                <p>
                  Notice how “Read the journal” tells a customer exactly what to
                  expect. Choose one action for your own page next.
                </p>
              </section>
            )}
            {step === 1 && (
              <section>
                <h1 tabIndex={-1} ref={heading}>
                  Plan <em>one page.</em>
                </h1>
                {guide}
                <p>
                  Think of a customer opening your site on their phone. What do
                  they need to understand before they buy or book?
                </p>

                <label htmlFor="business">Business name</label>
                <input
                  id="business"
                  required
                  pattern=".*\S.*"
                  value={answers[0]}
                  onChange={(e) => answer(0, e.target.value)}
                  maxLength="100"
                  placeholder="Everyday Cultivation"
                />
                <label htmlFor="offer">What do you sell?</label>
                <input
                  id="offer"
                  required
                  pattern=".*\S.*"
                  value={answers[1]}
                  onChange={(e) => answer(1, e.target.value)}
                  maxLength="300"
                  placeholder="Guided Taiji classes"
                />
                <label htmlFor="audience">Who is it for?</label>
                <input
                  id="audience"
                  required
                  pattern=".*\S.*"
                  value={answers[2]}
                  onChange={(e) => answer(2, e.target.value)}
                  maxLength="240"
                  placeholder="Beginners interested in mindful movement"
                />
                <label htmlFor="colours">Preferred colours</label>
                <input
                  id="colours"
                  required
                  pattern=".*\S.*"
                  value={answers[3]}
                  onChange={(e) => answer(3, e.target.value)}
                  maxLength="120"
                  placeholder="Forest green, cream and blush pink"
                />
                <label htmlFor="style">How should your page feel?</label>
                <input
                  id="style"
                  required
                  pattern=".*\S.*"
                  value={answers[4]}
                  onChange={(e) => answer(4, e.target.value)}
                  maxLength="180"
                  placeholder="Warm and editorial, with big photographs"
                />
                <label htmlFor="goal">What should visitors do?</label>
                <input
                  id="goal"
                  required
                  pattern=".*\S.*"
                  value={answers[5]}
                  onChange={(e) => answer(5, e.target.value)}
                  maxLength="180"
                  placeholder="Read the journal"
                />
                <small>
                  Use public business details only. Skip passwords, private
                  contact information and customer data.
                </small>
              </section>
            )}
            {step === 2 && (
              <section>
                <h1 tabIndex={-1} ref={heading}>
                  Your website <em>prompt.</em>
                </h1>
                {guide}
                <p>
                  Here’s the brief you’ll give your AI tool. Check that the
                  offer and the main action are clear. Go back to change your
                  answers.
                </p>
                <label htmlFor="prompt">Your personalised instructions</label>
                <textarea
                  id="prompt"
                  readOnly
                  ref={output}
                  value={prompt}
                ></textarea>
                <div className={s.row}>
                  <button id="copy" type="button" onClick={copy}>
                    Copy prompt
                  </button>
                  <a
                    id="download"
                    href={
                      "data:text/plain;charset=utf-8," +
                      encodeURIComponent(prompt)
                    }
                    download="my-website-prompt.txt"
                  >
                    Download text file ↓
                  </a>
                </div>
                <small id="status" role="status">
                  {status}
                </small>
                <p>
                  This generator combines your answers locally. You choose when
                  to share the prompt with an AI tool.
                </p>
              </section>
            )}
            {step === 3 && (
              <section>
                <h1 tabIndex={-1} ref={heading}>
                  Build your <em>first draft.</em>
                </h1>
                {guide}
                <p>
                  Keep this tab open. In another tab, open an AI coding tool
                  with a website preview, such as{" "}
                  <a
                    href="https://bolt.new/"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Bolt ↗
                  </a>
                  . You may need an account. Check the usage allowance before
                  starting.
                </p>
                <ol>
                  <li>
                    Start a blank project. Paste your prompt into the message
                    box, read it over and submit it.
                  </li>
                  <li>
                    When the tool finishes, open its web preview. If you see
                    code only, ask it to render the page in its preview panel.
                  </li>
                  <li>
                    Look at the first screen. Can a new visitor tell what you
                    sell and how to take the next step?
                  </li>
                </ol>
                <details>
                  <summary>My preview is blank</summary>
                  <p>
                    Ask the tool to check its preview for errors, fix them and
                    show the rendered page. If you have an index.html file, save
                    it and open it in a browser to inspect it locally.
                  </p>
                </details>
                <p>
                  Keep the project private for now. Save your draft in the tool
                  or download the project files before closing the tab.
                </p>
              </section>
            )}
            {step === 4 && (
              <section>
                <h1 tabIndex={-1} ref={heading}>
                  Make it <em>yours.</em>
                </h1>
                {guide}
                <p>
                  Pick one improvement. Send one of these follow-up instructions
                  in the same project and compare the result before asking for
                  another change.
                </p>
                <blockquote>
                  Rewrite the headline in eight words or fewer. Name the service
                  and who it helps. Leave the layout alone.
                </blockquote>
                <blockquote>
                  Show me the page at 375 pixels wide. Fix any clipped text and
                  keep the main button easy to tap.
                </blockquote>
                <h2>Review your preview</h2>
                <label>
                  <input
                    type="checkbox"
                    required
                    checked={checks[0]}
                    onChange={(e) =>
                      setState({
                        ...state,
                        unlocked: 4,
                        checks: checks.map((v, k) =>
                          k === 0 ? e.target.checked : v,
                        ),
                      })
                    }
                  />
                  My headline explains what I offer.
                </label>
                <label>
                  <input
                    type="checkbox"
                    required
                    checked={checks[1]}
                    onChange={(e) =>
                      setState({
                        ...state,
                        unlocked: 4,
                        checks: checks.map((v, k) =>
                          k === 1 ? e.target.checked : v,
                        ),
                      })
                    }
                  />
                  The colours and words feel like my brand.
                </label>
                <label>
                  <input
                    type="checkbox"
                    required
                    checked={checks[2]}
                    onChange={(e) =>
                      setState({
                        ...state,
                        unlocked: 4,
                        checks: checks.map((v, k) =>
                          k === 2 ? e.target.checked : v,
                        ),
                      })
                    }
                  />
                  I checked the mobile layout and main button.
                </label>
                <label>
                  <input
                    type="checkbox"
                    required
                    checked={checks[3]}
                    onChange={(e) =>
                      setState({
                        ...state,
                        unlocked: 4,
                        checks: checks.map((v, k) =>
                          k === 3 ? e.target.checked : v,
                        ),
                      })
                    }
                  />
                  I saved my draft and noted any placeholder links.
                </label>
                <small>Tick each item after checking it in your AI tool.</small>
              </section>
            )}
            {step === 5 && (
              <section>
                <h1 tabIndex={-1} ref={heading}>
                  You’ve built your website. <em>Now what?</em>
                </h1>
                {guide}
                <p>
                  You have a preview. Keep your prompt and project files so you
                  can return to them when your offer changes.
                </p>
                <div className={s.demo + " " + s.dark}>
                  <p>COURSE · COMING SOON</p>
                  <strong>From Website to Customers</strong>
                  <p>
                    Learn how to put your site online with free hosting, turn
                    your offer into social content and run your first ads.
                  </p>
                  <Link className={s.button} href="/#course">
                    Explore the course →
                  </Link>
                </div>
              </section>
            )}
            <div className={s.row + " " + s.bottom}>
              {step > 0 && (
                <button
                  className={s.plain}
                  type="button"
                  onClick={() => go(step - 1)}
                >
                  ← Back
                </button>
              )}
              {step < 5 && <button type="submit">{actions[step]}</button>}
            </div>
          </form>
        </div>
      </main>
      <footer>
        <span role="status">{storage}</span>
        <button className={s.plain} onClick={clear}>
          Clear my answers
        </button>
      </footer>
    </div>
  );
}
Masterclass.customFooter = true;
