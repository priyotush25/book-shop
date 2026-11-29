import Button from "./Button";

const Card = ({ book, onViewDetails, onAddToCart }) => {
  if (!book) return null;

  const {
    title,
    author,
    category,
    publisher,
    ISBN,
    price,
    description,
    image,
  } = book;

  const handleImageError = (e) => {
    e.currentTarget.style.display = "none";
  };

  return (
    <div className="max-w-sm rounded-xl border border-gray-200 bg-white shadow-sm overflow-hidden flex flex-col justify-between">
      <div>
        {image && (
          <img
            src={image}
            alt={title || "Book cover"}
            onError={handleImageError}
            className="h-48 w-full object-cover bg-gray-100"
          />
        )}

        <div className="p-4 space-y-2">
          <div className="flex items-center justify-between gap-2">
            {category && (
              <span className="inline-block rounded-full bg-blue-50 px-2.5 py-0.5 text-xs font-medium text-blue-700">
                {category}
              </span>
            )}
            {typeof price === "number" && (
              <span className="text-base font-bold text-gray-900">
                ৳{price}
              </span>
            )}
          </div>

          <h3 className="text-lg font-semibold text-gray-900 line-clamp-1">
            {title}
          </h3>

          {author && (
            <p className="text-sm font-medium text-gray-600">
              Author: {author}
            </p>
          )}

          {description && (
            <p className="text-sm text-gray-500 line-clamp-3">
              {description}
            </p>
          )}
        </div>
      </div>

      <div className="border-t border-gray-100 bg-gray-50 px-4 py-3 space-y-3">
        <div className="text-xs text-gray-500 space-y-1">
          {publisher && <p>Publisher: {publisher}</p>}
          {ISBN && <p>ISBN: {ISBN}</p>}
        </div>

        <div className="flex items-center gap-2">
          <Button
            variant="outline"
            className="flex-1"
            onClick={() => onViewDetails?.(book)}
          >
            Details
          </Button>
          <Button
            variant="primary"
            className="flex-1"
            onClick={() => onAddToCart?.(book)}
          >
            Add to Cart
          </Button>
        </div>
      </div>
    </div>
  );
};

export default Card;