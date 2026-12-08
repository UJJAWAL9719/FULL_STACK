
import React, { useEffect, useState } from "react";

function OrderStatus() {
  const [status, setStatus] = useState("Waiting...");

  useEffect(() => {
    const eventSource = new EventSource(
      "BACKEND_URL/order-status"
    );

    eventSource.onmessage = (event) => {
      const data = JSON.parse(event.data);
      setStatus(data.status);
    };

    eventSource.onerror = () => {
      eventSource.close();
    };

    return () => eventSource.close();
  }, []);

  return (
    <div>
      <h2>Live Order Status</h2>
      <h3>{status}</h3>
    </div>
  );
}

export default OrderStatus;
