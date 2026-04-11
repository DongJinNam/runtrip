type ReverseGeocodeAddress = {
  city?: string;
  county?: string;
  state?: string;
  province?: string;
  city_district?: string;
  borough?: string;
  suburb?: string;
  town?: string;
  municipality?: string;
};

type ReverseGeocodeResponse = {
  address?: ReverseGeocodeAddress;
};

function normalizeTopLevelRegion(region: string) {
  return region
    .replace(/특별자치도/g, "")
    .replace(/특별자치시/g, "")
    .replace(/특별시/g, "")
    .replace(/광역시/g, "")
    .replace(/자치시/g, "")
    .replace(/도/g, "")
    .trim();
}

function uniqueJoin(parts: Array<string | undefined>) {
  return parts
    .filter((part): part is string => Boolean(part && part.trim()))
    .filter((part, index, arr) => arr.indexOf(part) === index)
    .join(" ")
    .trim();
}

export function formatDistrictAddress(address?: ReverseGeocodeAddress) {
  if (!address) {
    return null;
  }

  const topLevelSource =
    address.city ||
    address.state ||
    address.province ||
    address.municipality ||
    address.county;

  const district =
    address.city_district ||
    address.borough ||
    (address.suburb?.endsWith("구") ? address.suburb : undefined) ||
    (address.county?.endsWith("구") ? address.county : undefined) ||
    (address.town?.endsWith("구") ? address.town : undefined);

  if (!topLevelSource && !district) {
    return null;
  }

  const topLevel = topLevelSource ? normalizeTopLevelRegion(topLevelSource) : "";

  return uniqueJoin([topLevel, district]);
}

export async function reverseGeocodeToDistrict(
  latitude: number,
  longitude: number,
) {
  const url = new URL("https://nominatim.openstreetmap.org/reverse");
  url.searchParams.set("format", "jsonv2");
  url.searchParams.set("lat", String(latitude));
  url.searchParams.set("lon", String(longitude));
  url.searchParams.set("zoom", "14");
  url.searchParams.set("accept-language", "ko");

  const response = await fetch(url.toString(), {
    headers: {
      Accept: "application/json",
    },
  });

  if (!response.ok) {
    throw new Error("위치 주소를 불러오지 못했습니다.");
  }

  const data = (await response.json()) as ReverseGeocodeResponse;
  const districtName = formatDistrictAddress(data.address);

  if (!districtName) {
    throw new Error("구 단위 주소를 확인하지 못했습니다.");
  }

  return districtName;
}
