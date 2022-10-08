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
        transform: translate3d(0, -50%, 0) scale3d(0, 1, 1);
        width: 100%;
        height: 12px;
        transform-origin: center left;
        transition: transform ease-in 300ms;
      }
      .text-me-too.animating span::after {
        transform: translate3d(0, -50%, 0) scale3d(1, 1, 1);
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
        #<span class="cc-graphic__char">米</span><span class="cc-graphic__char">兔</span>
      </span>
    `,
    style: `
      .text-mi-tu .cc-graphic__char:first-child::after {
        content: 'mí';
      }
      .text-mi-tu .cc-graphic__char:last-child::after {
        content: 'tù';
      }
    `,
    arrows: true
  },
  'rice-bunny': {
    html: `
      <span>
        #<span class="cc-graphic__char">🍚</span><span class="cc-graphic__char">🐰</span>
      </span>
    `,
    style: `
      .text-rice-bunny .cc-graphic__char:first-child::after {
        content: 'mí';
      }
      .text-rice-bunny .cc-graphic__char:last-child::after {
        content: 'tù';
      }
    `
  },
  'again': {
    html: `
      <svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" version="1.1" viewBox="0 0 589 134" xml:space="preserve"><g><path xmlns="http://www.w3.org/2000/svg" d="M35.2,23l-10.8,3.3c18.3,53.9,51.3,91.7,107.2,107c1.7-3.2,5.2-8.1,7.8-10.7C85.2,109.3,51.4,72.6,35.2,23z M9.1,10v11.1  h105.6V10H9.1z M110.9,10v2.4C95.1,72.9,51.5,107.3,0.2,122.9c2.5,2.4,6.3,7.7,7.5,10.7C60,116.5,105.2,79.2,123.2,13.3l-8.1-3.9  l-2,0.6H110.9z"/></g><g><rect x="154.6" y="6.7" width="51.1" height="10.8"/><path d="M201.6,6.7v2.7c-5.7,54.3-25.2,95.5-51.4,114.6c2.8,1.9,6.4,6.3,8.2,9c28-22.5,47.8-63.4,54.1-124.8l-7.1-2.1l-2.1,0.6   H201.6z"/><path d="M155.8,39.5c19.2,22.8,40.8,54.3,49.8,73.8l9.4-7.7c-9.4-19.5-31.5-49.9-50.7-72.6L155.8,39.5z"/></g><g><rect x="218.9" y="6.7" width="56.4" height="10.8"/><path d="M271.6,6.7v2.5c-7.2,58.7-32.9,97.2-66.5,114c2.7,2.2,6,6.8,7.5,9.6c36-20,62.1-58.8,70.2-124.6l-7.4-2.1l-2,0.6H271.6z"/><path d="M233.2,15.9l-10.6,1.6c8.2,54,23.7,95.4,58.5,115.9c1.8-3.1,5.4-7.3,8.1-9.6C255.9,106,240.2,65.7,233.2,15.9z"/></g><g><rect x="318.1" y="3" width="90.9" height="9.6"/><path d="M405,3v1.7c-16.2,25.8-57.2,39.9-96.9,45.1c2,2.5,4.1,6.8,5.1,9.6c42-6.6,84.3-21.6,103.6-52.5l-7.5-4.5L407.4,3H405z"/><path d="M339.5,11.2l-9.9,4.7c20,23.9,56.4,37.8,96.9,43.1c1.4-3,4.4-7.7,6.6-10.2C393.4,44.5,356.6,32,339.5,11.2z"/></g><g><rect x="306.7" y="63.9" width="49" height="9.7"/><path d="M352.6,63.9v1.8c-7.2,28.9-28.2,49.6-51.8,58.2c2.2,2.2,4.9,6.6,6.3,9.3c25.6-10.6,47.6-32.5,56.4-67.2l-6.9-2.6l-1.9,0.5   H352.6z"/><path d="M321.7,73.9l-9.5,2.7c8.5,24.3,24.8,44.2,46.5,53.7c1.5-2.9,4.8-7.1,7.2-9.2C345.2,113.5,329.2,95.2,321.7,73.9z"/></g><g><rect x="371.6" y="63.9" width="50.9" height="9.7"/><path d="M421,63.9v1.8c-7.8,30.3-30.8,50.2-56.7,58.2c2.1,2.2,5,6.8,6.3,9.5c28.2-10.1,52-31.2,61.4-67.2l-6.9-2.7l-2.1,0.5H421z"/><path d="M386,73.9l-9.6,2.7c10.3,27,30,47.5,56.7,56.7c1.6-2.9,4.8-7.2,7.2-9.5C414.9,116.2,395.4,97.5,386,73.9z"/></g><g><rect x="458.5" y="1" width="47.2" height="9.8"/><path d="M503.2,1v1.8C496,27.6,476,45.6,454.6,53.1c2.1,1.9,4.8,5.8,6.1,8.2c23.5-9.3,44.5-27.9,53.1-58l-6.7-2.7l-2,0.5H503.2z"/><path d="M461.8,22.5c16.7,8.5,35.7,22.3,44.4,32.7l7.3-7.5c-9.1-10.5-28.6-23.7-45-32L461.8,22.5z"/></g><g><rect x="456.7" y="63.9" width="49" height="9.7"/><path d="M502.3,63.9v1.9c-7.2,29-28,50.1-51,58.8c2.2,2.1,5.1,6,6.5,8.5c25-10.8,46.8-32.7,55.5-67.2l-6.9-2.6l-2.1,0.5H502.3z"/><path d="M459,85.9c17.8,9.4,38.1,24.6,47.4,35.8l7.6-7.5c-9.9-11.4-30.5-25.8-48-34.9L459,85.9z"/></g><g><rect x="521.5" y="1" width="50.5" height="9.8"/><path d="M569.2,1v1.8c-7.7,24.6-29.2,42.5-51.6,50c2.2,2.1,4.8,5.9,6.2,8.2c24.6-9.1,47-27.8,56.2-57.8l-6.8-2.7l-2,0.5H569.2z"/><path d="M524.5,22.1c18.5,9,39.9,23.6,49.7,34.8l7.3-7.8c-10.5-11.2-32-25.2-50.2-33.9L524.5,22.1z"/></g><g><rect x="520.3" y="63.9" width="50.9" height="9.7"/><path d="M568.9,63.9v1.8c-8,30.8-31.7,50.7-57.9,58.8c2.2,2.1,5.1,6,6.3,8.7c28.5-10,53.1-30.7,62.7-67l-6.9-2.7l-2.1,0.5H568.9z"/><path d="M534.8,73.9l-9.6,2.7c10.5,26.8,30,47.4,56.5,56.5c1.7-2.7,4.8-7,7.2-9.3C563.5,116.2,544,97.5,534.8,73.9z"/></g></svg>
      <div class="cc-graphic__phonetics"><span class="cc-graphic__phonetic">yòu</span><span class="cc-graphic__phonetic">shuāng</span><span class="cc-graphic__phonetic">ruò</span><span class="cc-graphic__phonetic">zhuó</span></div>
    `,
    style: `
      .text-again.cc-graphic svg {
        margin-bottom: 10px;
      }
      .text-again.cc-graphic .cc-graphic__phonetics {
        display: flex;
        justify-content: space-between;
      }
      .text-again.cc-graphic .cc-graphic__phonetic {
        font-size: 1.5rem;
        width: 20vw;
      }
      @media (min-width: 790px) {
        .text-again.cc-graphic .cc-graphic__phonetic {
          width: 16rem;
        }
      }
      .text-again.animating g:nth-child(1) {
        animation: first-char 3s ease infinite;
      }
      .text-again.animating g:nth-child(2) {
        animation: second-char 3s ease infinite;
      }
      .text-again.animating g:nth-child(3) {
        animation: third-char 3s ease infinite;
      }
      .text-again.animating g:nth-child(4) {
        animation: fourth-char 3s ease infinite;
      }
      .text-again.animating g:nth-child(5) {
        animation: fifth-char 3s ease infinite;
      }
      .text-again.animating g:nth-child(6) {
        animation: sixth-char 3s ease infinite;
      }
      .text-again.animating g:nth-child(7) {
        animation: seventh-char 3s ease infinite;
      }
      .text-again.animating g:nth-child(8) {
        animation: eighth-char 3s ease infinite;
      }
      .text-again.animating g:nth-child(9) {
        animation: ninth-char 3s ease infinite;
      }
      .text-again.animating g:nth-child(10) {
        animation: tenth-char 3s ease infinite;
      }
      @keyframes first-char {
        0% { fill: var(--bright); }
        9.9% { fill: var(--bright); }
        10% { fill: var(--black, black); }
        100% { fill: var(--black, black); }
      }
      @keyframes second-char {
        0% { fill: var(--black, black); }
        9.9% { fill: var(--black, black); }
        10% { fill: var(--bright); }
        19.9% { fill: var(--bright); }
        50% { fill: var(--black, black); }
      }
      @keyframes third-char {
        0% { fill: var(--black, black); }
        19.9% { fill: var(--black, black); }
        20% { fill: var(--bright); }
        29.9% { fill: var(--bright); }
        30% { fill: var(--black, black); }
      }
      @keyframes fourth-char {
        0% { fill: var(--black, black); }
        29.9% { fill: var(--black, black); }
        30% { fill: var(--bright); }
        39.9% { fill: var(--bright); }
        40% { fill: var(--black, black); }
      }
      @keyframes fifth-char {
        0% { fill: var(--black, black); }
        39.9% { fill: var(--black, black); }
        40% { fill: var(--bright); }
        49.9% { fill: var(--bright); }
        50% { fill: var(--black, black); }
      }
      @keyframes sixth-char {
        0% { fill: var(--black, black); }
        49.9% { fill: var(--black, black); }
        50% { fill: var(--bright); }
        59.9% { fill: var(--bright); }
        60% { fill: var(--black, black); }
      }
      @keyframes seventh-char {
        0% { fill: var(--black, black); }
        59.9% { fill: var(--black, black); }
        60% { fill: var(--bright); }
        69.9% { fill: var(--bright); }
        70% { fill: var(--black, black); }
      }
      @keyframes eighth-char {
        0% { fill: var(--black, black); }
        69.9% { fill: var(--black, black); }
        70% { fill: var(--bright); }
        79.9% { fill: var(--bright); }
        80% { fill: var(--black, black); }
      }
      @keyframes ninth-char {
        0% { fill: var(--black, black); }
        79.9% { fill: var(--black, black); }
        80% { fill: var(--bright); }
        89.9% { fill: var(--bright); }
        90% { fill: var(--black, black); }
      }
      @keyframes tenth-char {
        0% { fill: var(--black, black); }
        89.9% { fill: var(--black, black); }
        90% { fill: var(--bright); }
        99.9% { fill: var(--bright); }
        100% { fill: var(--black, black); }
      }
    `,
    animate: true
  },
  'again-and-again': {
    html: `
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 236" fill="none"><path d="M86.2 67.05L75.4 70.35C93.7 124.2 126.7 162 182.65 177.3C184.3 174.15 187.9 169.2 190.45 166.65C136.15 153.3 102.4 116.55 86.2 67.05ZM60.1 54.0001V65.1001H165.7V54.0001H60.1ZM161.95 54.0001V56.4C146.05 116.85 102.55 151.35 51.25 166.95C53.8 169.35 57.55 174.6 58.75 177.6C110.95 160.5 156.25 123.15 174.25 57.3L166.15 53.4001L164.2 54.0001H161.95Z" fill="black"/><path d="M269.95 50.7001V61.5H326.35V50.7001H269.95ZM322.6 50.7001V53.25C315.4 111.9 289.75 150.45 256.15 167.25C258.85 169.5 262.15 174 263.65 176.85C299.65 156.9 325.75 118.05 333.85 52.2L326.5 50.1L324.55 50.7001H322.6ZM284.2 59.85L273.55 61.5C281.8 115.5 297.25 156.9 332.05 177.45C333.85 174.3 337.45 170.1 340.15 167.85C306.85 150 291.25 109.65 284.2 59.85ZM205.6 50.7001V61.5H256.75V50.7001H205.6ZM252.55 50.7001V53.4001C246.85 107.7 227.35 148.95 201.1 168C203.95 169.95 207.55 174.3 209.35 177C237.4 154.5 257.2 113.55 263.5 52.2L256.45 50.1L254.35 50.7001H252.55ZM206.8 83.55C226 106.35 247.6 137.85 256.6 157.35L266.05 149.7C256.6 130.2 234.55 99.7501 215.35 77.1001L206.8 83.55Z" fill="black"/><path d="M357.7 107.85V117.6H406.75V107.85H357.7ZM403.6 107.85V109.65C396.4 138.6 375.4 159.3 351.85 167.85C354.1 170.1 356.8 174.45 358.15 177.15C383.8 166.5 405.7 144.6 414.55 109.95L407.65 107.4L405.7 107.85H403.6ZM422.65 107.85V117.6H473.5V107.85H422.65ZM472 107.85V109.65C464.2 139.95 441.25 159.9 415.3 167.85C417.4 170.1 420.25 174.6 421.6 177.3C449.8 167.25 473.65 146.1 482.95 110.1L476.05 107.4L473.95 107.85H472ZM437.05 117.9L427.45 120.6C437.8 147.6 457.45 168.15 484.15 177.3C485.8 174.45 488.95 170.1 491.35 167.85C465.85 160.2 446.35 141.45 437.05 117.9ZM372.7 117.9L363.25 120.6C371.8 144.9 388 164.85 409.75 174.3C411.25 171.45 414.55 167.25 416.95 165.15C396.25 157.5 380.2 139.2 372.7 117.9ZM369.1 46.95V56.55H460V46.95H369.1ZM455.95 46.95V48.6001C439.75 74.4001 398.8 88.5 359.05 93.75C361 96.3 363.1 100.5 364.15 103.35C406.15 96.7501 448.45 81.7501 467.8 50.85L460.3 46.3501L458.35 46.95H455.95ZM390.55 55.2L380.65 59.85C400.6 83.7 437.05 97.65 477.55 102.9C478.9 99.9001 481.9 95.25 484.15 92.7001C444.4 88.5 407.65 76.05 390.55 55.2Z" fill="black"/><path d="M509.5 45.0001V54.75H556.75V45.0001H509.5ZM554.2 45.0001V46.8C547 71.55 527.05 89.5501 505.6 97.0501C507.7 99 510.4 102.9 511.75 105.3C535.3 96.0001 556.3 77.4 564.85 47.25L558.1 44.55L556.15 45.0001H554.2ZM512.8 66.4501C529.45 75 548.5 88.8001 557.2 99.1501L564.55 91.6501C555.4 81.1501 535.9 67.9501 519.55 59.7001L512.8 66.4501ZM572.5 45.0001V54.75H623.05V45.0001H572.5ZM620.2 45.0001V46.8C612.55 71.4001 590.95 89.2501 568.6 96.7501C570.85 98.8501 573.4 102.6 574.75 105C599.35 95.8501 621.7 77.25 631 47.25L624.25 44.55L622.3 45.0001H620.2ZM507.7 107.85V117.6H556.75V107.85H507.7ZM553.3 107.85V109.8C546.1 138.75 525.25 159.9 502.3 168.6C504.55 170.7 507.4 174.6 508.75 177.15C533.8 166.35 555.55 144.45 564.25 109.95L557.35 107.4L555.25 107.85H553.3ZM509.95 129.9C527.8 139.35 548.05 154.5 557.35 165.75L565 158.25C555.1 146.85 534.55 132.45 517 123.3L509.95 129.9ZM571.3 107.85V117.6H622.15V107.85H571.3ZM619.9 107.85V109.65C611.95 140.4 588.25 160.35 562 168.45C564.25 170.55 567.1 174.45 568.3 177.15C596.8 167.1 621.4 146.4 631 110.1L624.1 107.4L622 107.85H619.9ZM575.5 66.15C593.95 75.15 615.4 89.7 625.15 100.95L632.5 93.15C622 81.9 600.55 67.9501 582.25 59.25L575.5 66.15ZM585.85 117.9L576.25 120.6C586.75 147.45 606.25 168 632.8 177.15C634.45 174.45 637.6 170.1 640 167.85C614.5 160.2 595 141.45 585.85 117.9Z" fill="black"/><path d="M51.0607 121.061C51.6464 120.475 51.6464 119.525 51.0607 118.939L41.5147 109.393C40.9289 108.808 39.9792 108.808 39.3934 109.393C38.8076 109.979 38.8076 110.929 39.3934 111.515L47.8787 120L39.3934 128.485C38.8076 129.071 38.8076 130.021 39.3934 130.607C39.9792 131.192 40.9289 131.192 41.5147 130.607L51.0607 121.061ZM0 121.5H50V118.5H0V121.5Z" fill="#D231A0"/><path d="M229.061 32.0607C228.475 32.6464 227.525 32.6464 226.939 32.0607L217.393 22.5147C216.808 21.9289 216.808 20.9792 217.393 20.3934C217.979 19.8076 218.929 19.8076 219.515 20.3934L228 28.8787L236.485 20.3934C237.071 19.8076 238.021 19.8076 238.607 20.3934C239.192 20.9792 239.192 21.9289 238.607 22.5147L229.061 32.0607ZM229.5 6L229.5 31L226.5 31L226.5 6L229.5 6Z" fill="#D231A0"/><path d="M302.061 32.0607C301.475 32.6464 300.525 32.6464 299.939 32.0607L290.393 22.5147C289.808 21.9289 289.808 20.9792 290.393 20.3934C290.979 19.8076 291.929 19.8076 292.515 20.3934L301 28.8787L309.485 20.3934C310.071 19.8076 311.021 19.8076 311.607 20.3934C312.192 20.9792 312.192 21.9289 311.607 22.5147L302.061 32.0607ZM302.5 6L302.5 31L299.5 31L299.5 6L302.5 6Z" fill="#D231A0"/><path d="M383.061 209.939C382.475 209.354 381.525 209.354 380.939 209.939L371.393 219.485C370.808 220.071 370.808 221.021 371.393 221.607C371.979 222.192 372.929 222.192 373.515 221.607L382 213.121L390.485 221.607C391.071 222.192 392.021 222.192 392.607 221.607C393.192 221.021 393.192 220.071 392.607 219.485L383.061 209.939ZM383.5 236L383.5 211L380.5 211L380.5 236L383.5 236Z" fill="#D231A0"/><path d="M456.061 209.939C455.475 209.354 454.525 209.354 453.939 209.939L444.393 219.485C443.808 220.071 443.808 221.021 444.393 221.607C444.979 222.192 445.929 222.192 446.515 221.607L455 213.121L463.485 221.607C464.071 222.192 465.021 222.192 465.607 221.607C466.192 221.021 466.192 220.071 465.607 219.485L456.061 209.939ZM456.5 236L456.5 211L453.5 211L453.5 236L456.5 236Z" fill="#D231A0"/><path d="M536.061 209.939C535.475 209.354 534.525 209.354 533.939 209.939L524.393 219.485C523.808 220.071 523.808 221.021 524.393 221.607C524.979 222.192 525.929 222.192 526.515 221.607L535 213.121L543.485 221.607C544.071 222.192 545.021 222.192 545.607 221.607C546.192 221.021 546.192 220.071 545.607 219.485L536.061 209.939ZM536.5 236L536.5 211L533.5 211L533.5 236L536.5 236Z" fill="#D231A0"/><path d="M608.061 209.939C607.475 209.354 606.525 209.354 605.939 209.939L596.393 219.485C595.808 220.071 595.808 221.021 596.393 221.607C596.979 222.192 597.929 222.192 598.515 221.607L607 213.121L615.485 221.607C616.071 222.192 617.021 222.192 617.607 221.607C618.192 221.021 618.192 220.071 617.607 219.485L608.061 209.939ZM608.5 236L608.5 211L605.5 211L605.5 236L608.5 236Z" fill="#D231A0"/><path d="M605.939 26.0607C606.525 26.6464 607.475 26.6464 608.061 26.0607L617.607 16.5147C618.192 15.9289 618.192 14.9792 617.607 14.3934C617.021 13.8076 616.071 13.8076 615.485 14.3934L607 22.8787L598.515 14.3934C597.929 13.8076 596.979 13.8076 596.393 14.3934C595.808 14.9792 595.808 15.9289 596.393 16.5147L605.939 26.0607ZM605.5 -6.55671e-08L605.5 25L608.5 25L608.5 6.55671e-08L605.5 -6.55671e-08Z" fill="#D231A0"/><path d="M533.939 26.0607C534.525 26.6464 535.475 26.6464 536.061 26.0607L545.607 16.5147C546.192 15.9289 546.192 14.9792 545.607 14.3934C545.021 13.8076 544.071 13.8076 543.485 14.3934L535 22.8787L526.515 14.3934C525.929 13.8076 524.979 13.8076 524.393 14.3934C523.808 14.9792 523.808 15.9289 524.393 16.5147L533.939 26.0607ZM533.5 -6.55671e-08L533.5 25L536.5 25L536.5 6.55671e-08L533.5 -6.55671e-08Z" fill="#D231A0"/><path d="M420.939 26.0607C421.525 26.6464 422.475 26.6464 423.061 26.0607L432.607 16.5147C433.192 15.9289 433.192 14.9792 432.607 14.3934C432.021 13.8076 431.071 13.8076 430.485 14.3934L422 22.8787L413.515 14.3934C412.929 13.8076 411.979 13.8076 411.393 14.3934C410.808 14.9792 410.808 15.9289 411.393 16.5147L420.939 26.0607ZM420.5 -6.55671e-08L420.5 25L423.5 25L423.5 6.55671e-08L420.5 -6.55671e-08Z" fill="#D231A0"/><line x1="59" y1="196" x2="184" y2="196" stroke="#D231A0" stroke-width="2" stroke-dasharray="4 4"/><line x1="209" y1="196" x2="334" y2="196" stroke="#D231A0" stroke-width="2" stroke-dasharray="4 4"/><line x1="359" y1="196" x2="484" y2="196" stroke="#D231A0" stroke-width="2" stroke-dasharray="4 4"/><line x1="509" y1="196" x2="634" y2="196" stroke="#D231A0" stroke-width="2" stroke-dasharray="4 4"/></svg>
    `,
    style: ''
  },
  'henan': {
    html: `
      <span class="cc-graphic__char"><span class="cc-graphic__char">河</span><span class="cc-graphic__char">南</span></span>
      <svg class="cc-graphic__arrow" xmlns="http://www.w3.org/2000/svg" width="16" height="44" viewBox="0 0 16 44" fill="#D231A0"><path d="M7.29289 43.7071C7.68342 44.0976 8.31658 44.0976 8.7071 43.7071L15.0711 37.3431C15.4616 36.9526 15.4616 36.3195 15.0711 35.9289C14.6805 35.5384 14.0474 35.5384 13.6569 35.9289L8 41.5858L2.34314 35.9289C1.95262 35.5384 1.31946 35.5384 0.928931 35.9289C0.538406 36.3195 0.538406 36.9526 0.928931 37.3431L7.29289 43.7071ZM7 -4.37114e-08L7 43L9 43L9 4.37114e-08L7 -4.37114e-08Z"></svg>
      <span class="cc-graphic__char"><span class="cc-graphic__char">荷</span><span class="cc-graphic__char">兰</span></span>
    `,
    style: `
      .cc__graphic.text-henan > span {
        margin: 30px 0 0;
      }
      .text-henan > .cc-graphic__char::after {
        top: -2.5em;
        bottom: auto;
      }
      .text-henan > .cc-graphic__char:first-child::after {
        content: 'Henan province';
      }
      .text-henan span:first-child .cc-graphic__char:first-child::after {
        content: 'hé';
      }
      .text-henan span:first-child .cc-graphic__char:last-child::after {
        content: 'nán';
        color: var(--bright);
      }
      .text-henan > .cc-graphic__char:last-child::after {
        content: 'The Netherlands';
      }
      .text-henan span:last-child .cc-graphic__char:first-child::after {
        content: 'hé';
      }
      .text-henan span:last-child .cc-graphic__char:last-child::after {
        content: 'lán';
        color: var(--bright);
      }
      .text-henan .cc-graphic__arrow {
        transform: rotate(-90deg);
        margin: auto 25px;
      }
      @media (max-width: 400px) {
        .cc__graphic.text-henan {
          max-width: 100%;
        }
        .cc__graphic.text-henan > .cc-graphic__char > .cc-graphic__char {
          font-size: 5rem;
        }
        .text-henan .cc-graphic__arrow {
          transform: rotate(-90deg) translateX(-8px);
        }
      }
      @media (min-width: 992px) {
        .text-henan .cc-graphic__arrow {
          transform: rotate(-90deg) translateX(15px);
        }
      }
    `
  },
  'seafood': {
    html: `
      <span class="cc-graphic__char"><span class="cc-graphic__char">和</span><span class="cc-graphic__char">谐</span></span>
      <svg class="cc-graphic__arrow" xmlns="http://www.w3.org/2000/svg" width="16" height="44" viewBox="0 0 16 44" fill="#D231A0"><path d="M7.29289 43.7071C7.68342 44.0976 8.31658 44.0976 8.7071 43.7071L15.0711 37.3431C15.4616 36.9526 15.4616 36.3195 15.0711 35.9289C14.6805 35.5384 14.0474 35.5384 13.6569 35.9289L8 41.5858L2.34314 35.9289C1.95262 35.5384 1.31946 35.5384 0.928931 35.9289C0.538406 36.3195 0.538406 36.9526 0.928931 37.3431L7.29289 43.7071ZM7 -4.37114e-08L7 43L9 43L9 4.37114e-08L7 -4.37114e-08Z"></svg>
      <span class="cc-graphic__char"><span class="cc-graphic__char">河</span><span class="cc-graphic__char">蟹</span></span>
    `,
    style: `
      .cc-graphic.text-seafood > span {
        margin: 15px 0 0;
      }
      .text-seafood > .cc-graphic__char::after {
        top: -1.5em;
        bottom: auto;
      }
      .text-seafood > .cc-graphic__char:first-child::after {
        content: 'harmony';
      }
      .text-seafood span:first-child .cc-graphic__char:first-child::after {
        content: 'hé';
      }
      .text-seafood span:first-child .cc-graphic__char:last-child::after {
        content: 'xié';
      }
      .text-seafood > .cc-graphic__char:last-child::after {
        content: 'river crab';
      }
      .text-seafood span:last-child .cc-graphic__char:first-child::after {
        content: 'hé';
      }
      .text-seafood span:last-child .cc-graphic__char:last-child::after {
        content: 'xiè';
      }
      .text-seafood .cc-graphic__arrow {
        transform: rotate(-90deg) translateX(-5px);
        margin: 0 25px;
      }
    `
  },
  'governrot': {
    html: `
      <span class="cc-graphic__char"><span class="cc-graphic__char">政</span><span class="cc-graphic__char">府</span></span>
      <svg class="cc-graphic__arrow" xmlns="http://www.w3.org/2000/svg" width="16" height="44" viewBox="0 0 16 44" fill="#D231A0"><path d="M7.29289 43.7071C7.68342 44.0976 8.31658 44.0976 8.7071 43.7071L15.0711 37.3431C15.4616 36.9526 15.4616 36.3195 15.0711 35.9289C14.6805 35.5384 14.0474 35.5384 13.6569 35.9289L8 41.5858L2.34314 35.9289C1.95262 35.5384 1.31946 35.5384 0.928931 35.9289C0.538406 36.3195 0.538406 36.9526 0.928931 37.3431L7.29289 43.7071ZM7 -4.37114e-08L7 43L9 43L9 4.37114e-08L7 -4.37114e-08Z"></svg>
      <span class="cc-graphic__char"><span class="cc-graphic__char">正</span><span class="cc-graphic__char">腐</span></span>
    `,
    style: `
      .cc-graphic.text-governrot > span {
        margin: 15px 0 0;
      }
      .text-governrot > .cc-graphic__char::after {
        top: -1.5em;
        bottom: auto;
      }
      .text-governrot > .cc-graphic__char:first-child::after {
        content: 'government';
      }
      .text-governrot span:first-child .cc-graphic__char:first-child::after {
        content: 'zhèng';
      }
      .text-governrot span:first-child .cc-graphic__char:last-child::after {
        content: 'fǔ';
      }
      .text-governrot > .cc-graphic__char:last-child::after {
        content: 'rotten';
      }
      .text-governrot span:last-child .cc-graphic__char:first-child::after {
        content: 'zhèng';
      }
      .text-governrot span:last-child .cc-graphic__char:last-child::after {
        content: 'fǔ';
      }
      .text-governrot .cc-graphic__arrow {
        transform: rotate(-90deg) translateX(-5px);
        margin: 0 25px;
      }
    `
  },
  'demolish': {
    html: `
      <span class="cc-graphic__char"><span class="cc-graphic__char">拆</span><span class="cc-graphic__char">哪</span></span>
    `,
    style: `
      .cc-graphic.text-demolish > span {
        margin: 15px 0 0;
      }
      .text-demolish > .cc-graphic__char::after {
        content: 'demolish it';
        top: -1.5em;
        bottom: auto;
      }
      .text-demolish .cc-graphic__char .cc-graphic__char:first-child::after {
        content: 'chāi';
      }
      .text-demolish .cc-graphic__char .cc-graphic__char:last-child::after {
        content: 'nǎ';
      }
    `
  },
  'valley-dove': {
    html: `
      <span class="cc-graphic__char"><span class="cc-graphic__char">谷</span><span class="cc-graphic__char">鸽</span></span>
    `,
    style: `
      .cc-graphic.text-valley-dove > span {
        margin: 15px 0 0;
      }
      .text-valley-dove > .cc-graphic__char::after {
        content: 'valley dove';
        top: -1.5em;
        bottom: auto;
      }
      .text-valley-dove .cc-graphic__char .cc-graphic__char:first-child::after {
        content: 'gǔ';
      }
      .text-valley-dove .cc-graphic__char .cc-graphic__char:last-child::after {
        content: 'gē';
      }
    `
  },
  'sitting': {
    html: `
      <svg class="cc-graphic__svg" viewBox="0 0 140 138" fill="none" xmlns="http://www.w3.org/2000/svg"><g clip-path="url(#clip0_253_345)"><path d="M86.5 32.4H75.6V128.8H86.5V32.4Z" fill="black"/><path d="M129.4 91.8H34.2V101.7H129.4V91.8Z" fill="black"/><path d="M138.8 124.2H24.5V134.1H138.8V124.2Z" fill="black"/><path d="M48.8 34.9C45.9 54 38.9 69.3 26 78.9C28.4 80.4 32.9 83.7 34.5 85.5C47.7 74.5 55.8 57.9 59.3 36L48.8 34.9Z" fill="#D231A0"/><path d="M45 58.6C52.7 65.5 62 75.2 66.5 81.2L73.3 73.9001C68.8 68.1001 59.2 58.8 51.5 52.3L45 58.6Z" fill="#D231A0"/><path d="M109.1 34.9C106.3 53.2 98.9 67.6 86.2 76.6C88.6 78.2 92.8 81.7 94.3 83.5C107.4 73 116 57.1 119.4 36.1L109.1 34.9Z" fill="#D231A0"/><path d="M104.3 58.3C113.9 66.2 126.1 77.5 132.1 84.5L139.2 76.8C133 70 120.6 59.3 111.1 51.6L104.3 58.3Z" fill="#D231A0"/><path d="M81.1 0H69.5V23.1H81.1V0Z" fill="black"/><path d="M138.3 15.7H18.6V26.3H138.3V15.7Z" fill="black"/><path d="M12.8 15.7V57.4C12.8 79.2 11.7 109.6 0 131.2C2.7 132.4 7.5 135.4 9.6 137.5C21.8 114.6 23.7 80.4999 23.7 57.5999V15.7H12.8Z" fill="black"/></g><defs><clipPath id="clip0_253_345"><rect width="139.1" height="137.5" fill="white"/></clipPath></defs></svg>
      <svg class="cc-graphic__arrow" xmlns="http://www.w3.org/2000/svg" width="16" height="44" viewBox="0 0 16 44" fill="#D231A0"><path d="M7.29289 43.7071C7.68342 44.0976 8.31658 44.0976 8.7071 43.7071L15.0711 37.3431C15.4616 36.9526 15.4616 36.3195 15.0711 35.9289C14.6805 35.5384 14.0474 35.5384 13.6569 35.9289L8 41.5858L2.34314 35.9289C1.95262 35.5384 1.31946 35.5384 0.928931 35.9289C0.538406 36.3195 0.538406 36.9526 0.928931 37.3431L7.29289 43.7071ZM7 -4.37114e-08L7 43L9 43L9 4.37114e-08L7 -4.37114e-08Z"></svg>
      <svg class="cc-graphic__svg" viewBox="0 0 139 138" fill="none" xmlns="http://www.w3.org/2000/svg"><g clip-path="url(#clip0_253_332)"><path d="M86.5 32.4H75.6V128.8H86.5V32.4Z" fill="black"/><path d="M129.4 71.7H34.2V81.6H129.4V71.7Z" fill="black"/><path d="M138.8 124.2H24.5V134.1H138.8V124.2Z" fill="black"/><path d="M51.1 31.5C48.9 45.6 43.7 56.9 34.2 64C36 65.1 39.3 67.5 40.5 68.9C50.3 60.8 56.2 48.5 58.8 32.3L51.1 31.5Z" fill="#D231A0"/><path d="M48.3 49C54 54.1 60.8 61.3 64.2 65.7L69.2 60.3C65.8 56 58.7 49.1 53 44.3L48.3 49Z" fill="#D231A0"/><path d="M107.9 84.6C105.8 98.1 100.4 108.8 90.9 115.4C92.7 116.6 95.8 119.2 96.9 120.5C106.7 112.7 113 101 115.5 85.5L107.9 84.6Z" fill="#D231A0"/><path d="M104.3 101.8C111.4 107.7 120.4 116 124.8 121.2L130 115.5C125.5 110.5 116.3 102.5 109.3 96.9L104.3 101.8Z" fill="#D231A0"/><path d="M81.1 0H69.5V23.1H81.1V0Z" fill="black"/><path d="M138.3 15.7H18.6V26.3H138.3V15.7Z" fill="black"/><path d="M12.8 15.7V57.4C12.8 79.2 11.7 109.6 0 131.2C2.7 132.4 7.5 135.4 9.6 137.5C21.8 114.6 23.7 80.4999 23.7 57.5999V15.7H12.8Z" fill="black"/></g><defs><clipPath id="clip0_253_332"><rect width="138.8" height="137.5" fill="white"/></clipPath></defs></svg>
    `,
    style: `
      .text-sitting {
        margin-bottom: 20px;
      }
      .text-sitting .cc-graphic__arrow {
        transform: rotate(-90deg);
        margin: 0 25px;
      }
      .text-sitting .cc-graphic__svg {
        width: 50px;
      }
    `
  },
  'chrysanthemum': {
    html: `
      <span class="cc-graphic__char">菊花文</span>
      <svg class="cc-graphic__arrow" xmlns="http://www.w3.org/2000/svg" width="16" height="44" viewBox="0 0 16 44" fill="#D231A0"><path d="M7.29289 43.7071C7.68342 44.0976 8.31658 44.0976 8.7071 43.7071L15.0711 37.3431C15.4616 36.9526 15.4616 36.3195 15.0711 35.9289C14.6805 35.5384 14.0474 35.5384 13.6569 35.9289L8 41.5858L2.34314 35.9289C1.95262 35.5384 1.31946 35.5384 0.928931 35.9289C0.538406 36.3195 0.538406 36.9526 0.928931 37.3431L7.29289 43.7071ZM7 -4.37114e-08L7 43L9 43L9 4.37114e-08L7 -4.37114e-08Z"></svg>
      <svg class="cc-graphic__svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" version="1.1" id="Layer_1" x="0px" y="0px" viewBox="0 0 155 56" xml:space="preserve"><style xmlns="http://www.w3.org/2000/svg" type="text/css">.cc-graphic__svg .st0 {fill:#D231A0;}</style><text x="0" y="41" class="headline">菊花文</text><path class="st0" d="M84.2,11.9c-1.4,0.9-2.9,1.9-4.5,2.9c-1.6,1-3,2-4.2,2.9l-2.8-2.9l0-0.5c0.9-0.5,1.9-1,3-1.5  c1.1-0.5,2.2-1.1,3.3-1.6c1.1-0.5,2.2-0.9,3.2-1.4L84.2,11.9z M49.5,40.5l2.8,2.9l0,0.4c-0.7,0.4-1.4,0.8-2.1,1.2  c-0.8,0.4-1.6,0.8-2.4,1.2c-0.8,0.4-1.7,0.8-2.5,1.1c-0.8,0.4-1.7,0.7-2.5,1l-2-2c1.4-0.9,3-1.9,4.5-3C47,42.3,48.3,41.4,49.5,40.5z   M35,25.3c1.7,0.4,3.5,0.8,5.3,1.2c1.9,0.4,3.5,0.6,5,0.9v4.1l-0.5,0.3c-1.5-0.4-3.1-0.9-4.8-1.6c-1.8-0.7-3.4-1.3-5-2V25.3z   M65.8,46.2c-0.4,1.5-0.9,3.1-1.6,4.8c-0.7,1.8-1.3,3.4-2,5h-2.9c0.4-1.7,0.8-3.5,1.2-5.3c0.4-1.9,0.7-3.5,0.8-5h4.1L65.8,46.2z   M77.2,39.3c0.5,0.9,1.1,1.9,1.6,3c0.5,1.1,1.1,2.2,1.6,3.2c0.5,1.1,0.9,2.2,1.3,3.3l-2,2.1c-0.9-1.5-1.9-3-3-4.6  c-1-1.6-2-3-2.8-4.1l2.8-2.9L77.2,39.3z M45.3,7.4c0.9,1.4,1.9,2.9,3,4.6c1,1.6,2,3,2.8,4.1L48.2,19l-0.5,0  c-0.8-1.4-1.5-2.9-2.3-4.6c-0.8-1.7-1.5-3.3-2.1-4.9L45.3,7.4z M80.2,25.3c1,0.3,2.1,0.6,3.2,1c1.1,0.4,2.3,0.8,3.4,1.2  c1.1,0.4,2.2,0.9,3.2,1.4v2.9c-1.6-0.4-3.4-0.8-5.3-1.1c-1.9-0.4-3.5-0.7-5-0.9v-4.1L80.2,25.3z M65.8,1c-0.4,1.6-0.8,3.4-1.2,5.3  c-0.4,1.9-0.7,3.5-0.9,5h-4.1l-0.3-0.4c0.3-1,0.6-2.1,1-3.2c0.4-1.1,0.8-2.3,1.2-3.4C62,3.1,62.5,2,62.9,1H65.8z"/><path class="st0" d="M147.7,11.9c-1.4,0.9-2.9,1.9-4.6,2.9c-1.6,1-3,2-4.1,2.9l-2.9-2.9l0.1-0.5c0.9-0.5,1.9-1,2.9-1.5  c1.1-0.5,2.2-1.1,3.3-1.6c1.1-0.5,2.2-0.9,3.2-1.4L147.7,11.9z M113,40.5l2.9,2.9l-0.1,0.4c-0.7,0.4-1.4,0.8-2.2,1.2  c-0.8,0.4-1.6,0.8-2.4,1.2c-0.8,0.4-1.7,0.8-2.5,1.1c-0.8,0.4-1.6,0.7-2.4,1l-2-2c1.4-0.9,2.9-1.9,4.6-3  C110.4,42.3,111.8,41.4,113,40.5z M98.5,25.3c1.7,0.4,3.5,0.8,5.4,1.2c1.9,0.4,3.5,0.6,4.9,0.9v4.1l-0.4,0.3  c-1.5-0.4-3.1-0.9-4.9-1.6c-1.8-0.7-3.4-1.3-5-2V25.3z M129.2,46.2c-0.4,1.5-0.9,3.1-1.6,4.8c-0.7,1.8-1.3,3.4-2,5h-2.8  c0.4-1.7,0.8-3.5,1.2-5.3c0.4-1.9,0.7-3.5,0.9-5h4.1L129.2,46.2z M140.7,39.3c0.5,0.9,1.1,1.9,1.6,3c0.5,1.1,1,2.2,1.5,3.2  c0.5,1.1,1,2.2,1.4,3.3l-2,2.1c-0.9-1.5-1.9-3-2.9-4.6c-1-1.6-2-3-2.9-4.1l2.9-2.9L140.7,39.3z M108.8,7.4c0.9,1.4,1.9,2.9,2.9,4.6  c1,1.6,2,3,2.9,4.1l-2.9,2.9l-0.5,0c-0.8-1.4-1.5-2.9-2.3-4.6c-0.8-1.7-1.5-3.3-2.1-4.9L108.8,7.4z M143.6,25.3c1,0.3,2.1,0.6,3.2,1  c1.1,0.4,2.3,0.8,3.4,1.2c1.1,0.4,2.2,0.9,3.2,1.4v2.9c-1.6-0.4-3.4-0.8-5.3-1.1c-1.9-0.4-3.5-0.7-5-0.9v-4.1L143.6,25.3z M129.2,1  c-0.4,1.6-0.8,3.4-1.2,5.3c-0.4,1.9-0.6,3.5-0.8,5h-4.1l-0.3-0.4c0.3-1,0.6-2.1,1-3.2c0.4-1.1,0.8-2.3,1.2-3.4  c0.5-1.1,0.9-2.2,1.3-3.3H129.2z"/></svg>
    `,
    style: `
      .text-chrysanthemum .cc-graphic__arrow {
        display: block;
        margin: -15px auto 10px;
        transform: scaleY(.75);
      }
      .text-chrysanthemum .cc-graphic__svg {
        width: 150px;
      }
    `
  },
}
export default textGraphics