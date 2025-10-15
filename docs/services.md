Database:
pos-db (localstorage => indexedDB)

Tables/Data models

Products
Users
Sales, 
Suspended Sales,
Orders,
Shifts


Products {
    addProduct()
    updateProduct,
    deleteProduct
    getProductById,
    getProductsByName() []
}

Users {
    createUser,
    loginUser,
    disableUser,
    getAllUsers,
    getUserById,
    updateUser,
}

Shifts {
    startShift(userId),
    endShift(userId),
    getActiveShift(userId),
    getAllUserShifts(),
    getAllShifts(),
    getShiftById
}

Sales {
    createSale,
    getSaleById,
    getAllSales,
    getAllUserSales,
}

SuspendedSales {
    createSuspendedSale,
    resumeSuspendedSale,
    getAllUserSuspendedSale,
}

Orders {
    createOrder,
    getOrderById,
    getOrderByCode,
    updateOrder,
}