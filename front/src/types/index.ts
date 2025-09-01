interface ICategory {
    id: number;
    name: string;
    products?: IProduct[];
}

interface IOrder {
    id: number;
    status: string;
    date: Date;
    user: IUser;
    products: IProduct[];
}


interface IProduct {
    id: number;
    name: string;
    description: string;
    price: number;
    stock: number;
    image: string;
    categoryId: number;
    // category: ICategory;
}

enum eRole {
    ADMIN = "admin",
    USER = "user"
}

interface IUser {
    id: number;
    name: string;
    email: string;
    address: string;
    phone: string;
    role: eRole;
    credential: Credential;
    orders: IOrder[];
}

type Params<T>= Promise<T>;
type SearchParams<T>= Promise<T>;

////////// llevar al servicio de fetch 
interface CreateOrderDto { // post
    userId: number;
    products: number[];
}

interface LoginUserDto {  // post
    email: string
    password: string
}



interface RegisterUserDto { //post
    name: string
    email: string
    password: string
    address: string
    phone: string
}


