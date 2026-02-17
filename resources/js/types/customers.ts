export type Customer = {
    id: number;
    name: string;
    email: string;
    avatar_url: string | null;
    created_at: Date;
    updated_at: Date;
};

export type CreateCustomer = Pick<Customer, 'name' | 'email' | 'avatar_url'>;
