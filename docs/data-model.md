Products
Users
Sales, 
Suspended Sales,
Orders,
Shifts

Products {
    id: string, 1
    name: string,  sweet
    price: number, 20
    quantity: number,
}

Users {
    id: string,
    name : string,
    password : string,
    role: string => admin, cashier,
    username: string,
    disabled: boolean
}

Sales {
    id: string, 
    products: [{id, quantity, price, totalPrice}],
    totalAmount: number,
    soldBy: string;
    soldAt: string;
    shiftid: string | null;
}

Shifts {
    id: string;
    userid: string;
    startTime: string;
    endTime: string;
}

SuspendedSales {
    id: string, 
    products: [{id, quantity}],
    totalAmount: number,
    soldBy: string;
    soldAt: string;
    shiftid: string | null;
}


Orders {
    id: string;
    code: string;
    products: [{id, quantity}],
    totalAmount: number,
}

