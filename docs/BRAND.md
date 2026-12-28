# UPFYA

The design system of the Uganda Parliamentary Forum on Youth Affairs (UPFYA), the youth caucus of the Parliament of Uganda. It covers the website, the Legislative Agenda scorecard, the Forum's programmes (among them the Youth Fire Place Caravan and the Bunyonyi Builder Residency), documents and social media.

The look is the look of a Ugandan public body, made for young people on a phone: warm, faded pages framed by barkcloth-textured bands, the national colours used exactly, one clear typeface, and patterns that the best government services already proved. One motif, the evening fire place where people sat in a circle and reasoned together, gives it warmth.

## Where it comes from

| Source | What we take |
| --- | --- |
| NITA-U, *Guidelines for Development and Management of Government Websites* (2014) | National flag colours on the home page; plain backgrounds, no textures; no clashing pairs such as red with green; sentence-case headings; left-aligned text; no underlines except links; adjustable text size |
| The national flag (National Flag and Armorial Ensigns Act, 1962) | Black, yellow #FCDC04 (Pantone 109), red #D90000 (Pantone 032), and the crane's grey #9CA69C (Pantone 430). The Act names the colours but not exact shades, so we use the values given to Uganda's National Olympic Committee in 2012 |
| Ministry of ICT and National Guidance website | Source Sans, the government's web typeface in practice |
| Commonwealth Parliamentary Association: CPwD *Disability Inclusive Communications Guidelines* (2024) | Inclusive language, accessible documents and events, photography that shows the full range of disability, "nothing about us without us" |
| Inter-Parliamentary Union, *Guidelines for Parliamentary Websites* | What a parliamentary site publishes, alerts, open formats, an "about this website" page, user testing |
| GOV.UK Design System, US Web Design System, Singapore SGDS | Component patterns tested with millions of people: the masthead, notices, text fields, the step indicator, the yellow-and-black focus ring |

Uganda has no published government design system, so this one borrows from those that do, and keeps the Forum's own identity on top.

## Name

- Write the full name first: **Uganda Parliamentary Forum on Youth Affairs (UPFYA)**. Use **UPFYA** after that, and on small surfaces.
- This is the registered name in the Memorandum and Articles of Association. Do not use PFYA, "Forum for Youth Affairs" or other variants.
- "The Forum" is fine in running text once the full name has appeared.
- The five-year plan is the **Youth Legislative Agenda 2026–2031** ("the Legislative Agenda"), titled *Youth as Drivers of a Modern and Prosperous Uganda*. Its public tracker is **the scorecard**; each item on it is a **priority**, carried by a **champion** MP.
- Programmes keep their full names on first use: the **Youth Fire Place Caravan** ("the Caravan"), the **Bunyonyi Builder Residency**. No single programme stands for the Forum; each is one of several.

## Colour

- Page ground is `surface` (white). Panels and bands use `surface-sunken`; cards and fields `surface-raised`.
- Text is `ink`; secondary text `ink-muted`. Links are `primary`, underlined, and turn `red` on hover.
- `primary` is a warm near-black in light (toned down from flag black, which is kept for the flag stripe) and flag yellow in dark. It fills the one primary button per view, marks done steps and draws the focus ring.
- `yellow` is a fill, never text on a light page (1.3:1). Text on yellow is `on-yellow`.
- `red` means "act now": deadlines, errors, the current page in the menu, the Fire Place flame. It doubles as `status-critical`, so never use it as decoration.
- `crane-grey` is for formal dividers and ceremony only.
- Hairlines use `line`. Input and secondary-button borders use `line-strong` (meets 3:1).
- Dark theme: every token has a dark value. `ink` flips to cream, and `primary` to yellow, so blocks stay visible.

