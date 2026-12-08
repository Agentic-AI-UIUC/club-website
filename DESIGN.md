---
name: Agentic AI @ UIUC
description: A Monday build-night poster on black that talks like a model.
colors:
  illinois-orange: "#ff5f05"
  orange-hover: "#d35113"
  ink-on-orange: "#0e0e0c"
  ground: "#0b0b0a"
  surface: "#171715"
  closing-ground: "#040404"
  bone: "#ecebe7"
  ash: "#b3b1a8"
  paper-tile: "#f2f1ed"
  band-ink: "#0b0b0a"
  band-muted: "#2b1608"
  hairline: "#ecebe724"
  hairline-quiet: "#ecebe71a"
  hairline-rule: "#ecebe71f"
  hairline-row: "#ecebe72e"
  error: "#e56f5d"
typography:
  display:
    fontFamily: "Big Shoulders, Arial, sans-serif"
    fontSize: "clamp(72px, 13vw, 200px)"
    fontWeight: 800
    lineHeight: 0.9
    letterSpacing: "0.005em"
  headline:
    fontFamily: "Big Shoulders, Arial, sans-serif"
    fontSize: "clamp(48px, 5.4vw, 88px)"
    fontWeight: 800
    lineHeight: 0.9
    letterSpacing: "0.005em"
  section:
    fontFamily: "Big Shoulders, Arial, sans-serif"
    fontSize: "clamp(44px, 2.8vw + 26px, 80px)"
    fontWeight: 800
    lineHeight: 0.92
    letterSpacing: "0.005em"
  stat:
    fontFamily: "Big Shoulders, Arial, sans-serif"
    fontSize: "clamp(44px, 3.4vw, 60px)"
    fontWeight: 800
    lineHeight: 0.9
    letterSpacing: "0.005em"
  title:
    fontFamily: "Geist, Arial, sans-serif"
    fontSize: "28px"
    fontWeight: 600
    lineHeight: 1.2
    letterSpacing: "-0.01em"
  title-sm:
    fontFamily: "Geist, Arial, sans-serif"
    fontSize: "20px"
    fontWeight: 600
    lineHeight: 1.3
  lead:
    fontFamily: "Geist, Arial, sans-serif"
    fontSize: "clamp(18px, 0.4vw + 15px, 21px)"
    fontWeight: 400
    lineHeight: 1.5
  body:
    fontFamily: "Geist, Arial, sans-serif"
    fontSize: "16px"
    fontWeight: 400
    lineHeight: 1.55
  small:
    fontFamily: "Geist, Arial, sans-serif"
    fontSize: "14px"
    fontWeight: 400
    lineHeight: 1.5
  data:
    fontFamily: "Geist Mono, Arial, sans-serif"
    fontSize: "14px"
    fontWeight: 400
    lineHeight: 1.5
  nav:
    fontFamily: "Geist, Arial, sans-serif"
    fontSize: "15px"
    fontWeight: 500
    lineHeight: 1
  button:
    fontFamily: "Geist, Arial, sans-serif"
    fontSize: "16px"
    fontWeight: 500
    lineHeight: 1
  button-xl:
    fontFamily: "Geist, Arial, sans-serif"
    fontSize: "18px"
    fontWeight: 600
    lineHeight: 1
    letterSpacing: "-0.01em"
rounded:
  sm: "8px"
  md: "12px"
  btn: "8px"
  mark: "0.16em"
  pill: "999px"
  full: "50%"
spacing:
  s-1: "4px"
  s-2: "8px"
  s-3: "12px"
  s-4: "16px"
  s-5: "24px"
  s-6: "32px"
  s-7: "48px"
  s-8: "64px"
  s-9: "96px"
  s-10: "128px"
  gutter: "24px"
  head-gap: "32px"
