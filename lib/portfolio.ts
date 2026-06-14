import type { PersonProfile, PersonSlug } from "@/lib/types/portfolio";
export { personNavItems, type PersonSlug } from "@/lib/types/portfolio";
import { joshuaProfile } from "@/lib/data/joshua";
import { ricardo } from "@/lib/data/ricardo";

export function getPersonProfile(slug: PersonSlug): PersonProfile {
  if (slug === "ricardo") {
    return {
      ...ricardo,
      phoneHref: ricardo.phoneHref,
    };
  }
  return {
    ...joshuaProfile,
    phoneHref: `tel:${joshuaProfile.phone}`,
  };
}

export function getPersonBasePath(slug: PersonSlug) {
  return `/${slug}`;
}

export function getPersonHref(slug: PersonSlug, segment = "") {
  return segment ? `/${slug}/${segment}` : `/${slug}`;
}
