(() => {
  "use strict";

  const ink = "#13233A";
  const paper = "#FFFFFF";
  const background = "#F5F8FA";
  const gray = "#5B6B7F";
  const teal = "#026C5F";
  const green = "#178A6C";
  const mint = "#12B187";
  const soft = "#DCEFE8";
  const pale = "#EDF7F3";
  const border = "#9CC7BA";
  let renderCount = 0;

  function ids(name) {
    const prefix = `art-${name}-${++renderCount}`;
    return suffix => `${prefix}-${suffix}`;
  }

  function svg(w, h, content) {
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" aria-hidden="true" font-family="Arial, sans-serif" font-weight="700" stroke-linecap="round" stroke-linejoin="round">${content}</svg>`;
  }

  function panel(w, h, fill = paper) {
    return `<rect y="3" width="${w}" height="${h}" rx="10" fill="${ink}" opacity=".05"/>
      <rect width="${w}" height="${h}" rx="10" fill="${fill}" stroke="${border}" stroke-width="1.5"/>`;
  }

  function surface() {
    return `<rect width="360" height="220" rx="12" fill="${background}"/>`;
  }

  function chart() {
    return `<path d="M0 16H96M0 34H96M0 52H96" stroke="#E6EDF1"/>
      <path d="M0 0V70H96" fill="none" stroke="${gray}" stroke-width="1.5"/>
      <rect x="9" y="46" width="14" height="24" rx="3" fill="${border}"/>
      <rect x="30" y="33" width="14" height="37" rx="3" fill="${green}"/>
      <rect x="51" y="39" width="14" height="31" rx="3" fill="${border}"/>
      <rect x="72" y="9" width="14" height="61" rx="3" fill="${mint}"/>`;
  }

  function person(x, y, fill = paper) {
    return `<g transform="translate(${x} ${y})" fill="${fill}" stroke="${teal}" stroke-width="1.5">
      <circle cy="-8" r="6"/><path d="M-11 13V9a11 11 0 0 1 22 0v4Z"/>
    </g>`;
  }

  function news(label, color) {
    return `${panel(113, 88)}
      <rect x="8" y="8" width="97" height="23" rx="8" fill="${color}"/>
      <text x="16" y="24" font-size="12" letter-spacing="1" fill="${paper}">${label}</text>
      <rect x="9" y="40" width="35" height="36" rx="8" fill="${soft}"/>
      <path d="M15 67L23 58L28 62L37 49" fill="none" stroke="${green}" stroke-width="1.5"/>
      <path d="M52 44H102M52 54H102M52 64H91M52 74H82" stroke="${gray}" stroke-width="1.5"/>`;
  }

  window.ART = {
    hero() {
      const id = ids("hero");
      const waves = Array.from({ length: 28 }, (_, i) => {
        const y = 170 + 6 * i;
        const end = 190 + 9 * i;
        const dash = i % 4 === 0 ? ' stroke-dasharray="1 4"' : "";
        return `<path d="M0 ${y} C116 ${78 + 10 * i} 182 ${310 + 6 * i} 302 ${299 + 6 * i}
          S425 ${end - 5} 560 ${end}"${dash}/>`;
      }).join("");

      return svg(560, 520, `
        <defs>
          <linearGradient id="${id("surface")}" x2="1" y2="1">
            <stop stop-color="${paper}"/><stop offset="1" stop-color="${background}"/>
          </linearGradient>
          <linearGradient id="${id("wave")}">
            <stop stop-color="#178A6C" stop-opacity="0"/>
            <stop offset=".38" stop-color="#026C5F" stop-opacity=".18"/>
            <stop offset=".79" stop-color="#12B187" stop-opacity=".32"/>
            <stop offset="1" stop-color="#12B187" stop-opacity="0"/>
          </linearGradient>
          <linearGradient id="${id("prism")}" x2="1" y2="1">
            <stop stop-color="#2A8BC8"/><stop offset="1" stop-color="#4CC46B"/>
          </linearGradient>
          <filter id="${id("shadow")}" x="-25%" y="-25%" width="150%" height="160%">
            <feDropShadow dx="0" dy="5" stdDeviation="6" flood-color="${ink}" flood-opacity=".12"/>
          </filter>
        </defs>
        <rect width="560" height="520" rx="14" fill="url(#${id("surface")})"/>
        <g class="wave" fill="none" stroke="url(#${id("wave")})" stroke-width=".85">${waves}</g>
        <path d="M151 212C173 212 178 248 211 248M328 251H364"
          fill="none" stroke="${teal}" stroke-width="2"/>
        <path d="m204 243 7 5-7 5" fill="none" stroke="${teal}" stroke-width="2"/>
        <g fill="none" stroke-width="2">
          <path d="M379 242C406 223 396 168 426 153" stroke="#0060A8"/>
          <path d="M386 255C410 254 420 277 443 278" stroke="${green}"/>
          <path d="M383 265C423 289 383 388 424 414" stroke="${mint}"/>
        </g>
        <g transform="translate(35 136) rotate(-9 66 83)" filter="url(#${id("shadow")})">
          ${panel(132, 166)}
          <rect x="12" y="13" width="108" height="23" rx="8" fill="${pale}"/>
          <text x="21" y="29" fill="${teal}" font-size="12" letter-spacing="1">SURVEY</text>
          <g transform="translate(18 50)">${chart()}</g>
          <text x="18" y="146" font-size="16" fill="${ink}">N=1,000</text>
        </g>
        <g transform="translate(208 186) rotate(5 69 96)" filter="url(#${id("shadow")})">
          ${panel(138, 194)}
          <rect x="11" y="11" width="116" height="49" rx="8" fill="${teal}"/>
          <text x="20" y="31" fill="${paper}" font-size="17">PRESS</text>
          <text x="20" y="49" fill="${paper}" font-size="17">RELEASE</text>
          <path d="M14 73H123M14 82H99M14 160H123M14 170H123M14 180H93"
            fill="none" stroke="${gray}" stroke-width="1.5"/>
          <g transform="translate(25 92) scale(.8)">${chart()}</g>
        </g>
        <g stroke="#0B4F80" stroke-width="1.5">
          <path d="M367 220L399 271H347Z" fill="url(#${id("prism")})"/>
          <path d="M367 220L373 255L399 271L347 271L373 255Z" fill="${paper}" fill-opacity=".30"/>
        </g>
        <g class="float">
          <g transform="translate(422 100) rotate(7 56 44)" filter="url(#${id("shadow")})">
            ${news("NEWS", "#0B4F80")}
          </g>
        </g>
        <g class="float">
          <g transform="translate(440 220) rotate(-7 37 75)" filter="url(#${id("shadow")})">
            <rect width="75" height="150" rx="12" fill="${paper}" stroke="${teal}" stroke-width="2"/>
            <path d="M28 9H47M29 141H46" stroke="${teal}" stroke-width="1.5"/>
            <rect x="8" y="19" width="59" height="23" rx="8" fill="${teal}"/>
            <text x="16" y="35" fill="${paper}" font-size="12">NEWS</text>
            <rect x="8" y="51" width="59" height="44" rx="8" fill="${soft}"/>
            <path d="M16 85L29 73L38 80L52 62L60 66" fill="none" stroke="${green}" stroke-width="2"/>
            <path d="M10 106H65M10 115H65M10 124H52" stroke="${gray}" stroke-width="1.5"/>
          </g>
        </g>
        <g class="float">
          <g transform="translate(413 379) rotate(6 56 44)" filter="url(#${id("shadow")})">
            ${news("WEB", green)}
          </g>
        </g>
      `);
    },

    s1() {
      let crowd = "";
      for (const y of [64, 97, 130, 163]) {
        for (const x of [33, 61, 89, 117]) crowd += person(x, y, soft);
      }
      return svg(360, 220, `
        ${surface()}
        ${crowd}
        <path d="M125 102H153M125 121H153M227 111H266" stroke="${ink}" stroke-width="2" stroke-dasharray="4 4"/>
        <path d="M141 56H240L208 110V149L174 166V110Z" fill="${soft}" stroke="${ink}" stroke-width="2"/>
        <path d="M141 56H240L232 70H149Z" fill="${paper}" stroke="${ink}" stroke-width="2"/>
        <path d="M190 80V118M182 110L190 118L198 110" fill="none" stroke="${teal}" stroke-width="2"/>
        ${person(287, 82, soft)}${person(319, 112, soft)}${person(287, 142, soft)}
      `);
    },

    s2() {
      return svg(360, 220, `
        ${surface()}
        <g transform="translate(44 39)">${panel(260, 136, soft)}</g>
        <g transform="translate(72 52) rotate(-9 56 58)">
          ${panel(112, 116)}
          <path d="M12 17H97" stroke="${teal}" stroke-width="6"/>
          <g transform="translate(13 32) scale(.9)">${chart()}</g>
        </g>
        <g transform="translate(164 39) rotate(8 54 69)">
          ${panel(108, 138)}
          <path d="M12 18H94" stroke="${teal}" stroke-width="6"/>
          <path d="M12 34H94M12 44H94M12 54H83M12 72H94M12 82H92M12 92H74M12 110H94M12 120H69"
            stroke="${ink}" stroke-width="2"/>
          <path d="M29 48L34 39L41 49M12 94L72 90M83 101L89 107L100 94"
            fill="none" stroke="#0060A8" stroke-width="2" stroke-linecap="round"/>
        </g>
        <g transform="translate(300 96) rotate(31)">
          <path d="M0 0H12V73L6 91L0 73Z" fill="${border}" stroke="${ink}" stroke-width="2"/>
          <path d="M0 73H12L6 91Z" fill="${paper}" stroke="${ink}" stroke-width="2"/>
          <path d="M0 14H12" stroke="${ink}" stroke-width="2"/>
        </g>
      `);
    },

    s3() {
      const icons = [
        "M12 30L28 14L33 19L17 35L11 36ZM24 18L29 23",
        "M12 13H33V35H12ZM16 20L19 23L25 17M16 29H29",
        "M11 12V35H34M16 30V24M23 30V16M30 30V20",
        "M14 11H27L33 17V36H14ZM27 11V18H33M18 23H29M18 29H29",
        "M11 20L33 13L28 35L21 27L33 13M21 27L11 20"
      ];
      const stages = icons.map((icon, i) => `
        <g transform="translate(${24 + i * 66} ${i % 2 ? 132 : 121})">
          ${panel(47, 47, i === 4 ? soft : paper)}
          <path d="${icon}" fill="none" stroke="${ink}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
        </g>`).join("");
      return svg(360, 220, `
        ${surface()}
        <path d="M47 143L113 155L179 143L245 155L311 143M179 88V143"
          fill="none" stroke="${green}" stroke-width="2" stroke-linejoin="round"/>
        <circle cx="179" cy="61" r="32" fill="${soft}" stroke="${ink}" stroke-width="2"/>
        <g transform="translate(179 60) scale(1.42)">${person(0, 0)}</g>
        ${stages}
      `);
    },

    s4() {
      return svg(360, 220, `
        ${surface()}
        <path d="M179 110L67 60M179 110L69 162M179 110L291 60M179 110L292 163"
          fill="none" stroke="${teal}" stroke-width="2"/>
        <path d="M116 82h1M116 140h1M243 82h1M242 140h1"
          stroke="${mint}" stroke-width="6" stroke-linecap="round"/>
        <g transform="translate(142 72)">
          ${panel(74, 74, soft)}
          <path d="M17 58H57M23 58V21H51V58M30 29H34M40 29H44M30 38H34M40 38H44M34 58V47H40V58"
            fill="none" stroke="${ink}" stroke-width="2"/>
        </g>
        <g transform="translate(43 36)">${panel(48, 48)}${person(24, 24)}</g>
        <g transform="translate(268 139)">${panel(48, 48)}${person(24, 24)}</g>
        <g transform="translate(267 36)">
          ${panel(48, 48)}
          <path d="M10 11H38V37H10ZM15 17H33M15 23H33M15 29H26" fill="none" stroke="${ink}" stroke-width="2"/>
        </g>
        <g transform="translate(45 138)">
          ${panel(48, 48)}
          <path d="M10 13H38V32H25L17 38V32H10Z" fill="${soft}" stroke="${ink}" stroke-width="2"/>
          <path d="M16 20H31M16 25H28" stroke="${ink}" stroke-width="2"/>
        </g>
      `);
    },

    problem() {
      const id = ids("problem");
      const sheets = [
        [41, 75, -18], [89, 104, 13], [145, 71, -14], [40, 160, 8],
        [97, 178, -10], [157, 148, 15], [76, 265, -10], [92, 253, -3],
        [112, 241, 5], [333, 89, -12], [396, 115, 12], [413, 178, -11],
        [331, 221, 13], [346, 237, 7], [365, 246, -4], [379, 258, 6]
      ].map(([x, y, angle], i) => `
        <g transform="translate(${x} ${y}) rotate(${angle} 42 27)" opacity=".78">
          <rect width="84" height="54" rx="8" fill="${[background, "#E6EDF1", "#D3DEE5"][i % 3]}"
            stroke="#A8BAC8" stroke-width="1.5"/>
          <path d="M10 11H57M10 22H73M10 30H73M10 38H63M10 45H47" stroke="${gray}" stroke-width="1.5"/>
        </g>`).join("");

      return svg(520, 360, `
        <defs>
          <radialGradient id="${id("halo")}">
            <stop stop-color="${mint}" stop-opacity=".45"/>
            <stop offset="1" stop-color="${mint}" stop-opacity="0"/>
          </radialGradient>
          <linearGradient id="${id("sheet")}" x2="1" y2="1">
            <stop stop-color="${pale}"/><stop offset="1" stop-color="#66D8AD"/>
          </linearGradient>
        </defs>
        <rect width="520" height="360" rx="14" fill="${ink}"/>
        ${sheets}
        <ellipse cx="265" cy="169" rx="122" ry="109" fill="url(#${id("halo")})"/>
        <path d="M192 118L180 105M202 105L198 89M311 95L321 81M328 110L344 102M298 237L307 253M226 246L216 261"
          fill="none" stroke="#66D8AD" stroke-width="1.5"/>
        <g transform="translate(205 104) rotate(-12 53 62)">
          <rect width="106" height="124" rx="10" fill="url(#${id("sheet")})" stroke="#A8F2D0" stroke-width="2"/>
          <rect x="11" y="11" width="84" height="15" rx="7.5" fill="${teal}"/>
          <path d="M12 36H94M12 45H85M12 54H92M12 74H94M12 83H94M12 92H86M12 101H68"
            stroke="${teal}" stroke-width="1.5"/>
        </g>
        <g transform="translate(286 151)">
          <rect x="42" y="-6" width="85" height="12" rx="6" transform="rotate(43)"
            fill="#0B4F80" stroke="${soft}" stroke-width="2"/>
          <circle r="51" fill="${paper}" fill-opacity=".13" stroke="${soft}" stroke-width="2"/>
          <circle r="47" fill="none" stroke="#66D8AD" stroke-width="1.5"/>
          <path d="M-37 -10Q-30 -32 -12 -38" fill="none" stroke="${paper}" stroke-width="2"/>
        </g>
      `);
    }
  };
})();