components:
  button-primary:
    backgroundColor: "{colors.illinois-orange}"
    textColor: "{colors.ink-on-orange}"
    typography: "{typography.button}"
    rounded: "{rounded.btn}"
    padding: "0 24px"
    height: "44px"
  button-primary-hover:
    backgroundColor: "{colors.orange-hover}"
    textColor: "{colors.ink-on-orange}"
  button-primary-xl:
    backgroundColor: "{colors.illinois-orange}"
    textColor: "{colors.ink-on-orange}"
    typography: "{typography.button-xl}"
    rounded: "{rounded.btn}"
    padding: "0 24px"
    height: "56px"
  button-secondary:
    backgroundColor: "{colors.ground}"
    textColor: "{colors.bone}"
    typography: "{typography.button}"
    rounded: "{rounded.btn}"
    padding: "0 24px"
    height: "44px"
  nav-link:
    textColor: "{colors.bone}"
    typography: "{typography.nav}"
    rounded: "{rounded.pill}"
    padding: "0 12px"
    height: "36px"
  nav-link-hover:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.bone}"
  nav-link-current:
    backgroundColor: "{colors.hairline-rule}"
    textColor: "{colors.bone}"
  card:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.bone}"
    rounded: "{rounded.md}"
    padding: "24px"
  ledger-row:
    textColor: "{colors.bone}"
    typography: "{typography.title-sm}"
    padding: "24px 0"
  log-row:
    textColor: "{colors.bone}"
    typography: "{typography.body}"
    padding: "12px 0"
    height: "72px"
  logo-tile:
    backgroundColor: "{colors.paper-tile}"
    rounded: "{rounded.md}"
    padding: "0 12px"
    height: "104px"
  input-field:
    backgroundColor: "{colors.ground}"
    textColor: "{colors.bone}"
    typography: "{typography.body}"
    rounded: "{rounded.sm}"
    padding: "0 12px"
    height: "44px"
  highlight-mark:
    backgroundColor: "{colors.illinois-orange}"
    textColor: "{colors.ink-on-orange}"
    rounded: "{rounded.mark}"
    padding: "0 0.16em"
  orange-band:
    backgroundColor: "{colors.illinois-orange}"
    textColor: "{colors.band-ink}"
  closing-band:
    backgroundColor: "{colors.closing-ground}"
    textColor: "{colors.bone}"
  live-dot:
    backgroundColor: "{colors.illinois-orange}"
    rounded: "{rounded.full}"
    size: "8px"
  face:
    backgroundColor: "{colors.surface}"
    rounded: "{rounded.full}"
    size: "36px"
---

# Design System: Agentic AI @ UIUC

## Overview

**Creative North Star: "The Build-Night Poster"**

The site reads like a poster taped up outside the Siebel Center for Design on a Monday: Chicago signage capitals on a black ground, real photographs of full rooms, and one hot color that marks where to act. The club's subject is AI, so the poster has a model's voice. The home headline streams in a word at a time behind an orange block cursor, the way an agent's reply arrives, and the cursor leaves once the line is done.

Everything else stays quiet so the type and the photographs carry the page. The ground is near-black and flat. Text is warm bone. Orange is spent on very few things: the primary buttons, the streaming cursor, one full band per page at most, and the marks that answer a pointer or a keyboard (underlines, borders, rings, live dots). Long reading stays in Geist at a comfortable size; dates, kinds, tool names and counts drop into Geist Mono so they read as data.

The world refuses two looks it could easily slip into. One is the dev-tool template: Geist headlines on black over rows of equal cards. The other is the AI cliché of neon glow and network-graph backgrounds.

