// Which county this Information app is for. The only per-county settings in
// the app besides src/data/links.js — everything else (menu, county-apps
// strip, feed reader, link tree) is shared across all the *CountyInformation
// apps and swept from TrumbullCountyInformation by
// Statehouse/scripts/sweep-county-information.py.
export const COUNTY = {
  name: "Huron",
  /** Slug used by the OhioCounties hub and its county-apps.json ("van-wert"). */
  slug: "huron",
  /** This app's GitHub repository name. */
  repo: "HuronCountyInformation",
};

/** Hero line label for the auditor's data vendor (Cuyahoga has a Fiscal Officer). */
export const VENDOR_LABEL = "Auditor Data Vendor";
/** Search box hint. */
export const SEARCH_PLACEHOLDER = "Search links, e.g. library, chamber, elections…";

const GH = "https://mikecostarella.github.io";

export const OHIO_COUNTIES_URL = `${GH}/OhioCounties/`;
/** The hub opened on this county's detail dialog (Apps / Media / About). */
export const HUB_COUNTY_URL = `${OHIO_COUNTIES_URL}?county=${COUNTY.slug}`;
export const MY_WEBSITE_URL = `${GH}/MyWebSite/`;
export const STATEHOUSE_HOME_URL = `${GH}/StatehouseHome/`;
export const GITHUB_REPO_URL = `https://github.com/MikeCostarella/${COUNTY.repo}`;
export const GITHUB_ACTIONS_URL = `${GITHUB_REPO_URL}/actions`;

/**
 * Built-in copy of this county's apps, used until county-apps.json loads and
 * whenever it can't be reached (offline, hub down). Same shape as the feed.
 * The live feed wins when it differs. Snapshot: 2026-12-08.
 */
export const FALLBACK_APPS = [
  { label: "Ambulance Services", kind: "Ambulance Services", href: "https://mikecostarella.github.io/OhioAmbulanceServices/#/county/huron" },
  { label: "Cannabis Licenses", kind: "Cannabis Licenses", href: "https://mikecostarella.github.io/OhioCannabisLicenses/#/county/huron" },
  { label: "Corrections", kind: "Corrections", href: "https://mikecostarella.github.io/OhioCorrections/#/county/huron" },
  { label: "Courts", kind: "Courts", href: "https://mikecostarella.github.io/OhioCourts/#/county/huron" },
  { label: "Data Centers", kind: "Data Centers", href: "https://mikecostarella.github.io/OhioDataCenters/#/county/huron" },
  { label: "Elections", kind: "Elections", href: "https://mikecostarella.github.io/OhioElections/#/huron" },
  { label: "Health Insurers", kind: "Health Insurers", href: "https://mikecostarella.github.io/OhioHealthInsurers/#/county/huron/view/county" },
  { label: "Hospitals", kind: "Hospitals", href: "https://mikecostarella.github.io/OhioHospitals/#/county/huron" },
  { label: "Income Tax", kind: "Income Tax", href: "https://mikecostarella.github.io/OhioIncomeTaxes/#/county/huron" },
  { label: "Information", kind: "Information", href: "https://mikecostarella.github.io/HuronCountyInformation/" },
  { label: "Jurisdictions", kind: "Jurisdictions", href: "https://mikecostarella.github.io/OhioJurisdictions/#/county/huron" },
  { label: "Liquor Permits", kind: "Liquor Permits", href: "https://mikecostarella.github.io/OhioLiquorPermits/#/county/huron" },
  { label: "Parcels Map", kind: "Parcels", href: "https://mikecostarella.github.io/HuronCountyParcels/" },
  { label: "Public Libraries", kind: "Public Libraries", href: "https://mikecostarella.github.io/OhioLibraries/#/county/huron" },
  { label: "School Districts", kind: "School Districts", href: "https://mikecostarella.github.io/OhioSchoolDistricts/#/county/huron" },
  { label: "Schools", kind: "Schools", href: "https://mikecostarella.github.io/OhioSchools/#/county/huron" },
  { label: "Sports Venues", kind: "Sports Venues", href: "https://mikecostarella.github.io/OhioSportsVenues/#/county/huron" },
  { label: "State Vendors", kind: "State Vendors", href: "https://mikecostarella.github.io/OhioStateVendors/#/county/huron/view/county" },
  { label: "Voters", kind: "Voters", href: "https://mikecostarella.github.io/HuronCountyVoters/" }
];
