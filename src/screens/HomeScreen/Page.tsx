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
  article:first-child {
    grid-column: 1/-1;
    grid-template-columns: 40% 1fr;
    align-items: center;
    gap: var(--film-gap);
  }
  article:first-child .film {
    grid-column: 2;
    grid-row: 1;
  }
  article:first-child .caption {
    grid-column: 1;
    grid-row: 1;
  }
  @media (min-width: 901px) {
    .projects article:not(:first-child) {
      align-self: stretch;
      grid-template-rows: auto 1fr;
    }
    article:not(:first-child) .caption {
      display: flex;
      flex-direction: column;
    }
    article:not(:first-child) .caption > p:last-of-type {
      flex: 1;
    }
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
  @media (max-width: 900px) {
    --gutter: clamp(18px, 5.1vw, 38px);
    --body: 17px;
    --display: min(10.9vw, 62px);
    --space: 60px;
    h1,
    h2,
    h3 {
      letter-spacing: -0.03em;
    }
    h2 {
      font-size: clamp(32px, 8.9vw, 54px);
    }
    header {
      padding-block: 7px;
      min-height: 58px;
      gap: 12px;
      margin-inline: calc(-1 * var(--gutter));
      padding-inline: var(--gutter);
      background: var(--paper);
    }
    header > nav,
    .direct {
      display: none;
    }
    header:has(details[open])::before {
      content: '';
      position: absolute;
      inset: 100% 0 auto;
      height: 100dvh;
      background: rgb(12 13 16 / 32%);
    }
    .signature {
      font-size: 16px;
    }
    .appearance {
      position: static;
      margin-left: auto;
      margin-right: -12px;
    }
    .appearance[open] > div {
      display: flex;
      inset: 100% 0 auto;
      width: auto;
      padding: 8px var(--gutter) 12px;
      gap: 4px;
      border-inline: none;
      border-radius: 0;
      background: var(--paper);
      box-shadow: none;
    }
    .appearance button {
      flex: 1 0 auto;
      justify-content: center;
      gap: 6px;
      width: auto;
      padding: 0 8px;
    }
    .appearance button svg + svg {
      margin-left: 0;
    }
    .menu {
      display: block;
    }
    .menu summary {
      min-width: 76px;
      justify-content: flex-end;
    }
    .menu summary > span {
      display: flex;
      align-items: center;
      gap: 6px;
    }
    .menu[open] summary > span:first-child,
    .menu:not([open]) summary > span:last-child {
      display: none;
    }
    .menu nav {
      position: absolute;
      inset: 100% 0 auto;
      max-height: calc(100dvh - 58px);
      overflow-y: auto;
      overscroll-behavior: contain;
      padding: 0 var(--gutter) 12px;
      box-shadow: 0 12px 18px -14px rgb(0 0 0 / 22%);
      background: var(--paper);
      flex-direction: column;
      align-items: stretch;
      border-bottom: 1px solid var(--line);
    }
    .menu nav a {
      border-top: 1px solid var(--line);
      min-height: 48px;
    }
    .opening {
      grid-template-columns: 100%;
      grid-template-areas: 'role' 'title' 'proof' 'actions' 'art' 'intro' 'reach';
      padding-block: 16px 30px;
      row-gap: 12px;
      min-height: 0;
    }
    .sculpture {
      grid-area: art;
      position: relative;
      top: auto;
      transform: none;
      width: 100%;
      height: clamp(192px, min(70vw, 34svh), 362px);
    }
    .proof {
      max-width: 48ch;
      line-height: 1.35;
    }
    .reach {
      line-height: 1.36;
    }
    .intro {
      line-height: 1.4;
    }
    .email-action {
      font-size: 16px;
      margin-block: 3px;
    }
    .primary {
      min-height: 48px;
      padding: 10px 20px;
      gap: 9px;
    }
    .links {
      display: grid;
      grid-template-columns: 1fr;
      padding-block: 12px;
    }
    .links a {
      justify-content: space-between;
    }
    .projects {
      grid-template-columns: minmax(0, 1fr);
      gap: 30px;
    }
    article,
    article:first-child {
      grid-template-columns: minmax(0, 1fr);
      gap: 16px;
      width: 100%;
      margin: auto;
    }
    article:first-child .film,
    article:first-child .caption {
      grid-area: auto;
    }
    article + article {
      padding-top: 32px;
      border-top: 1px solid var(--line);
    }
    .film {
      width: calc(100% + 2 * var(--gutter));
      max-width: 510px;
      justify-self: center;
    }
    .caption {
      max-width: none;
    }
    .row,
    .security,
    .get-in-touch {
      grid-template-columns: 1fr;
      gap: 14px;
    }
    .row {
      padding-block: 24px;
    }
    .security,
    .get-in-touch {
      gap: 30px;
    }
    .email {
      margin-top: 10px;
    }
    .email a {
      font-size: clamp(18px, 5.5vw, 30px);
    }
    .resources {
      gap: 0 18px;
    }
    .email span {
      min-height: 1.44em;
      color: var(--accent);
    }
    .local-time {
      margin-top: 0;
    }
    footer {
      padding-block: 30px;
      gap: 8px 20px;
    }
    footer p {
      width: 100%;
    }
    footer a:last-child {
      margin-left: auto;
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
      scroll-margin-top: 26px;
    }
  }
  @media (min-width: 681px) and (max-width: 900px) {
    .links {
      display: flex;
    }
    article,
    article:first-child {
      grid-template-columns: minmax(0, 42%) 1fr;
      align-items: center;
      gap: 3vw;
    }
    .film {
      width: 100%;
    }
  }
  @media (max-width: 680px) {
    .profile,
    .other dl {
      grid-template-columns: 1fr;
      gap: 24px;
    }
    .profile figure {
      max-width: 400px;
    }
    .profile figcaption {
      margin-top: 10px;
    }
    .other h3 {
      margin-bottom: 26px;
    }
    .resources {
      column-gap: 14px;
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
  @media (min-width: 681px) and (max-width: 900px),
    (min-width: 560px) and (max-width: 1024px) and (max-height: 500px) {
    --display: min(6.3vw, 15svh, 54px);
    .opening {
      grid-template-columns: 55% 45%;
      grid-template-areas: 'role art' 'title art' 'proof art' 'actions art' 'intro reach';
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
    .intro,
    .reach {
      align-self: start;
      margin-top: 12px;
    }
    .intro {
      padding-right: 4vw;
    }
  }
  @media (max-height: 500px) and (min-width: 560px) {
    .opening {
      padding-top: 4px;
      row-gap: 8px;
    }
    .menu nav {
      display: grid;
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
  @media (min-width: 560px) and (max-width: 1024px) and (max-height: 290px),
    (min-width: 560px) and (max-width: 680px) and (max-height: 320px) {
    .opening {
      grid-template-areas: 'role art' 'title art' 'actions art' 'proof proof' 'intro reach';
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
  @media (max-width: 430px) {
    .appearance button svg:first-child {
      display: none;
    }
  }
  @media (max-width: 370px) {
    .menu summary {
      min-width: 44px;
      font-size: 20px;
      justify-content: center;
    }
    .menu summary > span > span {
      position: absolute;
      clip-path: inset(50%);
      width: 1px;
      height: 1px;
      overflow: hidden;
    }
    header {
      gap: 4px;
    }
    .appearance {
      margin-right: -4px;
    }
    .primary {
      padding-inline: 13px;
    }
  }
`;
