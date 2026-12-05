
const ProductSkeleton = () => {
  return (
    <div className="flex flex-col animate-pulse">
      {/* Image Skeleton */}
      <div className="w-full aspect-[3/4] bg-zinc-200 rounded-sm" />

      {/* Product Details */}
      <div className="pt-3 flex flex-col gap-2">
        <div className="h-3 w-3/4 bg-zinc-200 rounded-sm" />
        <div className="h-2.5 w-1/2 bg-zinc-200 rounded-sm" />
        <div className="h-3 w-1/4 bg-zinc-200 rounded-sm mt-1" />
      </div>
    </div>
  );
};

export default ProductSkeleton;
