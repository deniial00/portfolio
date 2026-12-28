import { createSignal, createUniqueId } from 'solid-js'
import { t } from './preferences'

export default function PlanStudy() {
  const [traced, setTraced] = createSignal(true)
  const id = createUniqueId()
  const hatch = `url(#${id}-hatch)`
  const vertex = `url(#${id}-vertex)`

  return (
    <div class="figure">
      <svg viewBox="0 0 540 240" aria-hidden="true" font-family="'IBM Plex Mono', monospace">
        <defs>
          <linearGradient id={`${id}-paper`} x2="0.85" y2="1">
            <stop stop-color="#e1cea9" />
            <stop offset="0.48" stop-color="#f2e6c6" />
            <stop offset="1" stop-color="#e8d7b4" />
          </linearGradient>
          <pattern id={`${id}-hatch`} width="3.4" height="5" patternUnits="userSpaceOnUse" patternTransform="rotate(32)">
            <path d="M0 0V5" stroke="#42351f" stroke-width="1.15" />
          </pattern>
          <filter id={`${id}-print`} x="-3%" y="-3%" width="106%" height="106%">
            <feTurbulence type="fractalNoise" baseFrequency="0.29" numOctaves="2" seed="14" result="grain" />
            <feDisplacementMap in="SourceGraphic" in2="grain" scale="2.2" xChannelSelector="R" yChannelSelector="G" />
          </filter>
          <marker id={`${id}-vertex`} markerWidth="5" markerHeight="5" refX="2.5" refY="2.5" markerUnits="userSpaceOnUse">
            <circle cx="2.5" cy="2.5" r="1.8" fill="#f8f8f4" stroke="#f4522a" stroke-width="1.2" />
          </marker>
          <g id={`${id}-lots`}>
            <path d="M46 109 91 99 118 153 145 215 84 237 76 189Z" />
            <path d="M91 99 128 90 140 114 160 110 192 196 145 215 118 153Z" />
            <path d="M128 90 206 70 245 184 192 196 160 110 140 114Z" />
            <path d="M277 56 332 46 374 154 314 171 286 94 293 89Z" />
            <path d="M332 46 403 30 416 59 431 87 449 129 374 154Z" />
            <path d="M403 30 467 18 510 104 449 129 431 87 416 59Z" />
          </g>
          <g id={`${id}-mast`} stroke="#28241c" fill="none">
            <path d="M-7-10H7M-7 10H7M0-10V10M-4-12V-8M4-12V-8M-4 8V12M4 8V12" />
            <rect x="-5.5" y="-5.5" width="11" height="11" fill="#f2e6c6" stroke-width="1.6" />
            <path d="M-5-5 5 5M-5 5 5-5" stroke-width="1.3" />
            <circle r="1.6" fill="#28241c" />
          </g>
        </defs>

        <rect width="540" height="240" fill={`url(#${id}-paper)`} />
        <path d="M104-5 111 245M385-5 382 245" stroke="#917043" stroke-width="3" opacity="0.1" />
        <path d="M106-5 113 245M387-5 384 245" stroke="#fffae5" opacity="0.6" />

        <g filter={`url(#${id}-print)`} fill="#403726">
          <g fill="none" stroke="#473e2b" stroke-width="0.95" stroke-linejoin="round">
            <use href={`#${id}-lots`} />
            <path d="M206 70 277 56M245 184 314 171M-9 120 46 109M-9 172 63 154M-9 218 76 189M84 237-9 268M467 18 550 2M510 104 550 93" />
            <path d="M-9 111 43 102 89 91 125 82 202 63 274 49 329 39 401 23 466 11 550-5" />
            <path d="M-9 63 99 40 177 23 258 7 314-6M43 102 26 55M89 91 69 46 51-6M125 82 108 38M202 63 177 23 163-6M274 49 258 7M329 39 309-6M375 28 359-6M401 23 388-6M466 11 459-6" />
            <path d="M-9 277 87 245 148 223 195 204 248 192 317 179 377 162 452 137 513 112 550 102" />
            <path d="M148 223 160 247M195 204 219 247M248 192 267 247M317 179 339 245M377 162 400 225 409 247M452 137 482 201 508 247M513 112 550 181M329 215 392 202 482 201 550 176M467 169 535 151" />
            <path fill={hatch} stroke-width="0.55" d="M-9 63 99 40 177 23 258 7 314-6 310-11 257 1 173 17 96 33-9 56ZM87 245 148 223 195 204 248 192 317 179 320 187 249 200 197 212 151 230 90 252ZM377 162 452 137 513 112 550 102 550 109 515 119 455 144 380 169Z" />
            <path stroke-dasharray="5 2 1 2" stroke-width="0.65" d="M-9 115 45 105 126 86 205 66 276 52 330 42 402 26 468 14 550-2M87 241 146 219 194 200 246 188 315 175 376 158 450 133 512 108 550 98" />
            <g fill={hatch} stroke-width="1.1">
              <path d="M80 10 101 5 104 18 96 20 98 28 85 31ZM115 7 143 1 146 17 118 23Z" />
              <path d="M397 173 428 163 436 185 422 189 419 182 401 188ZM451 156 460 153 470 181 460 184Z" />
            </g>
            <path d="M111 20 121 51 142 47 153 73M413 169 407 152M433 176 456 169" stroke-width="0.65" />
            <path d="M-4 132 48 121 66 168 73 188M343 198 375 186 386 215M-4 199 70 177" stroke-dasharray="2 3" />
          </g>

          <g text-anchor="middle" font-size="10.5" font-style="italic" transform="rotate(-13)">
            <text x="0" y="87">211</text>
            <text x="85" y="94">212</text>
            <text x="142" y="89">213/1</text>
            <text x="219" y="84">213/2</text>
            <text x="277" y="92">214</text>
            <text x="330" y="92">215</text>
          </g>
          <g text-anchor="middle" font-style="italic" font-size="12.5">
            <text transform="translate(26 148) rotate(-13)">216</text>
            <text transform="translate(27 176) rotate(-19)">217</text>
            <text transform="translate(85 139) rotate(-15)">218/1</text>
            <text transform="translate(139 137) rotate(-18)">218/2</text>
            <text transform="translate(184 108) rotate(-14)">219</text>
            <text transform="translate(262 157) rotate(-12)" opacity="0.53">22?</text>
            <path d="M252 157q10-6 21-5l-16 7 19-4" fill="none" stroke="#655638" opacity="0.65" />
            <text transform="translate(325 142) rotate(-16)">221</text>
            <text transform="translate(400 121) rotate(-18)">222/1</text>
            <text transform="translate(464 94) rotate(-21)">222/2</text>
            <text transform="translate(522 80) rotate(-17)">223</text>
            <text transform="translate(233 228) rotate(-12)">231</text>
            <text transform="translate(292 215) rotate(-12)">232</text>
            <text transform="translate(355 194) rotate(-17)">233</text>
            <text transform="translate(500 146) rotate(-20)">234</text>
          </g>

          <g transform="translate(270 120) rotate(-18)" stroke="#28241c">
            <path d="M-300-17H300M-300 17H300" stroke-dasharray="10 3 2 3" stroke-width="1.2" />
            <path d="M-300 0H300" stroke-width="2" />
            <path d="M-300-3H300M-300 3H300" stroke-width="0.55" />
            <use href={`#${id}-mast`} x="-196" />
            <use href={`#${id}-mast`} x="-47" />
            <use href={`#${id}-mast`} x="105" />
            <use href={`#${id}-mast`} x="250" />
            <path d="M-196 10-188 30H-158M-47-10-37-23H-6M105-10 115-23H145M250-10 241-23H210" fill="none" stroke-width="0.9" />
            <g stroke="none" font-size="10" font-weight="600" letter-spacing="0.65">
              <text x="-187" y="28">M.16</text>
              <text x="-36" y="-25">M.17</text>
              <text x="117" y="-25">M.18</text>
              <text x="212" y="-25">M.19</text>
            </g>
          </g>
          <g transform="translate(27 29) rotate(12)" stroke="#403726" stroke-width="1">
            <path d="M0-14 4 14 0 9-4 14Z" fill="none" />
            <path d="M0-14V9L-4 14Z" />
            <text y="-17" text-anchor="middle" stroke="none" font-size="9">N</text>
          </g>
        </g>

        <g opacity={traced() ? 1 : 0} stroke="#f4522a" stroke-linejoin="round" stroke-width="1.65">
          <use href={`#${id}-lots`} fill="#f4522a" fill-opacity="0.27" marker-start={vertex} marker-mid={vertex} />
          <path d="M210 72 275 59 289 88 282 93 310 169 247 181Z" fill="none" stroke-dasharray="5 4" />
        </g>
      </svg>
      <button class="figure-toggle" type="button" aria-pressed={traced()} onClick={() => setTraced(value => !value)}>
        {traced() ? t('Show scan', 'Scan anzeigen') : t('Trace parcels', 'Grenzen nachzeichnen')}
      </button>
    </div>
  )
}
