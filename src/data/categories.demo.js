export const categories = Array.from({ length: 10 }, (_, c) => ({
  id: `cat-${c}`,
  title: `Category ${c + 1}`,
  products: Array.from({ length: 20 }, (_, i) => ({
    id: `cat-${c}-item-${i}`,
    image: `https://picsum.photos/seed/${c}-${i}/512/512`,
  })),
}))
