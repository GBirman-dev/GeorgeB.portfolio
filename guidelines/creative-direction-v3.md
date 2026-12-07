# Creative direction v3

One straight scroll. Calm paper, one sharp lime moment, an engraved portrait as the signature. Goal of every screen: visitor emails or opens a case.

## Palette (contrast checked)
| Token | Hex | Use |
|---|---|---|
| paper | #F4F3EE | page bg (replaces #F7F8F5/white; drop `bg-white` sections) |
| ink | #14201A | text, 15:1 on paper. Muted text = ink at 70% (still above 7:1) |
| mint | #A0C8B1 | fills, dividers, footer band. Never text. Ink on mint is 9:1; green on mint is 3.5:1, so FAILS, don't use it there |
| green | #1F6B45 | links, CTA outline/icons. 5.8:1 on paper, 5.2:1 on lime. Pass AA |
| lime | #D6F26B | primary button bg and hover highlight only. Ink on lime 13:1 |

Remove the current `--accent` mint text uses and `--signal` duplicate; signal = green.

## Type (self-hosted woff2 in /public/fonts, `font-display: swap`, latin subset, preload the two body files)
- Hanken Grotesk Variable (wght 400-700): everything.
- Space Mono 400/700: labels, numbers, tokens, metadata only.
- Scale: display clamp(2.75rem, 7vw, 5.5rem)/1.0, -0.03em, 600. Title clamp(1.75rem, 3.5vw, 2.75rem)/1.1, 600. Body 1.0625rem/1.6. Label Space Mono 0.75rem, uppercase, +0.08em. Measure max 62ch.

## Home order
1. **Header** (sticky, paper, hairline on scroll): GB logo.webp 32px left; right: Work, About, CV, "Contact" button (lime). Mobile: logo + Contact only, no menu.
2. **Hero**: desktop 7/5 grid. Left: Space Mono availability line with green dot "Available for a contract, Lausanne"; display headline "I turn half-built products into things people pay for."; one line of role; buttons Get in touch (lime, primary) + CV (green text link with arrow). Right: engraved portrait, 4:5, radius 24, mint bg behind, caption "hover over me" (mono, 12px). Mobile: portrait first at 72% width, then text, buttons full width. Tap on portrait toggles the swap.
3. **What I do**: 3 numbered cards (01 Product ownership, 02 UX/UI design, 03 Growth and platform), mono numeral, 2-line description, hairline border, no shadow. Mobile: stacked.
4. **Selected work**: 4 cards in 2x2 (1 col mobile): OnlyCandidate, Hestiva Platforms, Tanaruz Boats, Raw Idea. Each: 16:10 cover, mono label (role, year), title, one metric in mono, "Open case" green link.
5. **Proof block**: KeyScout, v1/v2 toggle (existing CheckoutToggle) beside "350 subscriptions in 8 months". Toggle stays; a switch with visible labels.
6. **Award strip**: full-width mint band, one row: "Active+ / Sogeti ProjectB Challenge, winner 2020" with link "Read in Computable" (ink, underlined). Mobile wraps to 2 lines.
7. **Token playground** (desktop and mobile, below proof): see interactions.
8. **About + Experience**: short bio (60 words) left; right a list of roles with 24px logos, years in mono. Stack on mobile.
9. **Contact**: mint section, "Let's talk." display, email as big link, buttons Email me (lime), LinkedIn, Copy email, CV. Footer: one line.

Section spacing: `--space-section` clamp(64px,10vw,144px). Container max 1200px, gutters 24px / 80px.

## Interactions
All durations use `cubic-bezier(0.22, 1, 0.36, 1)` (ease-out-expo-ish) unless said.
1. **Portrait swap**: profile.webp and profile-on-hover.webp stacked absolutely; hover/focus (and tap on touch) cross-fades hover image in, 280ms, with 1.02 scale on the wrapper. Wrapper is a `button` with aria-label "Swap portrait". Preload both, each under 90KB at 800px wide; alt on the first, `aria-hidden` on the second.
2. **Cursor label** (pointer: fine only): 72px lime circle, ink mono text, follows the cursor with spring (stiffness 300, damping 30). Text: "Hover me" over portrait, "Open" over case cards, hidden elsewhere. Scales 0 to 1 in 180ms. Real cursor stays visible. Never on touch.
3. **Scroll reveal**: sections and cards fade up 16px to 0, 500ms, once, `whileInView` margin -80px; children stagger 70ms (max 4). Hero headline keeps the existing word rise (30ms stagger).
4. **Token playground**: card with three controls: Accent hue (range 0-360, default 150, drives `--accent-h` on the panel and the page's mint fill only; text colors never change, so contrast is safe), Radius (0, 8, 16, 24px), Density (compact/cozy/roomy = spacing scale 0.85/1/1.2). A live preview mini-card updates over 200ms. "Copy as CSS" button writes `:root{--accent-h:150;--radius:16px;--density:1}` to the clipboard, label becomes "Copied" 2s. Controls are native `input`/radio, keyboard operable. Playground state is scoped to the preview, not the whole site.
5. **Case card hover**: image scale 1.04 over 600ms, card border goes green, title gets a lime highlight underlay (background-size 0 to 100% left to right, 300ms), arrow nudges 4px. Whole card is one link.
6. **Primary button**: lime bg, ink text, 12px radius, min-height 44px. Hover: shifts up 2px, ink 1px outline appears, 150ms. Active: back to 0. Focus-visible: 2px green ring, 2px offset. Secondary = green text link, underline grows from left on hover.

## Reduced motion
`prefers-reduced-motion: reduce`: no reveals (content visible immediately), no scale or translate, no cursor label, portrait swap becomes an instant toggle with no cross-fade (still works on hover/tap), button/card hover change colour only (no movement), playground preview updates without transition.

## Case page (shared layout, `/project/:slug`)
1. **Short header** (compact, not the hero): back link "All work", mono label (client, role, dates), title, one-sentence summary, 3 meta chips (Role, Team, Timeline), one key metric. Cover image full-width below, radius 24.
2. **What it is, how I made it, with whom**: 2-column on desktop (sticky mono section label left 3 cols, prose right 8 cols, max 62ch), images inline with captions. Sub-order: What it is, How I made it, With whom.
3. **Decisions, conclusion, what I learned**: numbered decisions (01, 02, 03) each with the choice, the alternative rejected, the result. Then Conclusion, then What I learned (3 bullets max).
4. **Footer**: "Next case" card (image + title, same hover as home), then the contact band from home (email, lime button), then one-line footer. Same header and footer as home.

## Build notes
- Images webp, `width/height` set, lazy below the fold, hero images eager.
- Lime never appears on text on paper (lime on paper is 1.2:1); it is only a background behind ink.
- Keep one primary (lime) button per viewport.
