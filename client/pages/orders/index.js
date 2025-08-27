const OrdersIndex = ({ orders }) => {
  return (
    <div>
      <h1>My Orders</h1>
      <ul className="list-group">
        {orders.map((order) => (
          <li className="list-group-item" key={order.id}>
            <div>{order.ticket.title}</div>
            <div>Price: ${order.ticket.price}</div>
            <div>Status: {order.status}</div>
          </li>
        ))}
      </ul>
    </div>
  );
};

OrdersIndex.getInitialProps = async (context, client, currentUser) => {
  if (!currentUser) {
    return { orders: [] };
  }

  const { data } = await client.get("/api/orders");

  return { orders: data };
};
export default OrdersIndex;
