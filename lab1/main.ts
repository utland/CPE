interface User {
    userId: number; //PK
    login: string;
    password: string;
    adress: string;
    phone: string;
    email: string;
    photoUrl: string;
    cartId: number; //FK
    orders?: Order[]; //one-to-many
    reviews?: Review[] //one-to-many
}

enum Status {
    IN_PROCESS = "in process",
    CANCELED = "canceled",
    COMPLEDTED = "completed",
    WAITING = "waiting"
}

interface Order {
    orderId: number; //PK
    order_date: Date;
    status: Status;
    adress: string;
    userId: number; //FK
    orderProducts: OrderProduct[] //associative entity; one-to-many
}

interface OrderProduct {
    orderId: number; //FK
    productId: number; //FK
    price: number;
    amount: number
}

interface Product {
    productId: number;
    name: string;
    price: number;
    description: string;
    supplierId: number; //FK
    categoryId: number; //FK
    reviews?: Review[]; //one-to-many
    cartProducts?: CartProduct[]; //one-to-many
    orderProducts?: OrderProduct[]; //one-to-many

}

type evaluationType = 1 | 2 | 3 | 4 | 5;

interface Review {
    reviewId: number; //PK
    evaluation: evaluationType;
    text: string;
    date: Date;
    productId: number; //FK
    userId: number; //FK
}

interface Supllier {
    supplierId: number; //PK
    name: string;
    phone: string;
    email: string;
    logo: string;
    products?: Product[] //one-to-many
}

interface Category {
    categoryId: number; //PK
    name: string;
    products: Product[] //one-to-many
}

interface Cart {
    cartId: number;
    userId: number;
    cartProducts?: CartProduct[] //associative entity: one-to-many
}

interface CartProduct {
    cartId: number; //FK
    productId: number; //FK
    amount: number;
}