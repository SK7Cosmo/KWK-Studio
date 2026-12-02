import { useId, type CSSProperties } from "react";

// The outlines are traced in pixel coordinates from pillayar-suzhi-reference.jpg.
// The centerlines only control the proposed reveal. The completed JPEG does not establish pen order.
const parts = [
  {
    id: "loop",
    outline: "M359 61C331 49 302 50 277 61C243 76 221 110 217 149C212 188 232 221 269 226C300 231 327 208 341 184C356 161 357 138 347 109L359 61Z M285 120C299 119 310 133 310 150C310 167 299 180 286 180C271 180 260 168 260 151C259 134 270 121 285 120Z",
    reveal: "M351 85C331 79 307 76 286 91C256 109 239 135 239 160C239 188 256 203 279 203C311 203 335 175 332 146C331 124 327 108 346 91",
    width: 69,
  },
  {
    id: "curve",
    outline: "M359 61C391 74 417 109 422 142C430 184 411 224 381 244C357 261 333 272 304 275C291 277 282 280 286 284C289 289 300 292 312 292L312 330C283 330 251 333 233 323C213 312 213 287 224 269C238 247 270 240 309 234C348 225 378 199 381 166C384 139 370 118 347 109L359 61Z",
    reveal: "M350 85C382 91 396 117 401 147C406 182 388 211 363 229C340 247 318 253 290 258C259 264 243 272 241 289C239 307 269 310 312 311",
    width: 71,
  },
  {
    id: "extension",
    outline: "M312 292C384 292 488 290 576 290C601 289 620 294 621 308C623 322 600 330 574 331L312 330Z",
    reveal: "M309 311L622 310",
    width: 47,
  },
  {
    id: "upper-bar",
    outline: "M214 378C219 359 244 352 278 355C327 358 367 360 411 359C479 357 565 356 626 362C629 362 630 363 629 367C626 384 604 391 574 389C535 387 497 386 457 386C372 385 291 383 219 382C214 382 213 381 214 378Z",
    reveal: "M212 373C306 367 382 372 465 371C531 371 585 372 630 373",
    width: 42,
  },
  {
    id: "lower-bar",
    outline: "M210 421C210 405 224 398 251 396C296 394 343 397 387 397C470 398 548 399 611 403C615 403 615 407 613 412C606 426 581 431 554 429C509 427 470 426 424 426L214 424C211 424 209 424 210 421Z",
    reveal: "M210 414C307 409 411 412 508 413L615 415",
    width: 43,
  },
] as const;

export function PillayarSuzhiMark({ progress, ink, emphasis, style }: {
  progress: readonly [number, number, number, number, number];
  ink: string;
  emphasis?: { part: 0 | 1 | 2; ink: string };
  style?: CSSProperties;
}) {
  const id = useId();
  return <svg viewBox="198 41 444 400" aria-hidden="true"
    style={{ display: "block", width: "100%", height: "100%", ...style }}>
    {parts.map(({ id: part, outline, reveal, width }, i) => {
      const drawn = progress[i];
      if (drawn <= 0) return null;
      const mask = `${id}-${part}`;
      const fill = emphasis?.part === i ? emphasis.ink : ink;
      return <g key={part}>
        {drawn < 1 && <defs>
          <mask id={mask} maskUnits="userSpaceOnUse" x="198" y="41" width="444" height="400">
            <path d={reveal} pathLength={1} fill="none" stroke="#fff" strokeWidth={width}
              strokeLinecap="round" strokeLinejoin="round" strokeDasharray="1 1" strokeDashoffset={1 - drawn} />
          </mask>
        </defs>}
        <path d={outline} fill={fill} fillRule="evenodd" stroke={fill} strokeWidth=".7"
          strokeLinejoin="round" mask={drawn < 1 ? `url(#${mask})` : undefined} />
      </g>;
    })}
  </svg>;
}
