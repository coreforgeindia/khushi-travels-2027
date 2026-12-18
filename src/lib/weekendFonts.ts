import localFont from "next/font/local";

const berkshireSwash = localFont({
  src: "../fonts/berkshire-swash.woff2",
  weight: "400",
  display: "swap",
});

const CALLIGRAPHY_BASE = `${berkshireSwash.className} font-normal tracking-normal`;

/**
 * Uniform Berkshire Swash calligraphy typography across all 18 destination cards,
 * with subtle per-title size adjustments for balanced fit inside each arch.
 */
export const WEEKEND_CARD_TYPOGRAPHY: Record<string, string> = {
  coorg: `${CALLIGRAPHY_BASE} text-xl sm:text-2xl lg:text-[23px] xl:text-[28px]`,
  gokarna: `${CALLIGRAPHY_BASE} text-xl sm:text-2xl lg:text-[22px] xl:text-[27px]`,
  kodaikanal: `${CALLIGRAPHY_BASE} text-[18px] sm:text-xl lg:text-[20px] xl:text-[24px]`,
  chikmagalur: `${CALLIGRAPHY_BASE} text-[17px] sm:text-xl lg:text-[18px] xl:text-[22px]`,
  ooty: `${CALLIGRAPHY_BASE} text-2xl sm:text-[26px] lg:text-[24px] xl:text-[30px]`,
  wayanad: `${CALLIGRAPHY_BASE} text-xl sm:text-2xl lg:text-[21px] xl:text-[26px]`,
  hampi: `${CALLIGRAPHY_BASE} text-xl sm:text-2xl lg:text-[22px] xl:text-[27px]`,
  dandeli: `${CALLIGRAPHY_BASE} text-xl sm:text-2xl lg:text-[22px] xl:text-[27px]`,
  sakleshpur: `${CALLIGRAPHY_BASE} text-[18px] sm:text-xl lg:text-[19px] xl:text-[24px]`,
  pondicherry: `${CALLIGRAPHY_BASE} text-[18px] sm:text-xl lg:text-[19px] xl:text-[23px]`,
  munnar: `${CALLIGRAPHY_BASE} text-xl sm:text-2xl lg:text-[22px] xl:text-[27px]`,
  thekkady: `${CALLIGRAPHY_BASE} text-[19px] sm:text-2xl lg:text-[21px] xl:text-[25px]`,
  yercaud: `${CALLIGRAPHY_BASE} text-xl sm:text-2xl lg:text-[22px] xl:text-[27px]`,
  gandikota: `${CALLIGRAPHY_BASE} text-[18px] sm:text-xl lg:text-[20px] xl:text-[24px]`,
  "horsley-hills": `${CALLIGRAPHY_BASE} text-[17px] sm:text-xl lg:text-[19px] xl:text-[23px]`,
  "lepakshi-adiyogi": `${CALLIGRAPHY_BASE} text-[15px] sm:text-[17px] lg:text-[16px] xl:text-[20px]`,
  goa: `${CALLIGRAPHY_BASE} text-2xl sm:text-[28px] lg:text-[26px] xl:text-[32px]`,
  "tirupati-vellore": `${CALLIGRAPHY_BASE} text-[15px] sm:text-[17px] lg:text-[16px] xl:text-[20px]`,
};
