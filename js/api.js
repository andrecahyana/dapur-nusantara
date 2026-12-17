// DummyJSON Recipes hanya berisi resep makanan — tidak ada kosmetik/elektronik.
const API_URL = "https://dummyjson.com/recipes?limit=30";

function determineCategory(recipe) {
  const name = (recipe.name || "").toLowerCase();
  const tags = (recipe.tags || []).join(" ").toLowerCase();
  const mealTypes = (recipe.mealType || []).map((m) => m.toLowerCase());

  // ===== 1. CAMILAN dulu (paling sering salah tangkap) =====
  const snackKeywords = /cookie|cookies|cake|brownie|pudding|donut|biscuit|waffle|pastry|muffin|ice cream|dessert|pancake|pie|tart|candy|chocolate|snack/;
  if (
    mealTypes.includes("dessert") ||
    snackKeywords.test(name) ||
    snackKeywords.test(tags)
  ) {
    return "Camilan";
  }

  // ===== 2. MAKANAN (pizza, chicken, pasta, rice, dll) =====
  const foodKeywords = /pizza|pasta|spaghetti|lasagna|risotto|rice|biryani|chicken|beef|pork|fish|salmon|soup|stew|salad|sandwich|burger|taco|burrito|curry|noodle|ramen|sushi|steak|kebab|omelette|frittata|roast|grill|bake|fried|meat/;
  if (foodKeywords.test(name)) {
    return "Makanan";
  }

  // ===== 3. MINUMAN (cek nama produk saja, jangan pakai "water"/"milk") =====
  const drinkKeywords = /drink|juice|coffee|tea|smoothie|milkshake|lassi|beverage|lemonade|soda|cocktail|mocktail|shake|latte|espresso|mojito|cola|caipirinha|sangria|margarita|punch/;
  if (drinkKeywords.test(name)) {
    return "Minuman";
  }

  // ===== 4. Default: Makanan =====
  return "Makanan";
}

function estimateDemoPrice(recipe) {
  // Harga simulasi dalam Rupiah. Ganti dengan harga UMKM asli sebelum publikasi.
  return 12000 + ((recipe.id * 1700) % 38000);
}

export async function getProducts() {
  const response = await fetch(API_URL);
  if (!response.ok) {
    throw new Error(`Permintaan API resep gagal (${response.status})`);
  }

  const data = await response.json();
  if (!Array.isArray(data.recipes)) {
    throw new Error("Respons API tidak memiliki daftar resep yang valid.");
  }

  return data.recipes.map((recipe) => {
    // KEPUTUSAN BISNIS: stok 0 tetap ditampilkan, tombol pesan di-disable.
    const stock = recipe.id % 7 === 0 ? 0 : 5 + (recipe.id % 16);

    return {
      id: recipe.id,
      name: recipe.name,
      description: `${recipe.cuisine || "Hidangan"} • ${recipe.prepTimeMinutes || 0} menit persiapan`,
      price: estimateDemoPrice(recipe),
      image: recipe.image,
      category: determineCategory(recipe),
      stock,
      available: stock > 0
    };
  });
}