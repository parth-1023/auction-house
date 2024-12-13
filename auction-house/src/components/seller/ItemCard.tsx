import React from 'react';

const ItemCard = ({ item, actions, onAction }) => {
  const { id, name, image_url, description, highest_bid, status, is_buy_now, initial_price } = item;

  console.log('ItemCard', item);
  return (
    <div className="flex items-center p-4 bg-gray-50 rounded-lg shadow-sm border border-gray-200">
      {/* Image */}
      <div className="w-24 h-24 flex-shrink-0 rounded-full overflow-hidden mr-4">
        <img src={image_url} alt={name} className="object-cover w-full h-full" />
      </div>

      {/* Item Details */}
      <div className="flex-grow">
        <h3 className="text-lg font-medium">{name}</h3>
        <p className="text-gray-500">{description}</p>
        {is_buy_now !== 0 && is_buy_now && (
          <p className="text-green-500">Buy Now Available</p>
        )}
        {!is_buy_now && (
          <p className="text-gray-700 font-semibold">
            {highest_bid ? `Highest Bid: ${highest_bid}$` : 'No bids yet'}
          </p>
        )}
        {(
          <p className="text-gray-700 font-semibold">
            {is_buy_now ? `Price: ${initial_price}$` : `Initial Price: ${initial_price}$`}
          </p>
        )}
      </div>

      {/* Render buttons only if actions are provided */}
      {actions && actions.length > 0 && (
        <div className="flex space-x-2">
          {actions.map(action => (
            <button
              key={action.type}
              onClick={() => onAction(id, action.type)}
              className={`px-5 py-2.5 text-sm font-semibold rounded-full transition duration-200 transform hover:scale-105 focus:outline-none focus:ring-2 focus:ring-offset-2 ${action.type === 'publish' ? 'bg-green-500 text-white hover:bg-green-600 focus:ring-green-500' :
                action.type === 'edit' ? 'bg-yellow-500 text-white hover:bg-yellow-600 focus:ring-yellow-500' :
                  action.type === 'archive' ? 'bg-gray-500 text-white hover:bg-gray-600 focus:ring-gray-500' :
                    action.type === 'remove' ? 'bg-red-500 text-white hover:bg-red-600 focus:ring-red-500' :
                      'bg-blue-500 text-white hover:bg-blue-600 focus:ring-blue-500' // Default for any other action
                } shadow-md hover:shadow-lg`}
              style={{ display: status === 'reqfrozen' ? 'none' : 'block' }}
            >
              {action.text}
            </button>
          ))}
        </div>

      )}
    </div>
  );
};

export default ItemCard;
