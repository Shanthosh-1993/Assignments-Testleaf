
class Order {

    // Properties
    productName: string;
    orderId: string;
    price: number;

    // Parameterized Constructor
    constructor(productName: string, orderId: string, price: number) {

        this.productName = productName;
        this.orderId = orderId;
        this.price = price;

        console.log(`Order created successfully for ${this.productName}`);
    }

    // Method to place order
    placeOrder(): void {
        console.log(`Order placed for ${this.productName} with order id ${this.orderId}`);
    }

    // Method to cancel order
    cancelOrder(): void {
        console.log(`Order cancelled for ${this.productName}`);
    }
}

// Object Creation
const order1 = new Order("iPhone 16", "ORD123", 85000);

// Calling Methods
order1.placeOrder();
order1.cancelOrder();