**Barkcloth texture.** Lubugo, the barkcloth beaten from the mutuba tree, is one of Uganda's oldest crafts and is on UNESCO's list of intangible heritage. Its lengthwise fibres and faded patches give the framing bands an aged, made-by-hand look: the dark hero and the footer (on `earth`), and the shaded sections, hero panels and masthead strip (on `surface-sunken`). Cards, forms, tables and long reading areas always sit on plain `surface` or `surface-raised`. This departs on purpose from NITA-U's "no textures" guidance, so the texture stays faint, never lowers text contrast below the token minimums, and is drawn in CSS so it costs nothing to download.

**The flag stripe.** Black, yellow and red, always together and in that order, as equal bands: at the top of every page (the Masthead), under the wordmark and on printed covers. It is the system's mark of government identity.

**Non-partisan rule.** The Forum is cross-party. Yellow never appears as the only colour on a page or poster; it comes with black, or as the full national set. No party colours, symbols, slogans or candidate photos in Forum materials.

**No red with green.** NITA-U's guidelines ask government sites to avoid the pair, and many people cannot tell them apart. Success messages and the Adopted badge use `status-good` with a label, never as a green-versus-red pair alone.

## Type

- **Source Sans 3** for everything: headings in Black (900) and Bold (700), text in Regular (400) and Semibold (600). It is clear on cheap screens and covers the accented letters used in Ugandan languages.
- **Source Code Pro** Medium for reference numbers (`ref`): YA-GULU-014, Bill No. 12 of 2027.
- Both are free on Google Fonts. Load only the weights in use.
- Body text is 16px at the smallest. `label` is for short words in bold sentence case; no text is set in all capitals, which is harder to read (CPwD).
- Sentence case for headings and buttons: "Register for Gulu", not "Register For Gulu".
- Name Acts and reports in full, in plain type, not italics: CPwD asks to avoid italics, which outweighs NITA-U's italics advice here. Bold is the only emphasis.

## Layout and shape

- A 4px grid: spacing tokens `space-1` (4px) to `space-16` (64px).
- Cards and colour blocks take `radius-lg`; buttons `radius-md`; inputs and badges `radius-sm`.
- **The Fire Place circle**: concentric arcs, or a full ring, drawn in one colour. It marks the Caravan, section openings and empty states. Use it once per screen at most, never behind body text.
- Colour blocks: big rectangles of `earth` (deep barkcloth brown) or yellow, holding a photograph or a headline. Earth blocks take `on-earth` text and yellow accents. Solid black is kept for the flag stripe.
- Mobile first. Design at 360px wide, then widen. Keep line length under about 70 characters.

## Logo

There is no approved logo yet. Until there is:

- Set "UPFYA" in Source Sans 3 Black, in `ink`, with the full name in Source Sans 3 Semibold below it and the flag stripe under both.
- Do not use the old raster logo on new work: it blurs when enlarged.
- Use the Uganda coat of arms or the Parliament emblem only with written approval from Parliament's communications office.

## Photography

Real Forum events: MPs and young people together at Caravan stops, in Parliament, in markets and schools. Show people from every region, young women in leadership roles, and youth with disabilities. No stock photography. Get consent from the people shown, and never photograph minors without a guardian's consent.

## Voice

- Plain English that a secondary-school leaver reads easily. Short sentences.
- Speak to young people as citizens with power: "Your issue goes to Parliament", not "Youth are encouraged to participate".
- Be specific about what happened: name the motion, the committee, the date.
- Non-partisan and respectful. Credit MPs by role, not party.
- No exclamation marks in official copy, no emoji in documents.

**Writing about the Legislative Agenda**

- Keep the Agenda's own verbs, because they say who must act: the Forum *sponsors, moves, commissions, convenes, establishes* or *interrogates* (it answers for the act); it *urges, advocates* or *calls for* (Government must deliver, the Forum pursues and reports); it *makes the case for* an ask not yet backed by a written Government commitment.
- Name the vehicle every time: a Bill, motion, parliamentary question, committee inquiry, budget line or report.
- Name the champion only once the caucus has assigned one. Never imply a result that the register does not record.
- Present drafts as drafts. The Blueprint and annual work plans are plans until the competent organ adopts them; nothing is described as achieved until it is.
- List an organisation as a partner only where the relationship is verified, as the Blueprint requires.

