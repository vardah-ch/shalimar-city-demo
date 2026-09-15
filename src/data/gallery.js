// ============================================================
// GALLERY DATA
// Replace `placeholder: true` items with real photo URLs once
// the developer supplies assets. Categories match the filter
// tabs on the Gallery page.
// ============================================================

const categories = ["Development", "Projects", "Roads", "Community", "Events", "Lifestyle"];

const makeItems = () => {
  const items = [];
  let id = 1;
  categories.forEach((cat) => {
    for (let i = 1; i <= 4; i++) {
      items.push({
        id: id++,
        category: cat,
        title: `${cat} — Photo ${i}`,
        placeholder: true,
      });
    }
  });
  return items;
};

export const galleryCategories = ["All", ...categories];
export const galleryItems = makeItems();

export default galleryItems;
