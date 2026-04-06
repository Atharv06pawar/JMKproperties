const SHEETDB_API_URL = "https://sheetdb.io/api/v1/x2s5ee3sparu1";

const fallbackImages = [
  "/images/listing-villa.svg",
  "/images/listing-apartment.svg",
  "/images/listing-investment.svg",
  "/images/listing-home.svg",
];

function isValidImageUrl(value) {
  return typeof value === "string" && value.startsWith("http");
}

export async function getProperties() {
  try {
    const response = await fetch(SHEETDB_API_URL, {
      next: { revalidate: 60 },
    });

    if (!response.ok) {
      throw new Error(`SheetDB request failed with status ${response.status}`);
    }

    const data = await response.json();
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
      title: typeof property.title === "string" ? property.title.trim() : "",
      price: typeof property.price === "string" ? property.price.trim() : "",
      location: typeof property.location === "string" ? property.location.trim() : "",
      image: (() => {
        const image = property.image ? property.image.trim() : null;

        return isValidImageUrl(image) ? image : fallbackImages[index % fallbackImages.length];
      })(),
      description: typeof property.description === "string" ? property.description.trim() : "",
    }));
  } catch (error) {
    console.error("Failed to fetch properties from SheetDB:", error);
    return [];
  }
}