**Key Characteristics:**
- Big Shoulders 800 in uppercase for h1, h2 and stat numerals; Geist for everything people read; Geist Mono for data.
- Flat black ground (#0b0b0a) with one surface step (#171715) and hairlines; no drop shadows.
- Illinois Orange as a mark, never as body text.
- Every page opens on a poster headline and one line on bare black; the club's real photographs live in the sections below, square in the event and team grids.
- Short lists as hairline ledger rows; one card style for content that needs a container.
- Every page but Home closes on the same dark band with an orange primary button.

## Colors

A warm black-and-bone poster palette with a single high-voltage accent, Illinois Orange.

### Primary
- **Illinois Orange** (`illinois-orange`): the brand accent and the only action color. Fills primary buttons, the home cursor, the one orange band per page, the `mark` highlight, live dots, selection and the text caret. As a line it draws link underlines (2px), hover borders, focus rings (2px) and the selected state of choice cards.
- **Pressed Orange** (`orange-hover`): the primary button's hover, the orange stepped 16% toward the ground.
- **Ink on Orange** (`ink-on-orange`): text and icons on an orange fill (buttons, `mark`, the sign-up success badge). 6.3:1 on Illinois Orange.

### Neutral
- **Build-Night Black** (`ground`): the page ground everywhere, the nav bar, and the secondary button's fill.
- **Coal** (`surface`): the one raised surface. Cards, choice cards and the nav link hover pill sit on it. It differs from the ground by tone alone; the hairline does the separating.
- **Closing Black** (`closing-ground`): the footer and its closing band, one step darker than the page (the ground mixed 28% toward black in OKLab), with a hairline on top.
- **Bone** (`bone`): all headings and body text, 16.5:1 on the ground. Also the base of every hairline.
- **Ash** (`ash`): secondary text, leads in the closing band, meta lines, dates, roles and footer labels. 9.2:1 on the ground, 8.4:1 on Coal.
- **Paper Tile** (`paper-tile`): the light chip behind partner and employer logos so they keep their brand colors.
- **Band Ink** and **Band Muted** (`band-ink`, `band-muted`): inside the orange band the palette flips. Headings and text go black, secondary text goes a dark ember brown (5.6:1 on orange), and links underline in black.
- **Hairlines** (`hairline`, `hairline-quiet`, `hairline-rule`, `hairline-row`): bone at 14%, 10%, 12% and 18%. 14% outlines cards, ledgers, footer chips and choice cards; 10% divides sections and archive rows; 12% rules the footer and fills the current nav pill; 18% separates the expandable log rows.
- **Error** (`error`): a red pulled toward bone, used only for a field's 2px error border and its message. 6.3:1 on the ground.

### Named Rules
**The One Band Rule.** A page gets at most one full Illinois Orange band. On Home it is Build nights; no other page has one.

**The Line, Not the Letters Rule.** Orange draws lines, fills buttons and backs highlighted words. Text is never set in orange; a link is bone text with an orange underline.

**The Paper Tile Rule.** A logo in its full brand colors sits on a Paper Tile. Set directly on black (log rows, the join covers), a logo uses the brand's light version, and the home ledger sets it on a small Paper Tile chip.

## Typography

**Display Font:** Big Shoulders 800 (Arial fallback, metric-matched by Astro's font loader)
**Body Font:** Geist 400, 500, 600 and 700 (Arial fallback)
**Label/Mono Font:** Geist Mono 400 and 500 (Arial fallback)

**Character:** Big Shoulders is the condensed Chicago signage face; set in heavy uppercase with tight 0.9 leading it gives every page a printed-poster headline. Geist underneath is calm and neutral, so the pairing reads as a loud poster with clear instructions printed below it.

### Hierarchy
- **Display** (800, clamp 72 to 200px, 0.9, uppercase): the home headline only, "UIUC's largest AI club", about 187px at 1440, max 15ch, streamed in word by word.
- **Headline** (800, clamp 48 to 88px, 0.9, uppercase): the h1 of every inner page, in the shared header. It appears at once, with no streaming. From 1024px a chosen phrase can be held on one line so the break falls between phrases.
- **Section** (800, clamp 44 to 80px, 0.92, uppercase): every h2, about 66px at 1440, always below the inner page title. Section heads run the full width so short ones stay on one line; the lead under them keeps a 50ch measure.
- **Stat** (800, clamp 44 to 60px, 0.9, uppercase): big numerals inside cards, such as "72 people", "$897 each" and the "$1,000" prize.
- **Title** (Geist 600, 28px from 1024px and 24px below, 1.2, -0.01em): h3s. An h3 placed directly in a card drops to Geist 500 at 18 to 20px.
- **Title Small** (Geist 600, 20px, 1.3): ledger row titles.
- **Lead** (Geist 400, clamp 18 to 21px, 1.5): the line under a section heading, max 50ch. The page header's lead uses the kit's own 17 to 20px.
- **Body** (Geist 400, 16px, 1.55): all reading text.
- **Small** (Geist 400, 14px, 1.5): meta lines, roles, footer labels and legal.
- **Data** (Geist Mono 400, 14px): dates, event kinds, tool and client names in meta lines, counts, domains, tags. Counts also take tabular figures.

### Named Rules
**The Poster Caps Rule.** Big Shoulders appears only on h1, h2 and stat numerals, always uppercase. h3 and everything smaller stay in Geist, because the condensed face reads smaller than the body below about 28px.

**The Mono Means Data Rule.** Geist Mono marks a fact a visitor scans (a date, a kind, a count, a domain). It never sets a sentence.

## Layout

One centered column: 1280px wide with 80px side margins from 1024px, 48px from 640px and 24px on a phone (the column runs x 80 to 1360 at 1440). A 12-column grid with 24px gutters (12px on a phone) carries splits such as the join steps (4 columns of heading beside 8 of content).

Sections size to their content. Each is padded clamp(40px, 4.5vw, 64px) top and bottom and parted from the next by a 10% hairline; only the orange band and the closing band change the ground. A heading block sits 32px above its content at every width.

Every page opens on the shared header: the h1 and its lead on the bare black ground, left-aligned on the column, with no photograph behind them. Inner headers are padded clamp(72px, 9vw, 128px) above and clamp(40px, 4.5vw, 64px) below; Home's takes clamp(88px, 11vw, 160px) and clamp(56px, 6vw, 96px), and adds the "who it's for" line and the two buttons side by side at the left edge. Photographs start in the first section under the header.

The header is fixed, 72px tall (56px on a phone), on the ground with a hairline under it: logo left, page links centered, the orange Join us button right. Under 1024px the links fold into a menu.

Grids step down at 1280, 1024, 820, 768 and 640px. Photo grids go 4 to 2 to 1 columns; team grids 5 to 4 to 3 to 2; logo tiles 5 to 4 to 3 per row, with a short last row centered. Ledger rows stack into one column under 768px; log rows move date and kind onto one line above the title under 820px and drop the client logo.

## Elevation & Depth

The system is flat. Depth comes from tone (Coal on Build-Night Black), hairlines, and the photographs themselves. There are no drop shadows for elevation. The only `box-shadow` values are rings that mark state.

### Shadow Vocabulary
- **Hover ring** (`box-shadow: 0 0 0 2px #ff5f05`): a linked logo tile on hover, and a team face lit when its name is hovered.
- **Selected ring** (`box-shadow: inset 0 0 0 1px #ff5f05`, with a 1px orange border): a chosen sign-up option, so the selected outline reads 2px.
- **Field focus ring** (`box-shadow: 0 0 0 1px #ff5f05, 0 0 0 4px` orange at 20%): a focused input, shown at once.

### Named Rules
**The Flat Poster Rule.** Surfaces are flat at rest and stay flat on hover. A card, row, tile or link answers hover with an orange border, ring or underline; buttons and nav pills change tone. Nothing on the page casts a shadow.

## Shapes

Gently rounded and consistent. Cards, photographs, logo tiles, footer chips and choice cards use 12px corners. Buttons, inputs, team headshots, row thumbnails and the small logo chip in a story card use 8px. Nav links are full pills. People's faces, step numbers, radios and live dots are circles. The `mark` highlight takes a small 0.16em corner.

Photographs come cropped to fit their slot: square in the build-night highlights and team grids, 3:2 at the top of story cards (clipped by the card's corners), 4:3 or a fixed height in expanded log rows, and 16:9 for video.

## Components

### Buttons
Bold and few: one filled orange action and one dark outlined partner.
- **Shape:** gently rounded (8px).
- **Primary:** Illinois Orange fill with Ink on Orange text, Geist 500 16px, 44px tall with 24px side padding. The large size used in heroes and closing bands is 56px tall, Geist 600 18px.
- **Secondary:** Build-Night Black fill, bone text, a 1px bone border at 20%. It hovers to a slightly lighter fill and a 32% border.
- **Hover / Focus:** the primary steps to Pressed Orange. A press moves the button 1px down and shrinks it 1.5%. Focus is a 2px orange outline 2px out.
- **On a phone:** button rows stack full width and the secondary becomes an underlined text link at the button's height. The home hero keeps its pair side by side.

Buttons stay flat on hover: `site.css` cancels the base kit's 1px (2px large) hover raise and keeps its press.

### Cards
- **Corner Style:** 12px.
- **Background:** Coal (#171715).
- **Shadow Strategy:** none (see Elevation).
- **Border:** 1px hairline (bone 14%). A linked card turns its border Illinois Orange on hover and shows a 2px orange focus outline.
- **Internal Padding:** 24px. A photo-led card (story cards) drops its padding, runs the photograph to the edges, then pads the text 24px.
- **Use:** team members (photo first), partner stories (photo or stat first), the NanoClaw prize, the Discord step and the "For companies" row.

Cards stay flat on hover: `site.css` cancels the base kit's 2px lift and shadow, so a linked card shows only its orange border and a card that is not a link does not change.

### Inputs / Fields
- **Style:** 44px tall, Build-Night Black fill, 1px bone border at 20%, 8px corners, Geist 16px; labels above in Geist 500 14px, "(optional)" in Ash.
- **Focus:** the border turns orange with the field focus ring.
- **Error:** a 2px Error border and the reason in words under the field, with a round "!" badge, so color is never the only sign.

### Choice Cards (sign-up roles)
Two radio cards side by side (stacked under 820px): Coal fill, 1px hairline, 12px corners, 12px padding, a 16:9 cover on top. Hover turns the border orange; the checked card keeps the orange border plus the inset ring. The radio is a 22px bone circle that fills with an orange dot. Short facts under a hairline each start with a 6px Ash dot.

### Navigation
- **Style:** fixed bar on the ground, hairline under, AA logo at 52px tall.
- **Links:** Geist 500 15px, 36px pills. Hover fills Coal. The current page sits on a 12% bone pill. Orange stays on the Join us button.
- **Mobile:** under 1024px a menu toggle opens a full-width list of 56px rows at 20px; the current page and a hovered link take a 2px orange underline.

### Ledger Rows
The signature list for short sets that would otherwise be equal cards ("Shipped by students", "Ways to work with us"). A 14% hairline above the list and under each row, 24px vertical padding, a three-part grid (a 12rem lead column, the title and text, then an optional end slot such as faces). Titles are Title Small in bone, text in Ash. A linked row underlines its title in orange (2px, 4px offset) on hover. Logos in the lead column sit on a 64px Paper Tile chip in brand color.

### Log Rows (schedule and client work)
Expandable rows at least 72px tall, parted by 18% hairlines: date and kind in Ash Geist Mono, the title in Geist 500 with its meta line below, a light client logo, a Live label with an orange dot, faces, and a chevron that turns 180° over 320ms. Hover underlines the title in orange. An open row shows a photograph (12px corners) beside the summary, people and links.

### Logo Tiles
Paper Tile chips, 104px tall (72px on a phone), 12px corners, logos in full brand color at a size that equalizes their visual area. White-only logo files are flipped dark with their hues kept. A linked tile shows the 2px orange hover ring. The home partner row uses Coal tiles, 80px tall with 8px corners: each logo uses its dark-background version (brand colors with light lettering), and a linked tile shows the same 2px orange hover ring.

### Faces
Overlapping 36px circular headshots (-8px overlap) with a 2px ground-colored rim, "+N" in Ash after them. Hovering a person's name elsewhere on the page lights their face with the orange hover ring.

### Streamed Headline (signature)
The home h1 arrives one word at a time on every visit: each word fades up from 6px blur and 0.12em below over 260ms, 70ms apart (cubic-bezier(0.16, 1, 0.3, 1)), behind a 0.32em by 0.72em Illinois Orange block cursor that fades out once the line finishes. With reduced motion the headline is simply there and the cursor never shows. Inner page titles never stream.

### Orange Band
One full-width Illinois Orange section (Home's Build nights). Inside it, text is black, secondary text Band Muted, links underline in black, and the square event photographs keep their 12px corners.

### Closing Band and Footer
Every page but Home ends on the same Closing Black band: a Section h2, an Ash lead, and the large orange primary beside a secondary ("Join us" and "Work with us"; "Email the club" and "Copy address" on Partners). Below a 12% rule sit the logo and about line, a page list with 16px icons, and social chips (14% hairline, 12px corners, orange border on hover), then the legal line in Ash.

### Highlight Mark
A phrase set on Illinois Orange with Ink on Orange text, 0.16em corners, never wrapping. Used on the key phrases in the home lead (the action and the backers' names) and once in the partners thank-you line.

## Do's and Don'ts

### Do:
- **Do** set h1, h2 and stat numerals in Big Shoulders 800 uppercase at 0.9 to 0.92 leading, and everything else in Geist.
- **Do** keep Illinois Orange (#ff5f05) to primary buttons, the home cursor, one band per page, `mark`, live dots and interaction lines (2px underlines, borders, 2px focus outlines).
- **Do** answer hover on cards, rows, tiles and links with an orange border, ring or 2px underline, using 160ms ease-out and no transition under reduced motion.
- **Do** open every page on the shared poster header (the h1 and one lead line on black) and put the club's real photographs in the sections below it.
- **Do** list short sets (two to five items) as hairline ledger rows; reach for the one `.card` style only when content needs a container.
- **Do** put dates, kinds, counts and domains in Geist Mono at 14px.
- **Do** show partner logos in full color on Paper Tile chips, and in the brand's light version anywhere on black.
- **Do** keep tap targets at 44px, text at 4.5:1 or better, and a visible 2px orange focus outline on everything interactive.

### Don't:
- **Don't** use the dev-tool template: Geist headlines on black over rows of equal cards.
- **Don't** add neon glow or network-graph backgrounds.
- **Don't** run a second full orange band on a page, or set running text in orange.
- **Don't** add drop shadows or hover lifts to cards, rows or tiles.
- **Don't** set h3 or smaller text in Big Shoulders, or set sentences in Geist Mono.
- **Don't** add a second card style, button style or radius scale.

### Poster wall (home hero)

Four of the semester's events as small gig posters beside the home headline: date in Big Shoulders, host, kind and turnout in Mono. Fronts rotate through Illinois Orange, Bone and Coal. Hover, focus or tap brings a poster forward and flips it to the room photo. It is the one place on the site where a card moves; reduced motion drops the transition.
