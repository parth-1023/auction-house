interface Item {
    item_id: number; // Adjusted to match the field name
    name: string;
    image_url: string;
    max_price: number;
    published_date: string;
    description: string;
    expiration_date: string;
    is_buy_now: number;
}

interface ItemCardProps {
    item: Item;
    onClick: () => void;
    timeLeft?: string;
}

const ItemCard: React.FC<ItemCardProps> = ({ item, onClick, timeLeft }) => (
    <div
        key={item.item_id}
        className="border border-gray-300 rounded p-4 bg-white text-center transition transform hover:scale-105 hover:shadow-lg"
        onClick={onClick}
    >
        <img
            src={item.image_url}
            alt={item.name}
            className="w-full h-48 object-cover mb-4 rounded"
        />
        <p className="font-medium">{item.name}</p>
        {item.is_buy_now !== 0 && item.is_buy_now && (
            <p className="text-gray-500">Price: {item.max_price}$</p>
        )}
        {!item.is_buy_now && (
            <p className="text-gray-500">Initial Price: {item.max_price}$</p>
        )}
        <p className="text-gray-500">
            Published on: {new Date(item.published_date).toLocaleDateString()}
        </p>

        {item.is_buy_now !== 0 && item.is_buy_now && (
            <p className="text-green-500">Buy Now Available</p>
        )}
        {!item.is_buy_now && (
            <p className="text-gray-500">
                {item.expiration_date ? `Time left: ${timeLeft || "Calculating..."}` : ''}
            </p>
        )}
    </div>
);

export default ItemCard;