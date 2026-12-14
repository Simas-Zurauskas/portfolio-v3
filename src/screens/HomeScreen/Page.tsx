'use client';
import styled, { css } from 'styled-components';

const graphite = css`
  --ink: #f2f3f5;
  --dim: #b4b8c2;
  --line: #34373e;
  --accent: #61dbc0;
  --surface: #1b1d22;
  --field: #17191e;
  --edge: #737882;
  --danger: #ff9499;
  --button-hover: #cdd1d9;
  --gallery-brightness: 0.9;
  --film-brightness: 1;
  div.film {
    background-image: var(--dark-poster);
  }
  .film {
    mask-image:
      linear-gradient(to right, transparent, black 12%, black 88%, transparent),
      linear-gradient(to bottom, transparent, black 7%, black 86%, transparent);
    mask-composite: intersect;
  }
`;

export const Page = styled.div`
  --ink: #151619;
  --dim: #52555d;
  --line: #d5d7dc;
  --accent: #007967;
  --surface: white;
  --field: white;
  --edge: #878a91;
  --danger: #b1202d;
  --button-hover: #35383e;
  --gallery-brightness: 1;
  --film-brightness: 1.012;
  html[data-theme='dark'] & {
    ${graphite}
  }
  @media (prefers-color-scheme: dark) {
    html:not([data-theme]) & {
      ${graphite}
    }
  }
  --gutter: clamp(32px, 3.8vw, 80px);
  --body: clamp(18px, 1.52vw, 22px);
  --small: clamp(15px, 1.16vw, 17px);
  --display: clamp(44px, 5.05vw, 86px);
  --space: clamp(64px, 8vw, 134px);
  --film-gap: clamp(38px, 6vw, 106px);
  color: var(--ink);
  background: var(--paper);
  font:
    400 var(--body)/1.44 'Hanken Grotesk Variable',
    Arial,
    sans-serif;
  .site {
    max-width: 1840px;
    margin: auto;
    padding-inline: var(--gutter);
  }
  ::selection {
    background: var(--accent);
    color: var(--paper);
  }
  h1,
  h2,
  h3,
  p,
  dd {
    text-wrap: pretty;
  }
  h1,
  h2,
  h3 {
    font-weight: 500;
    line-height: 1.04;
    letter-spacing: -0.043em;
  }
  h1 {
    grid-area: title;
    font-size: var(--display);
    line-height: 1.015;
  }
  h1 span {
    display: block;
  }
  h2 {
    font-size: clamp(42px, 4.7vw, 74px);
    margin-bottom: clamp(32px, 4vw, 70px);
  }
  h3 {
    font-size: clamp(23px, 2vw, 34px);
    line-height: 1.12;
    letter-spacing: -0.03em;
  }
  svg {
    width: 1.1em;
    height: 1.1em;
    stroke-width: 1.7;
    vertical-align: -0.18em;
    flex: none;
    transition: transform 0.2s ease;
  }
  button {
    border: none;
    background: none;
    color: inherit;
    font: inherit;
  }
  a,
  button,
  summary {
    min-height: 44px;
    display: inline-flex;
    align-items: center;
    gap: 6px;
    transition:
      color 0.18s ease,
      background 0.18s ease;
  }
  :focus-visible {
    outline: 3px solid var(--accent);
    outline-offset: 3px;
  }
  summary {
    cursor: pointer;
    list-style: none;
  }
  summary::-webkit-details-marker {
    display: none;
  }
  details:not([open]) > :not(summary) {
    display: none;
  }
  .skip {
    position: absolute;
    top: -150px;
    background: var(--paper);
    padding: 10px;
    z-index: 5;
  }
  .skip:focus {
    top: 8px;
  }
  header,
  header nav,
  .links,
  footer,
  .resources,
  .submit,
  .email {
    display: flex;
    align-items: center;
  }
  header {
    min-height: 76px;
    font-size: var(--small);
    gap: 2vw;
    position: relative;
    z-index: 2;
  }
  .signature {
    font-size: 1.15em;
    font-weight: 600;
    letter-spacing: -0.025em;
  }
  header > nav {
    margin: auto;
    gap: clamp(20px, 2.55vw, 52px);
  }
  .locale {
    min-width: 44px;
    justify-content: center;
  }
  .appearance {
    position: relative;
    margin-right: -1.65vw;
  }
  .appearance summary {
    width: 44px;
    justify-content: center;
    font-size: 18px;
    border-radius: 50%;
  }
  .appearance[open] summary {
    color: var(--accent);
    background: color-mix(in srgb, var(--accent) 10%, transparent);
  }
  .appearance > div {
    position: absolute;
    top: calc(100% + 6px);
    right: 0;
    z-index: 1;
    width: max-content;
    min-width: 164px;
    padding: 6px;
    border: 1px solid var(--line);
    border-radius: 14px;
    background: var(--surface);
    box-shadow: 0 8px 32px rgb(0 0 0 / 14%);
  }
  .appearance button {
    display: flex;
    width: 100%;
    padding: 0 12px;
    gap: 12px;
    border-radius: 8px;
  }
  .appearance button[aria-pressed='true'] {
    font-weight: 600;
    color: var(--accent);
    background: color-mix(in srgb, var(--accent) 9%, transparent);
  }
  .appearance button svg + svg {
    margin-left: auto;
  }
  .direct,
  .links a:first-child {
    font-weight: 600;
  }
  .menu {
    display: none;
  }

  .opening {
    display: grid;
    position: relative;
    grid-template-columns: 51% 49%;
    grid-template-areas: 'role .' 'title .' 'proof .' 'intro .' 'actions .' 'reach .';
    align-content: start;
    align-items: center;
    min-height: clamp(578px, calc(100svh - 148px), 980px);
    padding-block: clamp(64px, 11svh, 148px) 42px;
    row-gap: 18px;
  }
  .role {
    grid-area: role;
    font-size: var(--small);
    font-weight: 500;
  }
  .proof {
    grid-area: proof;
    max-width: 40ch;
    letter-spacing: -0.012em;
  }
  .intro {
    grid-area: intro;
    font-size: var(--small);
    max-width: 49ch;
  }
  .reach {
    grid-area: reach;
    color: var(--dim);
    font-size: var(--small);
    max-width: 48ch;
  }
  .email-action {
    grid-area: actions;
    justify-self: start;
    margin-block: 8px;
    font-size: clamp(16px, 1.32vw, 20px);
    font-weight: 500;
  }
  .primary {
    gap: 15px;
    min-height: 52px;
    padding: 12px 25px;
    border: 1px solid transparent;
    border-radius: 99px;
    background: var(--ink);
    color: var(--paper);
  }
  .chapter a,
  .gallery-link {
    text-decoration: underline;
    text-underline-offset: 5px;
    text-decoration-thickness: 1px;
  }
  .sculpture {
    position: absolute;
    right: 0;
    top: 50%;
    transform: translateY(-50%);
    width: 49%;
    height: min(70svh, 44vw, 790px);
  }
  .sculpture img,
  .sculpture canvas {
    position: absolute;
    inset: 0;
    width: 100%;
    height: 100%;
    object-fit: contain;
  }
  .sculpture:has(canvas[tabindex='0']) img {
    visibility: hidden;
  }
  canvas {
    opacity: 0;
    cursor: grab;
    touch-action: pan-y pinch-zoom;
  }
  canvas:focus-visible {
    outline-offset: -3px;
  }
  canvas:active {
    cursor: grabbing;
  }
  .links {
    border-block: 1px solid var(--line);
    justify-content: space-between;
    font-size: var(--small);
    min-height: 72px;
  }
  .links a {
    gap: 10px;
  }

  .chapter {
    padding-block: var(--space);
    border-bottom: 1px solid var(--line);
  }
  .projects {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: var(--film-gap);
    margin-bottom: var(--film-gap);
  }
  article {
    display: grid;
    align-self: start;
    gap: 32px;
    scroll-margin-top: 24px;
  }
  article.lead {
    grid-column: 1/-1;
    grid-template-columns: 40% 1fr;
    align-items: center;
    gap: var(--film-gap);
  }
  article.lead .film {
    grid-column: 2;
    grid-row: 1;
  }
  article.lead .caption {
    grid-column: 1;
    grid-row: 1;
  }
  @media (min-width: 901px) {
    .projects article.app-panel {
      align-self: stretch;
      grid-template-rows: auto 1fr;
    }
    article.app-panel .caption {
      display: flex;
      flex-direction: column;
    }
    article.app-panel .caption > p:last-of-type {
      flex: 1;
    }
  }
  .app-track {
    display: contents;
  }
  .app-choices {
    display: none;
  }
  .film {
    display: block;
    width: 100%;
    height: auto;
    aspect-ratio: 4/3;
    filter: brightness(var(--film-brightness));
    mask-image: linear-gradient(to bottom, black 87%, transparent);
    pointer-events: none;
  }
  div.film {
    background-image: var(--light-poster);
    background-size: cover;
  }
  .film::-webkit-media-controls {
    display: none !important;
  }
  .film::-webkit-media-controls-start-playback-button {
    display: none !important;
    appearance: none;
  }
  .caption {
    max-width: 46ch;
  }
  .caption p:not(.meta) + p,
  .row p + p {
    margin-top: 0.75em;
  }
  .caption .resources,
  .row > div > .gallery-link {
    margin-top: 12px;
  }
  .meta,
  figcaption {
    color: var(--dim);
    font-size: var(--small);
  }
  .meta {
    margin-bottom: 10px;
  }
  .caption h3 {
    font-size: clamp(32px, 3.8vw, 62px);
    margin-bottom: 14px;
  }
  .resources,
  .row a,
  .gallery-link,
  .disclosure summary {
    font-size: var(--small);
    font-weight: 500;
  }
  .resources {
    gap: 0 clamp(16px, 1.9vw, 36px);
    flex-wrap: wrap;
  }
  .disclosure {
    margin: 24px 0 8px;
  }
  .disclosure + .disclosure {
    margin-top: 0;
  }
  .disclosure summary {
    display: flex;
    min-height: 52px;
    justify-content: space-between;
    border-top: 1px solid var(--line);
  }
  .disclosure[open] svg {
    transform: rotate(45deg);
  }
  .disclosure p,
  .disclosure dl {
    color: var(--dim);
    margin-block: 6px 18px;
    font-size: clamp(16px, 1.25vw, 19px);
  }
  .row,
  .security,
  .profile,
  .get-in-touch {
    display: grid;
    grid-template-columns: 36% minmax(0, 1fr);
    gap: 6%;
  }
  .row {
    padding-block: 30px;
    border-top: 1px solid var(--line);
  }
  .row:last-child {
    padding-bottom: 0;
  }
  .row hgroup p {
    margin-top: 10px;
    max-width: 40ch;
    color: var(--dim);
    font-size: var(--small);
  }
  .row > div,
  .profile > div,
  .get-in-touch form {
    max-width: 58ch;
  }
  .row a {
    margin-top: 8px;
  }
  dt {
    font-weight: 600;
    color: var(--ink);
    margin-bottom: 5px;
  }
  dd {
    color: var(--dim);
  }
  dl div + div {
    margin-top: 18px;
  }
  .other {
    padding-top: clamp(32px, 4vw, 72px);
    border-top: 1px solid var(--line);
  }
  .other h3 {
    font-size: clamp(32px, 3.8vw, 62px);
    margin-bottom: 36px;
  }
  .other dl {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 32px 4vw;
    font-size: clamp(16px, 1.25vw, 19px);
  }
  .other dl div {
    margin: 0;
    padding-top: 18px;
    border-top: 1px solid var(--line);
  }
  .other dt {
    font-size: 1.12em;
    letter-spacing: -0.02em;
    font-weight: 500;
  }
  .security h2 {
    margin-bottom: 24px;
  }
  .security dl {
    max-width: 58ch;
  }
  .security dt {
    font-size: 1.12em;
    font-weight: 500;
    letter-spacing: -0.02em;
  }
  .security dl div + div {
    border-top: 1px solid var(--line);
    padding-top: 22px;
    margin-top: 22px;
  }
  .profile img {
    display: block;
    width: 100%;
    height: auto;
  }
  figcaption {
    margin-top: 14px;
  }
  .profile p + p {
    margin-top: 1em;
  }
  .profile dl {
    margin-block: 30px 12px;
    font-size: clamp(16px, 1.25vw, 19px);
  }
  .profile dl > div {
    padding-top: 18px;
    border-top: 1px solid var(--line);
  }
  .get-in-touch form {
    font-size: var(--small);
    display: grid;
    gap: 22px;
  }
  label {
    display: block;
    font-weight: 500;
    margin-bottom: 7px;
  }
  input,
  textarea {
    font: inherit;
    font-size: max(16px, var(--small));
    display: block;
    border: 1px solid var(--edge);
    color: inherit;
    background: var(--field);
    width: 100%;
    min-height: 52px;
    scroll-margin-block: 96px;
    padding: 12px 14px;
    border-radius: 4px;
  }
  textarea {
    resize: vertical;
  }
  .email {
    margin-top: 20px;
    align-items: center;
    flex-wrap: wrap;
  }
  .email a {
    font-size: min(2.05vw, 36px);
    letter-spacing: -0.03em;
  }
  .email button,
  dialog button {
    width: 44px;
    justify-content: center;
  }
  .email span {
    width: 100%;
    font-size: var(--small);
  }
  .submit {
    gap: 8px 18px;
    flex-wrap: wrap;
  }
  .submit span,
  .notice {
    color: var(--dim);
    font-size: 14px;
  }
  .submit button {
    font-size: 17px;
  }
  .submit button:disabled {
    opacity: 0.72;
    cursor: progress;
  }
  .notice a {
    padding-inline: 6px;
  }
  .local-time {
    margin-top: 14px;
    color: var(--dim);
    font-size: var(--small);
    font-variant-numeric: tabular-nums;
  }
  .local-time span {
    margin-left: 5px;
    color: var(--ink);
    white-space: nowrap;
  }
  form input:focus-visible,
  form textarea:focus-visible {
    outline-offset: 0;
    outline-width: 2px;
  }
  form [aria-invalid='true']:focus-visible {
    outline-color: var(--danger);
  }
  form [aria-invalid='true'] + p {
    margin-top: 8px;
  }
  .error {
    color: var(--danger);
  }
  .success {
    color: var(--accent);
  }
  form p:empty {
    display: none;
  }
  form [role='status'] {
    scroll-margin-block: 84px 40px;
  }
  [aria-invalid='true'] {
    border-color: var(--danger);
  }
  footer {
    font-size: var(--small);
    gap: 0 28px;
    flex-wrap: wrap;
    padding-block: 42px;
  }
  footer p {
    margin-right: auto;
  }

  dialog {
    margin: auto;
    border: 0;
    background: var(--surface);
    color: var(--ink);
    width: min(94vw, 1420px);
    max-width: none;
    max-height: 96dvh;
    padding: 0 18px;
    font-size: var(--small);
    overflow: hidden;
  }
  dialog[open] {
    display: grid;
    grid-template-rows: auto minmax(0, 1fr) auto;
    grid-template-columns: minmax(0, 1fr);
  }
  dialog.expanded {
    width: 100%;
    height: 100dvh;
    max-height: none;
    padding: env(safe-area-inset-top) env(safe-area-inset-right) env(safe-area-inset-bottom) env(safe-area-inset-left);
  }
  .expanded .gallery-head {
    padding-inline: clamp(8px, 2vw, 24px);
  }
  .expanded .slide {
    height: 100%;
  }
  dialog::backdrop {
    background: rgba(12, 13, 16, 0.68);
  }
  .gallery-head,
  .gallery-nav {
    display: flex;
    align-items: center;
    gap: 10px;
    min-height: 60px;
  }
  .gallery-head strong {
    margin-right: auto;
    line-height: 1.15;
    overflow-wrap: anywhere;
  }
  .gallery-head button {
    flex-shrink: 0;
    outline-offset: -2px;
  }
  .gallery-head .gallery-close {
    width: auto;
    padding-inline: 16px;
    background: var(--ink);
    color: var(--paper);
    border-radius: 99px;
    font-weight: 500;
  }
  dialog .gallery-zoom {
    display: none;
  }
  @media (max-width: 559px), (min-height: 501px) {
    dialog[data-screens] .gallery-zoom {
      display: inline-flex;
      position: absolute;
      bottom: 8px;
      right: 10px;
    }
    dialog.expanded .gallery-zoom {
      bottom: calc(8px + env(safe-area-inset-bottom));
      right: calc(10px + env(safe-area-inset-right));
    }
  }
  .gallery-nav {
    justify-content: center;
    font-variant-numeric: tabular-nums;
  }
  .slide {
    position: relative;
    container-type: size;
    height: min(62vw, calc(94dvh - 120px));
    overflow: auto;
    overscroll-behavior: contain;
  }
  .slide .gallery-image {
    display: block;
    width: 100%;
    height: 100%;
    cursor: zoom-in;
  }
  .gallery-image:focus-visible {
    outline-offset: -3px;
  }
  .gallery-image[aria-pressed='true'] {
    display: grid;
    place-items: center;
    width: max-content;
    min-width: 100%;
    height: max-content;
    min-height: 100%;
    cursor: zoom-out;
  }
  .slide img {
    display: block;
    width: 100%;
    height: 100%;
    object-fit: contain;
    filter: brightness(var(--gallery-brightness));
  }
  .gallery-image[aria-pressed='true'] img {
    width: auto;
    height: auto;
    max-width: 300cqw;
    max-height: 300cqh;
  }
  @media (pointer: coarse) {
    a,
    button,
    summary {
      touch-action: manipulation;
      -webkit-tap-highlight-color: transparent;
    }
    a:active,
    button:active,
    summary:active {
      transition: none;
      color: var(--accent);
    }
    .primary:active,
    .gallery-head .gallery-close:active {
      background: var(--button-hover);
      color: var(--paper);
    }
  }
  @media (hover: hover) {
    a:hover,
    button:hover,
    summary:hover {
      color: var(--accent);
    }
    .gallery-head .gallery-close:hover,
    .primary:hover {
      background: var(--button-hover);
      color: var(--paper);
    }
    a:hover svg {
      transform: translate(2px, -2px);
    }
    a[href^='#']:hover svg {
      transform: translateY(3px);
    }
    a[href='#top']:hover svg {
      transform: translateY(-3px);
    }
  }
  @media (max-width: 1050px) {
    .other dl {
      grid-template-columns: repeat(2, 1fr);
    }
    .email a {
      font-size: 1.06em;
    }
  }
  @media (min-width: 901px) {
    .compact,
    .payroll {
      display: none;
    }
    .projects {
      margin-bottom: 0;
      row-gap: 0;
      reading-flow: grid-rows;
    }
    .projects article {
      margin-bottom: var(--film-gap);
    }
    .projects .row {
      grid-column: 1 / -1;
      order: 1;
    }
  }
  .gallery-link > span:last-child {
    display: inline-flex;
    align-items: center;
    gap: 6px;
  }
  @media (max-width: 900px) {
    --gutter: clamp(18px, 5.4vw, 40px);
    --body: 17px;
    --display: min(11.25vw, 64px);
    --space: 40px;
    --rule: 1px solid var(--line);
    .desktop,
    .links,
    .intro,
    .reach,
    header > nav,
    header > .locale,
    .appearance,
    .direct,
    .profile figcaption {
      display: none;
    }
    h1 {
      letter-spacing: -0.03em;
    }
    h2,
    .apps-title,
    .other h3 {
      font-size: clamp(32px, 9.4vw, 46px);
      margin-bottom: 24px;
      letter-spacing: -0.04em;
    }
    header {
      min-height: 60px;
      justify-content: space-between;
      margin-inline: calc(-1 * var(--gutter));
      padding-inline: var(--gutter);
      background: var(--paper);
    }
    .signature {
      font-size: 17px;
    }
    .menu {
      display: block;
    }
    .menu summary {
      border-radius: 6px;
      font-weight: 500;
      min-width: 88px;
      justify-content: flex-end;
    }
    .menu summary > span {
      display: flex;
      align-items: center;
      gap: 9px;
    }
    .menu summary svg {
      width: 21px;
      height: 21px;
    }
    .menu[open] summary > span:first-child,
    .menu:not([open]) summary > span:last-child {
      display: none;
    }
    header:has(details[open])::before {
      content: '';
      position: absolute;
      inset: 100% 0 auto;
      height: 100dvh;
      background: rgb(12 13 16 / 38%);
    }
    .menu-panel {
      position: absolute;
      inset: 100% 0 auto;
      max-height: calc(100dvh - 60px);
      overflow-y: auto;
      overscroll-behavior: contain;
      background: var(--paper);
      padding: 8px var(--gutter) max(16px, env(safe-area-inset-bottom));
      border-bottom: var(--rule);
    }
    .menu nav {
      display: grid;
      margin-bottom: 16px;
    }
    .menu nav a {
      min-height: clamp(44px, 7svh, 60px);
      font-size: clamp(22px, 6vw, 28px);
      letter-spacing: -0.03em;
      border-top: var(--rule);
    }
    .menu nav a:last-child {
      color: var(--accent);
    }
    .preferences,
    .profiles {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      justify-content: space-between;
      border-top: var(--rule);
      gap: 4px 12px;
      padding-block: 6px;
    }
    .preferences > span,
    .profiles {
      color: var(--dim);
    }
    .theme-choices {
      display: flex;
      width: 100%;
      background: color-mix(in srgb, var(--dim) 9%, transparent);
      border-radius: 12px;
      padding: 4px;
      margin-bottom: 14px;
    }
    .theme-choices button {
      flex: 1 0 auto;
      justify-content: center;
      gap: 5px;
      padding: 0 4px;
      border-radius: 9px;
    }
    .theme-choices button[aria-pressed='true'] {
      background: var(--paper);
      color: var(--accent);
      font-weight: 600;
    }
    .theme-choices button svg + svg {
      display: none;
    }
    .opening {
      grid-template-columns: auto 1fr;
      grid-template-areas: 'role role' 'title title' 'art art' 'example example' 'actions jump';
      padding-block: clamp(18px, 3.2svh, 32px) 36px;
      row-gap: 12px;
      min-height: 0;
    }
    .role {
      color: var(--dim);
      letter-spacing: -0.01em;
    }
    .proof {
      display: none;
    }
    .example {
      grid-area: example;
      max-width: 42ch;
      line-height: 1.4;
      letter-spacing: -0.012em;
    }
    .sculpture {
      grid-area: art;
      position: relative;
      top: auto;
      transform: none;
      width: 100%;
      height: clamp(190px, min(85vw, 43svh), 384px);
    }
    .email-action,
    .jump {
      font-size: 16px;
      margin-block: 6px 0;
    }
    .jump {
      grid-area: jump;
      font-weight: 500;
      justify-self: center;
      gap: 10px;
    }
    .primary {
      min-height: 50px;
      padding: 10px 24px;
      gap: 12px;
    }
    .chapter {
      scroll-margin-top: 40px;
    }
    #work {
      border-top: var(--rule);
      border-bottom: none;
      padding-top: 32px;
    }
    .projects {
      grid-template-columns: minmax(0, 1fr);
      gap: 0;
      margin-bottom: 32px;
    }
    article,
    article.lead {
      grid-template-columns: minmax(0, 1fr);
      gap: 10px;
      padding-bottom: 32px;
      width: 100%;
    }
    article.lead .film,
    article.lead .caption {
      grid-area: auto;
    }
    article:last-child {
      padding-bottom: 0;
    }
    article + article {
      padding-top: 18px;
      border-top: var(--rule);
    }
    .film {
      width: calc(100% + 2 * var(--gutter));
      max-width: 480px;
      justify-self: center;
    }
    .caption {
      max-width: none;
    }
    .caption h3,
    .projects .row h3 {
      font-size: clamp(27px, 7.6vw, 36px);
      margin-bottom: 10px;
      letter-spacing: -0.035em;
    }
    .meta {
      margin-bottom: 6px;
    }
    .caption .disclosure,
    #work-cyber-platform .disclosure {
      margin: 8px 0 0;
    }
    .caption .disclosure summary,
    #work-cyber-platform summary {
      border: none;
      min-height: 46px;
      color: var(--dim);
    }
    .caption .resources {
      border-top: var(--rule);
      margin: 0;
      padding-top: 5px;
    }
    .resources {
      gap: 0 18px;
    }
    .gallery-link:not(.preview) {
      margin-left: auto;
    }
    .disclosure summary {
      gap: 14px;
      font-size: 16px;
    }
    .disclosure summary svg {
      color: var(--accent);
      width: 20px;
      height: 20px;
    }
    .row,
    .security,
    .get-in-touch {
      grid-template-columns: minmax(0, 1fr);
      gap: 16px;
    }
    .row {
      padding-block: 28px;
    }
    #work-internal-tool {
      border-top: 0;
      padding: 0 0 14px;
    }
    #work-internal-tool > div {
      max-width: none;
    }
    #work-internal-tool .compact > p {
      margin-top: 0;
    }
    .gallery-link.preview {
      width: 100%;
      flex-direction: column;
      align-items: flex-start;
      gap: 0;
      text-decoration: none;
      margin-top: 22px;
    }
    .preview > span:last-child {
      display: flex;
      justify-content: space-between;
      align-items: center;
      gap: 10px;
      min-height: 48px;
      width: 100%;
    }
    .payroll {
      display: block;
      position: relative;
      width: 100%;
      aspect-ratio: 1.34;
      overflow: hidden;
      isolation: isolate;
      color: white;
      text-align: left;
      background-color: #0e2b40;
      background-image:
        linear-gradient(#ffffff09 1px, transparent 1px), linear-gradient(90deg, #ffffff09 1px, transparent 1px);
      background-size: 24px 24px;
      container-type: inline-size;
    }
    .payroll::before {
      content: '';
      position: absolute;
      z-index: -1;
      inset: 10% -30% 16% 7%;
      background: url('/images/proj/mobile/tool-lead.webp') left top / cover no-repeat;
      box-shadow: 0 12px 24px #00182538;
      border-radius: 6px;
    }
    .payslip {
      position: absolute;
      bottom: 14%;
      right: 6%;
      width: 56%;
      font:
        500 3.65cqw/1.35 'Hanken Grotesk Variable',
        sans-serif;
      font-variant-numeric: tabular-nums;
      color: #0c2537;
      background: #fff;
      padding: 3.6cqw;
      border-radius: 2cqw;
      box-shadow:
        0 8px 28px #06141f47,
        0 0 0 1px #0e2b4014;
    }
    .payslip span {
      display: flex;
      justify-content: space-between;
      padding: 0.6cqw 0;
    }
    .payslip b {
      color: #286832;
      font-size: 3cqw;
      background: #e5f4e8;
      padding: 0.4cqw 1.6cqw;
      border-radius: 1cqw;
    }
    .payslip span:first-child {
      font-weight: 600;
      margin-bottom: 2.4cqw;
    }
    .payslip span:last-child {
      border-top: 1px solid #d5dce0;
      margin-top: 2cqw;
      padding: 2cqw 0 0;
      font-size: 4.3cqw;
    }
    .payroll small {
      position: absolute;
      bottom: 4%;
      left: 7%;
      font-size: max(11px, 3.4cqw);
      color: #e3ecf2;
    }
    #work-cyber-platform {
      padding-bottom: 26px;
      gap: 12px;
    }
    .row hgroup p {
      margin: 0;
    }
    .apps-title {
      border-top: var(--rule);
      padding-top: 28px;
      margin-bottom: 6px;
    }
    .other {
      padding-top: 24px;
    }
    .other dl {
      grid-template-columns: 1fr;
      gap: 12px;
    }
    .other dl div {
      padding-top: 14px;
    }
    .other .disclosure {
      margin: 20px 0 0;
      border-bottom: var(--rule);
    }
    .other summary {
      color: var(--accent);
    }
    .other details[open] summary span:first-child,
    .other details:not([open]) summary span:nth-child(2) {
      display: none;
    }
    .other summary span:last-child {
      font-size: 24px;
    }
    .other details[open] summary span:last-child {
      transform: rotate(45deg);
    }
    .security {
      --ink: #f6fbfa;
      --dim: #c4d5d2;
      --line: #395653;
      background: #0c302e;
      color: var(--ink);
      margin-inline: calc(-1 * var(--gutter));
      padding-inline: var(--gutter);
      gap: 28px;
      border: 0;
    }
    .security h2 {
      color: #77e2c8;
      font-size: 17px;
      margin-bottom: 18px;
      letter-spacing: -0.01em;
    }
    .security h2 + p {
      font-size: clamp(23px, 6.3vw, 32px);
      letter-spacing: -0.025em;
      line-height: 1.21;
    }
    .security dl div {
      border-top: 1px solid var(--line);
      padding-top: 16px;
    }
    .security dl div + div {
      margin-top: 16px;
      padding-top: 16px;
    }
    .security dd {
      font-size: 16px;
    }
    .profile {
      grid-template-columns: 36% 1fr;
      align-items: center;
      gap: 22px 6%;
    }
    .profile figure {
      max-width: 218px;
    }
    .profile-name p {
      color: var(--dim);
      margin-top: 10px;
      font-size: 15px;
    }
    .bio {
      grid-column: 1 / -1;
    }
    .profile .bio,
    .consulting > div {
      max-width: none;
    }
    #experience,
    #hire {
      border-bottom: 0;
      padding-bottom: 0;
    }
    .profile .disclosure,
    .consulting .compact .disclosure {
      margin-bottom: 0;
      border-bottom: var(--rule);
    }
    .consulting {
      border: 0;
      padding: 0;
    }
    .consulting .remote {
      color: var(--dim);
      font-size: 15px;
    }
    .consulting .compact .disclosure {
      margin-top: 0;
    }
    #contact {
      padding-bottom: 32px;
    }
    .get-in-touch {
      gap: 22px;
    }
    .get-in-touch form {
      gap: 18px;
      max-width: none;
    }
    .email {
      margin-top: 14px;
      justify-content: space-between;
      border-block: var(--rule);
      position: relative;
    }
    .email a {
      min-height: 58px;
      font-size: clamp(19px, 6.3vw, 30px);
      text-decoration: none;
    }
    .email button {
      color: var(--accent);
    }
    .email span:empty {
      display: none;
    }
    .email span:not(:empty) {
      position: absolute;
      top: calc(100% + 1px);
      left: 0;
      background: var(--paper);
      color: var(--accent);
      padding-top: 10px;
      z-index: 1;
    }
    .local-time {
      margin-top: 10px;
    }
    input,
    textarea {
      border-radius: 8px;
    }
    footer {
      padding-block: 24px max(24px, env(safe-area-inset-bottom));
      gap: 10px 24px;
    }
    footer p {
      width: 100%;
    }
    footer a:last-child {
      margin-left: auto;
    }
    dialog[data-screens] .slide {
      height: min(188vw, calc(94dvh - 128px));
    }
    dialog[data-screens='wide'] .slide {
      height: min(78vw, calc(94dvh - 128px));
    }
    dialog[data-screens].expanded .slide {
      height: 100%;
    }
  }
  @media (max-width: 900px) and (min-height: 501px) {
    header {
      position: sticky;
      top: 0;
      box-shadow: 0 1px var(--line);
    }
    header:has(+ main form :is(input, textarea):focus) {
      position: relative;
    }
    main :is(a, .gallery-link, summary) {
      scroll-margin-top: 70px;
    }
    main,
    article,
    .row {
      scroll-margin-top: 74px;
    }
    .chapter {
      scroll-margin-top: 44px;
    }
    #work {
      scroll-margin-top: 52px;
    }
  }
  @media (min-width: 681px) and (max-width: 900px) {
    article,
    article.lead,
    #work-internal-tool {
      grid-template-columns: minmax(0, 42%) 1fr;
      align-items: center;
      gap: 3vw;
    }
    #work-internal-tool > div {
      display: contents;
    }
    #work-internal-tool .compact {
      grid-area: 1 / 2;
    }
    .film {
      width: 100%;
    }
    .other dl {
      grid-template-columns: 1fr 1fr;
      column-gap: 24px;
    }
  }
  @media (max-width: 680px) {
    .film {
      aspect-ratio: 1;
      max-width: 425px;
    }
    .app-choices {
      display: flex;
      margin-bottom: 8px;
      border-bottom: var(--rule);
    }
    .app-choices button {
      flex: 1;
      justify-content: center;
      min-height: 48px;
      font-size: 17px;
      color: var(--dim);
    }
    .app-choices button[aria-pressed='true'] {
      color: var(--ink);
      font-weight: 600;
      box-shadow: 0 2px var(--accent);
    }
    @media (forced-colors: active) {
      .app-choices button[aria-pressed='true'] {
        border-bottom: 3px solid Highlight;
      }
    }
    .app-track {
      display: flex;
      width: calc(100% + 2 * var(--gutter));
      margin-inline: calc(-1 * var(--gutter));
      overflow-x: auto;
      overscroll-behavior-x: contain;
      scroll-snap-type: x mandatory;
      scroll-behavior: smooth;
      scrollbar-width: none;
    }
    .app-track .app-panel {
      scroll-margin-top: 118px;
      flex: 0 0 100%;
      padding: 0 var(--gutter) 6px;
      border: none;
      scroll-snap-align: start;
    }
    .app-panel .caption h3 {
      display: none;
    }
    .app-panel .meta {
      font-size: 23px;
      color: var(--ink);
      font-weight: 500;
      letter-spacing: -0.02em;
      line-height: 1.15;
      margin-bottom: 10px;
    }
    .app-panel .resources {
      justify-content: space-between;
      column-gap: 8px;
    }
    .app-panel .resources a svg {
      display: none;
    }
    .app-panel .gallery-link:not(.preview) {
      margin-left: 0;
    }
    div.film {
      --light-poster: var(--light-small) !important;
      --dark-poster: var(--dark-small) !important;
    }
    .submit {
      flex-direction: column;
      align-items: stretch;
      text-align: center;
    }
    .submit .primary {
      justify-content: center;
    }
    .notice {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      justify-content: center;
      column-gap: 4px;
      text-align: center;
    }
    dialog {
      padding-inline: 8px;
    }
    dialog[open]:where(:not(.expanded)) {
      display: flex;
      flex-direction: column;
    }
    .gallery-head,
    .gallery-nav {
      flex-shrink: 0;
    }
    .gallery-head {
      padding-block: 8px;
      gap: 6px;
    }
    .gallery-head .gallery-close {
      padding-inline: 12px;
    }
  }
  @media (max-width: 380px) {
    .notice span {
      width: 100%;
    }
  }
  @media (min-width: 681px) and (max-width: 900px), (min-width: 560px) and (max-width: 1024px) and (max-height: 500px) {
    --display: min(6.3vw, 15svh, 54px);
    .opening {
      grid-template-columns: 55% 45%;
      grid-template-areas: 'role art' 'title art' 'example art' 'actions art';
      min-height: 0;
      padding-block: 24px 32px;
      row-gap: 14px;
    }
    .sculpture {
      grid-area: art;
      position: relative;
      width: 100%;
      height: min(40vw, 72svh);
      top: auto;
      transform: none;
    }
    .jump {
      display: none;
    }
    .example {
      padding-right: 10px;
    }
  }
  @media (min-width: 901px) and (max-width: 1024px) and (max-height: 500px) {
    .opening {
      grid-template-areas: 'role art' 'title art' 'proof art' 'actions art' 'intro reach';
    }
  }
  @media (max-height: 500px) and (min-width: 560px) {
    .opening {
      padding-top: 4px;
      row-gap: 8px;
    }
    .menu nav {
      grid-template-columns: 1fr 1fr;
      column-gap: 24px;
    }
    dialog[open] {
      display: grid;
      height: 94dvh;
      grid-template-columns: minmax(0, 1fr) 122px;
      grid-template-rows: 1fr auto;
      padding-right: env(safe-area-inset-right);
    }
    dialog.expanded {
      height: 100dvh;
    }
    dialog[data-screens] .slide,
    .slide {
      grid-area: 1 / 1 / -1 / 2;
      height: 100%;
    }
    .gallery-head,
    .expanded .gallery-head {
      flex-direction: column;
      padding: 8px 4px;
      gap: 4px;
      justify-content: center;
    }
    .gallery-head strong {
      text-align: center;
      margin: 0;
    }
    .gallery-head .gallery-close {
      padding-inline: 12px;
    }
    .gallery-nav {
      display: grid;
      grid-template-columns: 44px 44px;
      gap: 4px;
      padding-bottom: 8px;
    }
    .gallery-nav span {
      grid-area: 1 / 1 / 2 / -1;
      text-align: center;
    }
  }
  @media (min-width: 560px) and (max-width: 900px) and (max-height: 290px),
    (min-width: 560px) and (max-width: 680px) and (max-height: 320px) {
    .opening {
      grid-template-areas: 'role art' 'title art' 'actions art' 'example example';
    }
    .proof {
      max-width: none;
    }
  }
  @media (max-height: 260px) and (min-width: 560px) {
    .gallery-head strong {
      display: none;
    }
  }
  @media (max-width: 390px) {
    .preferences button svg {
      display: none;
    }
    .primary {
      padding-inline: 18px;
    }
    .resources {
      column-gap: 12px;
    }
  }
  @media (max-width: 360px) {
    .resources .gallery-link:not(.preview) {
      margin-left: 0;
    }
    .gallery-link:not(.preview) svg {
      display: none;
    }
    .resources {
      justify-content: space-between;
      column-gap: 8px;
    }
    footer {
      column-gap: 16px;
    }
  }
  @media (max-height: 660px) and (max-width: 559px) {
    .opening {
      grid-template-areas: 'role role' 'title title' 'example example' 'actions jump' 'art art';
      row-gap: 10px;
      padding-bottom: 16px;
    }
  }
`;
