import {
  PayPalButtons,
  PayPalScriptProvider,
} from "@paypal/react-paypal-js";

const PayPalButton = ({ amount, onSuccess, onError }) => {

  return (
    <PayPalScriptProvider
      options={{
        "client-id": import.meta.env.VITE_PAYPAL_CLIENT_ID,
        currency: "USD",
      }}
    >
      <PayPalButtons
        style={{ layout: "vertical" }}
        createOrder={(data, actions) => {
          console.log("PayPal createOrder", { amount, data });
          return actions.order.create({
            purchase_units: [
              {
                amount: {
                  currency_code: "USD",
                  value: Number(amount).toFixed(2),
                },
              },
            ],
          });
        }}
        onApprove={(data, actions) => {
          console.log("PayPal onApprove", data);
          return actions.order.capture().then((details) => {
            console.log("PayPal capture success", details);
            onSuccess(details);
          });
        }}
        onError={(err) => {
          console.error("PayPal onError", err);
          onError(err);
        }}
      />
    </PayPalScriptProvider>
  );
};

export default PayPalButton;