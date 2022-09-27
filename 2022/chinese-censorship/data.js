const textGraphics = {
  'me-too': {
    html: '<span>#MeToo</span>',
    style: `
      .text-me-too span {
        position: relative;
        display: inline-block;
        margin: 0 auto;
      }
      .text-me-too span::after {
        content: '';
        display: block;
        background: var(--bright);
        position: absolute;
        top: 50%;
        transform: translateY(-50%) scaleX(0);
        width: 100%;
        height: 12px;
        transform-origin: center left;
        transition: transform ease-in 300ms;
      }
      .text-me-too.animating span::after {
        transform: translateY(-50%) scaleX(1);
      }
      @media (min-width: 992px) {
        .text-me-too span::after {
          height: 20px;
        }
      }
    `,
    animate: true,
    arrows: true
  },
  'mi-tu': {
    html: `
      <span>
        #<span class="cc__graphic-char">米</span><span class="cc__graphic-char">兔</span>
      </span>
    `,
    style: `
      .text-mi-tu .cc__graphic-char:first-child::after {
        content: 'mi';
      }
      .text-mi-tu .cc__graphic-char:last-child::after {
        content: 'tu';
      }
    `,
    arrows: true
  },
  'rice-bunny': {
    html: `
      <span>
        #<span class="cc__graphic-char">🍚</span><span class="cc__graphic-char">🐰</span>
      </span>
    `,
    style: `
      .text-rice-bunny .cc__graphic-char:first-child::after {
        content: 'mi';
      }
      .text-rice-bunny .cc__graphic-char:last-child::after {
        content: 'tu';
      }
    `
  },
  'again': {
    html: `
      <span>
        <span class="cc__graphic-char">又</span>
        <span class="cc__graphic-char">双</span>
        <span class="cc__graphic-char">叒</span>
        <span class="cc__graphic-char">叕</span>
      </span>
    `,
    style: `
      .text-again.animating .cc__graphic-char:nth-child(1) {
        animation: first-char 3s ease 2;
      }
      .text-again.animating .cc__graphic-char:nth-child(2) {
        animation: second-char 3s ease 2;
      }
      .text-again.animating .cc__graphic-char:nth-child(3) {
        animation: third-char 3s ease 2;
      }
      .text-again.animating .cc__graphic-char:nth-child(4) {
        animation: fourth-char 3s ease 2;
      }
      .text-again .cc__graphic-char:nth-child(1)::after {
        content: 'yòu';
      }
      .text-again .cc__graphic-char:nth-child(2)::after {
        content: 'shuāng';
      }
      .text-again .cc__graphic-char:nth-child(3)::after {
        content: 'ruò';
      }
      .text-again .cc__graphic-char:nth-child(4)::after {
        content: 'zhuó';
      }
      @keyframes first-char {
        0% { color: var(--bright); }
        24.9% { color: var(--bright); }
        25% { color: var(--black, black); }
        100% { color: var(--black, black); }
      }
      @keyframes second-char {
        0% { color: var(--black, black); }
        24.9% { color: var(--black, black); }
        25% { color: var(--bright); }
        49.9% { color: var(--bright); }
        50% { color: var(--black, black); }
      }
      @keyframes third-char {
        0% { color: var(--black, black); }
        49.9% { color: var(--black, black); }
        50% { color: var(--bright); }
        74.9% { color: var(--bright); }
        75% { color: var(--black, black); }
      }
      @keyframes fourth-char {
        0% { color: var(--black, black); }
        74.9% { color: var(--black, black); }
        75% { color: var(--bright); }
        100% { color: var(--bright); }
      }
    `,
    animate: true
  },
  'again-and-again': {
    html: '<span>又双叒叕</span>',
    style: ''
  },
  'henan': {
    html: `
      <span class="cc__graphic-char"><span class="cc__graphic-char">河</span><span class="cc__graphic-char">南</span></span>
      <svg xmlns="http://www.w3.org/2000/svg" width="16" height="44" viewBox="0 0 16 44" fill="#D231A0"><path d="M7.29289 43.7071C7.68342 44.0976 8.31658 44.0976 8.7071 43.7071L15.0711 37.3431C15.4616 36.9526 15.4616 36.3195 15.0711 35.9289C14.6805 35.5384 14.0474 35.5384 13.6569 35.9289L8 41.5858L2.34314 35.9289C1.95262 35.5384 1.31946 35.5384 0.928931 35.9289C0.538406 36.3195 0.538406 36.9526 0.928931 37.3431L7.29289 43.7071ZM7 -4.37114e-08L7 43L9 43L9 4.37114e-08L7 -4.37114e-08Z"></svg>
      <span class="cc__graphic-char"><span class="cc__graphic-char">荷</span><span class="cc__graphic-char">兰</span></span>
    `,
    style: `
      .cc__graphic.text-henan > span {
        margin: 30px 0 0;
      }
      .cc__graphic.text-henan .cc__graphic-char::after {
        font-size: 1.5rem;
      }
      .text-henan > .cc__graphic-char::after {
        top: -1.5em;
        bottom: auto;
      }
      .text-henan > .cc__graphic-char:first-child::after {
        content: 'Henan province';
      }
      .text-henan span:first-child .cc__graphic-char:first-child::after {
        content: 'hé';
      }
      .text-henan span:first-child .cc__graphic-char:last-child::after {
        content: 'nán';
        color: var(--bright);
      }
      .text-henan > .cc__graphic-char:last-child::after {
        content: 'The Netherlands';
      }
      .text-henan span:last-child .cc__graphic-char:first-child::after {
        content: 'hé';
      }
      .text-henan span:last-child .cc__graphic-char:last-child::after {
        content: 'lán';
        color: var(--bright);
      }
      .text-henan svg {
        transform: rotate(-90deg) translateX(-5px);
        margin: 0 25px;
      }
    `
  },
}
export default textGraphics