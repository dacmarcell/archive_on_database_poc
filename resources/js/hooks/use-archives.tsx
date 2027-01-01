import { useCallback, useEffect, useState } from 'react';
import { apiFetch } from '@/lib/api';
import type { Archive } from '@/types/archives';
import type { FetchRecord } from '@/types/default-records';

async function requestArchives(): Promise<FetchRecord<Archive>> {
    const response = await apiFetch('/api/archives');

    if (!response.ok) {
        throw new Error('Failed to fetch archives');
    }

    return response.json();
}

export default function useArchives(canFetch = false) {
    const [archivesResponse, setArchivesResponse] =
        useState<FetchRecord<Archive> | null>(null);

    const fetchArchives = useCallback(async () => {
        const data = await requestArchives();
        setArchivesResponse(data);

        return data;
    }, []);

    const deleteArchive = useCallback(async (id: number) => {
        const response = await apiFetch(`/api/archives/${id}`, {
            method: 'DELETE',
        });

        if (!response.ok) {
            throw new Error('Failed to delete archive');
        }
    }, []);

    useEffect(() => {
        if (!canFetch) {
            return;
        }

        let active = true;

        requestArchives()
            .then((data) => {
                if (active) {
                    setArchivesResponse(data);
                }
            })
            .catch(console.error);

        return () => {
            active = false;
        };
    }, [canFetch]);

    return { fetchArchives, deleteArchive, archivesResponse };
}
