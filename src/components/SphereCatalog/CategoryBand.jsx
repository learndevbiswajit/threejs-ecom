import ProductItem from './ProductItem'

export default function CategoryBand({
  category,
  categoryIndex,
  categoryCount,
  radius,
}) {
  return (
    <>
      {category.products.map((product, i) => (
        <ProductItem
          key={product.id}
          image={product.image}
          radius={radius}
          categoryIndex={categoryIndex}
          categoryCount={categoryCount}
          itemIndex={i}
          itemCount={category.products.length}
        />
      ))}
    </>
  )
}
