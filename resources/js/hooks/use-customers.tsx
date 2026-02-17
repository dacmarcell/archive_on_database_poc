import { CreateCustomer, Customer } from '@/types/customers';
import { FetchRecord } from '@/types/default-records';
import { useCallback, useEffect, useState } from 'react';

export default function useCustomers(canFetch = false) {
    const [customersResponse, setCustomersResponse] =
        useState<FetchRecord<Customer> | null>(null);

    const fetchCustomers = useCallback(async () => {
        const response = await fetch('/api/customers');

        if (!response.ok) {
            throw new Error('Failed to fetch customers');
        }

        const data: FetchRecord<Customer> = await response.json();
        setCustomersResponse(data);

        return data;
    }, []);

    const fetchCustomer = useCallback(async (id: number) => {
        const response = await fetch(`/api/customers/${id}`);

        if (!response.ok) {
            throw new Error('Failed to fetch customer');
        }

        const data: Customer = await response.json();
        return data;
    }, []);

    const createCustomer = useCallback(async (payload: CreateCustomer) => {
        const response = await fetch('/api/customers', {
            method: 'POST',
            body: JSON.stringify(payload),
        });

        if (!response.ok) {
            throw new Error('Failed to create customer');
        }

        const data: Customer = await response.json();
        return data;
    }, []);

    const updateCustomer = useCallback(
        async (id: number, payload: Partial<CreateCustomer>) => {
            const response = await fetch(`/api/customers/${id}`, {
                method: 'PUT',
                body: JSON.stringify(payload),
            });

            if (!response.ok) {
                throw new Error('Failed to update customer');
            }

            const data: Customer = await response.json();
            return data;
        },
        [],
    );

    const deleteCustomer = useCallback(async (id: number) => {
        const response = await fetch(`/api/customers/${id}`, {
            method: 'DELETE',
        });

        if (!response.ok) {
            throw new Error('Failed to delete customer');
        }
    }, []);

    useEffect(() => {
        if (canFetch) {
            fetchCustomers();
        }
    }, [canFetch]);

    return {
        fetchCustomers,
        fetchCustomer,
        createCustomer,
        updateCustomer,
        deleteCustomer,

        customersResponse,
    };
}
