import { Head } from '@inertiajs/react';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { PlaceholderPattern } from '@/components/ui/placeholder-pattern';
import { Skeleton } from '@/components/ui/skeleton';
import AppLayout from '@/layouts/app-layout';
import type { BreadcrumbItem } from '@/types';
import useArchives from '@/hooks/use-archives';

const breadcrumbs: BreadcrumbItem[] = [
    {
        title: 'Archives',
        href: '/archives',
    },
];

function formatDate(dateString: string): string {
    const date = new Date(dateString);
    const day = String(date.getDate()).padStart(2, '0');
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const year = date.getFullYear();
    const hours = String(date.getHours()).padStart(2, '0');
    const minutes = String(date.getMinutes()).padStart(2, '0');

    return `${day}/${month}/${year}, ${hours}:${minutes}`;
}

export default function Archives() {
    const { archivesResponse } = useArchives(true);
    const archives = archivesResponse?.data ?? [];
    const isLoading = archivesResponse === null;

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="Archives" />
            <div className="flex h-full flex-1 flex-col gap-4 overflow-x-auto rounded-xl p-4">
                <Card>
                    <CardHeader className="flex flex-row items-center justify-between gap-2">
                        <CardTitle>Archives</CardTitle>
                        <Badge variant="secondary">
                            {isLoading
                                ? 'Loading...'
                                : `${archives.length} registr${archives.length !== 1 ? 'ies' : 'y'}`}
                        </Badge>
                    </CardHeader>
                    <CardContent>
                        {isLoading ? (
                            <div className="space-y-3">
                                {[...Array(4)].map((_, index) => (
                                    <div
                                        key={index}
                                        className="flex items-center gap-3 rounded-lg border p-3"
                                    >
                                        <Skeleton className="h-6 w-24" />
                                        <div className="flex-1 space-y-2">
                                            <Skeleton className="h-4 w-40" />
                                            <Skeleton className="h-3 w-56" />
                                        </div>
                                    </div>
                                ))}
                            </div>
                        ) : archives.length > 0 ? (
                            <div className="space-y-2">
                                {archives.map((archive, index) => (
                                    <div
                                        key={`${archive.table_name}-${archive.record_id}-${archive.archived_at}-${index}`}
                                        className="flex flex-col gap-2 rounded-lg border p-3 sm:flex-row sm:items-center sm:justify-between"
                                    >
                                        <div className="flex min-w-0 items-center gap-3">
                                            <Badge variant="secondary">
                                                {archive.table_name}
                                            </Badge>
                                            <div className="min-w-0">
                                                <p className="truncate text-sm font-medium">
                                                    Registry #
                                                    {archive.record_id}
                                                </p>
                                                <p className="truncate text-xs text-muted-foreground">
                                                    {formatDate(
                                                        archive.archived_at,
                                                    )}
                                                </p>
                                            </div>
                                        </div>
                                        <Badge variant="outline">
                                            Archived
                                        </Badge>
                                    </div>
                                ))}
                            </div>
                        ) : (
                            <div className="relative overflow-hidden rounded-xl border">
                                <PlaceholderPattern className="absolute inset-0 size-full stroke-neutral-900/20 dark:stroke-neutral-100/20" />
                                <div className="relative flex h-40 items-center justify-center">
                                    <p className="text-sm text-muted-foreground">
                                        No archives found.
                                    </p>
                                </div>
                            </div>
                        )}
                    </CardContent>
                </Card>
            </div>
        </AppLayout>
    );
}
