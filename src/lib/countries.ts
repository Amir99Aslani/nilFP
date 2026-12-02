// Country list for the request forms. Names come from the runtime's own Intl data, so no country
// database is bundled. Built on the server (pages) and passed to the client form as props, so the
// browser never has to agree with Node on a country's spelling (no hydration mismatch).

// ISO 3166-1 alpha-2 codes (current countries and territories)
const CODES = (
  'AF AX AL DZ AS AD AO AI AQ AG AR AM AW AU AT AZ BS BH BD BB BY BE BZ BJ BM BT BO BQ BA BW BV BR IO BN BG BF BI ' +
  'CV KH CM CA KY CF TD CL CN CX CC CO KM CG CD CK CR CI HR CU CW CY CZ DK DJ DM DO EC EG SV GQ ER EE SZ ET FK FO ' +
  'FJ FI FR GF PF TF GA GM GE DE GH GI GR GL GD GP GU GT GG GN GW GY HT HM VA HN HK HU IS IN ID IR IQ IE IM IL IT ' +
  'JM JP JE JO KZ KE KI KP KR KW KG LA LV LB LS LR LY LI LT LU MO MG MW MY MV ML MT MH MQ MR MU YT MX FM MD MC MN ' +
  'ME MS MA MZ MM NA NR NP NL NC NZ NI NE NG NU NF MK MP NO OM PK PW PS PA PG PY PE PH PN PL PT PR QA RE RO RU RW ' +
  'BL SH KN LC MF PM VC WS SM ST SA SN RS SC SL SG SX SK SI SB SO ZA GS SS ES LK SD SR SJ SE CH SY TW TJ TZ TH TL ' +
  'TG TK TO TT TN TR TM TC TV UG UA AE GB US UM UY UZ VU VE VN VG VI WF EH YE ZM ZW'
).split(' ');

export type CountryOption = { value: string; label: string };

/** value = English name (what the company reads in the e-mail), label = name in the page language */
export function getCountryOptions(htmlLang: string): CountryOption[] {
  const local = new Intl.DisplayNames([htmlLang, 'en'], { type: 'region' });
  const english = new Intl.DisplayNames(['en'], { type: 'region' });
  const collator = new Intl.Collator(htmlLang);
  return CODES.map((code) => ({ value: english.of(code) ?? code, label: local.of(code) ?? code })).sort((a, b) =>
    collator.compare(a.label, b.label)
  );
}
