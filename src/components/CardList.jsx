import CardItem from "./CardItem";

export default function CardList({
  customersInfo,
  deleteCustomer,
  updateCustomer,
}) {
  return (
    <ul className="p-2">
      {customersInfo.map((customer) => (
        <CardItem
          key={customer.id}
          customerInfo={customer}
          deleteCustomer={deleteCustomer}
          updateCustomer={updateCustomer}
        />
      ))}
    </ul>
  );
}
