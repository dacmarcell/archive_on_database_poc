import { useCallback, useEffect, useState } from 'react';
import { apiFetch } from '@/lib/api';
import type { CreateCustomer, Customer } from '@/types/customers';
import type { FetchRecord } from '@/types/default-records';

async function requestCustomers(): Promise<FetchRecord<Customer>> {
    const response = await apiFetch('/api/customers');

    if (!response.ok) {
        throw new Error('Failed to fetch customers');
    }

    return response.json();
}

export default function useCustomers(canFetch = false) {
    const [customersResponse, setCustomersResponse] =
        useState<FetchRecord<Customer> | null>(null);

    const fetchCustomers = useCallback(async () => {
        const data = await requestCustomers();
        setCustomersResponse(data);

        return data;
    }, []);

    const fetchCustomer = useCallback(async (id: number) => {
        const response = await apiFetch(`/api/customers/${id}`);

        if (!response.ok) {
            throw new Error('Failed to fetch customer');
        }

        const data: Customer = await response.json();
        return data;
    }, []);

    const createCustomer = useCallback(async (payload: CreateCustomer) => {
        const response = await apiFetch('/api/customers', {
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
            const response = await apiFetch(`/api/customers/${id}`, {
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
        const response = await apiFetch(`/api/customers/${id}`, {
            method: 'DELETE',
        });

        if (!response.ok) {
            throw new Error('Failed to delete customer');
        }
    }, []);

    useEffect(() => {
        if (!canFetch) {
            return;
        }

        let active = true;

        requestCustomers()
            .then((data) => {
                if (active) {
                    setCustomersResponse(data);
                }
            })
            .catch(console.error);

        return () => {
            active = false;
        };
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
