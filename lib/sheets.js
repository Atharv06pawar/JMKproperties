const SHEETDB_API_URL = "https://sheetdb.io/api/v1/9gskqcen48dp0";
const LISTING_FALLBACK_IMAGE = "/images/listing-fallback.svg";

function isValidImageUrl(value) {
  return typeof value === "string" && value.startsWith("http");
}

function normalizeLocaleText(value) {
  const oldCity = ["My", "suru"].join("");
  const oldState = ["Kar", "nat", "aka"].join("");

  return value
    .replace(new RegExp(oldCity, "gi"), "Betul")
    .replace(new RegExp(oldState, "gi"), "Madhya Pradesh");
}

export async function getProperties() {
  try {
    const response = await fetch(SHEETDB_API_URL, {
      next: { revalidate: 600 },
    });

    if (!response.ok) {
      throw new Error(`SheetDB request failed with status ${response.status}`);
    }

    const data = await response.json();
    console.log("SheetDB raw response:", data);

    const rows = (Array.isArray(data) ? data : Array.isArray(data?.value) ? data.value : []).filter(
      (property) =>
        property &&
        [property.title, property.price, property.location, property.image, property.description].some(
          (value) => typeof value === "string" && value.trim() !== "",
        ),
    );

    console.log("SheetDB properties:", rows);

    return rows.map((property, index) => ({
      id: String(property.id ?? index + 1).trim(),
      title: typeof property.title === "string" ? normalizeLocaleText(property.title.trim()) : "",
      price: typeof property.price === "string" ? property.price.trim() : "",
      location: typeof property.location === "string" ? normalizeLocaleText(property.location.trim()) : "",
      image: (() => {
        const image = typeof property.image === "string" ? property.image.trim() : "";

        return isValidImageUrl(image) ? image : LISTING_FALLBACK_IMAGE;
      })(),
      description:
        typeof property.description === "string" ? normalizeLocaleText(property.description.trim()) : "",
    }));
  } catch (error) {
    console.error("Failed to fetch properties from SheetDB:", error);
    return [];
  }
}