## Inclusive language and access

The Forum follows the Commonwealth Parliamentary Association's disability-inclusive communications guidelines, from its Commonwealth Parliamentarians with Disabilities network (CPwD).

**Words**

| Use | Avoid |
| --- | --- |
| person with a disability; person with a hearing disability | the disabled, handicapped, differently abled, special needs |
| wheelchair user | confined to a wheelchair, wheelchair-bound |
| non-disabled | able-bodied, normal |
| non-visible disability | hidden or invisible disability |
| has, lives with | suffers from, victim of |
| tell us about, share | disclose, declare |

Say "disabled person" only for someone who prefers it, and ask people how they want to be described. Do not call people brave or inspiring for having a disability.

**Pages and documents**

- One typeface (Source Sans 3), left-aligned, sentence case, dark text on a light ground; no text over photographs.
- A logical heading order (one `h1`, then `h2`, `h3`); descriptive link text, never "click here".
- A "Skip to main content" link at the top of every page (built into the Masthead).
- Every document has an HTML page first; PDFs are tagged, with bookmarks. Key documents (the Compact, the Caravan programme) also come in an easy-read version (14pt, 1.5 line spacing, short sentences) and large print (18pt).
- Videos have captions; audio has a transcript; live streams carry Uganda Sign Language interpretation where the budget allows.
- Every site has an accessibility statement and a way to report a problem.

**Social media**

- Alt text on every image, captions on every video.
- Hashtags with a capital on each word, which screen readers can read: #YouthFirePlace, #UPFYAcaravan.
- Links at the end of a post; no emoji in the middle of sentences.

**Photographs and events**

- Show the full range of disability, not only wheelchair users, and never as a token.
- Caravan stops publish access details in advance, offer registration by paper and phone as well as online, and budget for sign language interpreters.
- Involve young people with disabilities in planning and testing ("nothing about us without us").

## Accessibility and data costs

- Text meets 4.5:1 contrast in both themes (3:1 for large text, borders, icons and the focus ring).
- Every action works by keyboard, starting with the skip link. The focus ring is a 3px `focus-ring` outline: black in light, yellow in dark.
- Text can be enlarged to 200% without breaking the layout.
- Photographs carry alt text; videos carry captions.
- Pages stay light, because data costs money: compressed images, no autoplay video, a summary before every download, with its file size.

## Components

Components live in `components/bundle.js` as `window.UPFYA` and expect React 18 on the page.

- **Button**: primary, secondary, accent and quiet.
- **StatusBadge**: the Legislative Agenda's nine stages, from Not started to Delivered.
- **DeliveryStatus**: on track, delayed or blocked, with the register's reason.
- **Masthead**: flag stripe, identity line, wordmark and main navigation.
- **Notice**: info, success, warning and error messages.
- **TextField**: labelled input or text box with hint and error.
- **StepIndicator**: progress along the nine stages.
- **TrackerCard**: one priority with its vehicle, champion, stage, status and next step.
- **PageHero**: the opening band of a page, light, sunken or dark (earth with barkcloth texture).
- **StatTile**: one headline figure with its label.
- **ProgrammeCard**: one programme with its department and status.
- **SiteFooter**: the foot of every page.

## Page templates

The Pages group holds the website's page templates, built only from these components and the Forum's own documents: Home, Legislative Agenda, Scorecard, Priority, Programme, About and Raise an issue. Anything the Forum has not yet supplied (champions, stages, photos, dates) appears as a bracketed placeholder such as [Assigned by caucus resolution], never as an invented fact. The live site is built in Astro from the same tokens and patterns.
