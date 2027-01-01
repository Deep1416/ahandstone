import { cx } from "@/lib/utils";

type P = { className?: string };

/** Four-point star used beside primary calls to action. */
export const Spark = ({ className }: P) => (
  <svg viewBox="0 0 24 24" className={cx("size-4", className)} fill="currentColor" aria-hidden="true">
    <path d="M12 1c.9 6.4 4.3 10 11 11-6.7 1-10.1 4.6-11 11-.9-6.4-4.3-10-11-11 6.7-1 10.1-4.6 11-11z" />
  </svg>
);

/** Brand marks are not part of Lucide, so they are drawn here in the same line style. */
export const InstagramIcon = ({ className }: P) => (
  <svg viewBox="0 0 24 24" className={cx("size-5", className)} fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
    <rect x="3" y="3" width="18" height="18" rx="5" /><circle cx="12" cy="12" r="4.2" /><circle cx="17.3" cy="6.7" r=".6" fill="currentColor" />
  </svg>
);
export const FacebookIcon = ({ className }: P) => (
  <svg viewBox="0 0 24 24" className={cx("size-5", className)} fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" aria-hidden="true">
    <path d="M17 3h-2.5A4.5 4.5 0 0 0 10 7.5V10H7v4h3v7h4v-7h3l1-4h-4V7.5a.8.8 0 0 1 .8-.8H17z" />
  </svg>
);
export const WhatsAppIcon = ({ className }: P) => (
  <svg viewBox="0 0 24 24" className={cx("size-5", className)} fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M3.5 20.5 4.8 16A8.8 8.8 0 1 1 8 19.2z" /><path d="M9 8.2c-.9.9-.5 2.7 1.3 4.5s3.700 2.300 4.600 1.400l.5-.6-1.900-1.300-.9.700c-.8-.3-1.700-1.200-2-2l.7-.9-1.300-1.900z" />
  </svg>
);
export const PinterestIcon = ({ className }: P) => (
  <svg viewBox="0 0 24 24" className={cx("size-5", className)} fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" aria-hidden="true">
    <circle cx="12" cy="12" r="9" /><path d="M10 19.5 12.3 9.5M9 12.5c-1.3-3 .5-5.3 3.2-5.3 2.5 0 4 1.7 3.5 4.2-.5 2.7-2 4-3.5 3.8-.8-.1-1.3-.6-1.3-1.2" />
  </svg>
);

const Leaf = ({ x, y, r, s = 1 }: { x: number; y: number; r: number; s?: number }) => (
  <path d="M0 0c7-5 9-14 5-23-8 5-10 15-5 23z" transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`} />
);

/** Botanical sprig used at the edge of the hero and in section backgrounds. */
export const Sprig = ({ className }: P) => (
  <svg viewBox="0 0 120 420" className={className} aria-hidden="true">
    <g fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
      <path d="M22 416C8 330 60 280 38 190 26 140 44 70 78 18" />
      <path d="M32 330c18-6 34-20 44-40M44 250c-14-6-24-18-30-34M40 196c18-4 34-16 44-34M38 132c-12-8-18-20-20-34M52 78c14 0 26-6 36-18" />
    </g>
    <g fill="currentColor" opacity=".75">
      <Leaf x={78} y={18} r={20} /><Leaf x={70} y={32} r={-50} /><Leaf x={88} y={60} r={40} /><Leaf x={74} y={72} r={95} s={0.8} /><Leaf x={18} y={98} r={-15} /><Leaf x={26} y={118} r={-75} s={0.8} />
      <Leaf x={84} y={162} r={25} /><Leaf x={72} y={180} r={90} /><Leaf x={62} y={186} r={5} s={0.8} /><Leaf x={14} y={216} r={-20} /><Leaf x={26} y={236} r={-80} s={0.9} /><Leaf x={76} y={290} r={25} />
      <Leaf x={64} y={310} r={90} /><Leaf x={52} y={322} r={10} s={0.8} /><Leaf x={18} y={372} r={-50} />
    </g>
  </svg>
);

export const HeartFlourish = ({ className }: P) => (
  <svg viewBox="0 0 180 70" className={className} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M4 64c22 2 40-14 52-30C44 26 36 16 42 8c6-7 15-1 16 8 4-9 15-12 19-4 4 9-7 18-21 22-6 12-14 20-26 28 40-14 90-18 146 0" />
  </svg>
);
