import { DemoControls, useDemoOrder } from "@features/order-demo";
import { OrderApiContext } from "@entities/order";
import { OrderPage } from "@pages";

export default function App() {
  const { api, orderId, scenario } = useDemoOrder();

  return (
    <OrderApiContext value={api}>
      <OrderPage orderId={orderId} footer={<DemoControls scenario={scenario} />} />
    </OrderApiContext>
  );
}
