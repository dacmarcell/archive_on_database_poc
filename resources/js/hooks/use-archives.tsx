import { Archive } from '@/types/archives';
import { FetchRecord } from '@/types/default-records';
import { useCallback, useEffect, useState } from 'react';

export default function useArchives(canFetch = false) {
    const [archivesResponse, setArchivesResponse] =
        useState<FetchRecord<Archive> | null>(null);

    const fetchArchives = useCallback(async () => {
        const response = await fetch('/api/archives');

        if (!response.ok) {
            throw new Error('Failed to fetch archives');
        }

        const data: FetchRecord<Archive> = await response.json();
        setArchivesResponse(data);

        return data;
    }, []);

    const deleteArchive = useCallback(async (id: number) => {
        const response = await fetch(`/api/archives/${id}`, {
            method: 'DELETE',
        });

        if (!response.ok) {
            throw new Error('Failed to delete archive');
        }
    }, []);

    useEffect(() => {
        if (canFetch) {
            fetchArchives();
        }
    }, [canFetch]);

    return { fetchArchives, deleteArchive, archivesResponse };
}
