// Define an enum for order status.
enum OrderStatus {
    Pending = "PENDING",
    Shipped = "SHIPPED",
    Delivered = "DELIVERED"
}

// Store an enum value.
let status1: OrderStatus = OrderStatus.Pending;

// Display the status.
console.log("Order Status:", status1);

// Update the status.
status1 = OrderStatus.Shipped;

console.log("Updated Status:", status1);