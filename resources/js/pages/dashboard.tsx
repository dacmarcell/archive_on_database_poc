import { Head } from '@inertiajs/react';
import { Trash2 } from 'lucide-react';
import { useState } from 'react';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogFooter,
    DialogHeader,
    DialogTitle,
} from '@/components/ui/dialog';
import { PlaceholderPattern } from '@/components/ui/placeholder-pattern';
import { Skeleton } from '@/components/ui/skeleton';
import AppLayout from '@/layouts/app-layout';
import { dashboard } from '@/routes';
import type { BreadcrumbItem } from '@/types';
import type { Customer } from '@/types/customers';
import useCustomers from '@/hooks/use-customers';

const breadcrumbs: BreadcrumbItem[] = [
    {
        title: 'Dashboard',
        href: dashboard().url,
    },
];

export default function Dashboard() {
    const { customersResponse, deleteCustomer, fetchCustomers } =
        useCustomers(true);
    const customers = customersResponse?.data ?? [];
    const isLoading = customersResponse === null;
    const [isDeleteOpen, setIsDeleteOpen] = useState(false);
    const [customerToDelete, setCustomerToDelete] = useState<Customer | null>(
        null,
    );
    const [isDeleting, setIsDeleting] = useState(false);

    const openDeleteModal = (customer: Customer) => {
        setCustomerToDelete(customer);
        setIsDeleteOpen(true);
    };

    const closeDeleteModal = () => {
        if (isDeleting) {
            return;
        }
        setIsDeleteOpen(false);
        setCustomerToDelete(null);
    };

    const handleConfirmDelete = async () => {
        if (!customerToDelete) {
            return;
        }

        setIsDeleting(true);
        try {
            await deleteCustomer(customerToDelete.id);
            await fetchCustomers();
        } catch (error) {
            console.error(error);
        } finally {
            setIsDeleting(false);
            setIsDeleteOpen(false);
            setCustomerToDelete(null);
        }
    };

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="Dashboard" />

            <div className="flex h-full flex-1 flex-col gap-4 overflow-x-auto rounded-xl p-4">
                <Card>
                    <CardHeader className="flex flex-row items-center justify-between gap-2">
                        <CardTitle>Customers</CardTitle>
                        <Badge variant="secondary">
                            {isLoading
                                ? 'Loading...'
                                : `${customers.length} registr${customers.length !== 1 ? 'ies' : 'y'}`}
                        </Badge>
                    </CardHeader>

                    <CardContent>
                        <>
                            {isLoading ? (
                                <div className="space-y-3">
                                    {[...Array(4)].map((_, index) => (
                                        <div
                                            key={index}
                                            className="flex items-center gap-3 rounded-lg border p-3"
                                        >
                                            <Skeleton className="size-10 rounded-full" />
                                            <div className="flex-1 space-y-2">
                                                <Skeleton className="h-4 w-48" />
                                                <Skeleton className="h-3 w-64" />
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            ) : customers.length > 0 ? (
                                <div className="space-y-2">
                                    {customers.map((customer) => (
                                        <div
                                            key={customer.id}
                                            className="flex items-center justify-between rounded-lg border p-3"
                                        >
                                            <div className="flex min-w-0 items-center gap-3">
                                                <Avatar className="size-10">
                                                    <AvatarImage
                                                        src={
                                                            customer.avatar_url ??
                                                            undefined
                                                        }
                                                        alt={customer.name}
                                                    />
                                                    <AvatarFallback>
                                                        {customer.name
                                                            .split(' ')
                                                            .map(
                                                                (part) =>
                                                                    part[0],
                                                            )
                                                            .join('')
                                                            .slice(0, 2)
                                                            .toUpperCase()}
                                                    </AvatarFallback>
                                                </Avatar>

                                                <div className="min-w-0">
                                                    <p className="truncate text-sm font-medium">
                                                        {customer.name}
                                                    </p>
                                                    <p className="truncate text-xs text-muted-foreground">
                                                        {customer.email}
                                                    </p>
                                                </div>
                                            </div>

                                            <div className="flex items-center gap-2">
                                                <Badge variant="outline">
                                                    #{customer.id}
                                                </Badge>
                                                <Button
                                                    type="button"
                                                    variant="ghost"
                                                    size="icon"
                                                    className="text-destructive hover:text-destructive"
                                                    onClick={() =>
                                                        openDeleteModal(
                                                            customer,
                                                        )
                                                    }
                                                    aria-label={`Delete ${customer.name}`}
                                                >
                                                    <Trash2 className="size-4" />
                                                </Button>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            ) : (
                                <div className="relative overflow-hidden rounded-xl border">
                                    <PlaceholderPattern className="absolute inset-0 size-full stroke-neutral-900/20 dark:stroke-neutral-100/20" />
                                    <div className="relative flex h-40 items-center justify-center">
                                        <p className="text-sm text-muted-foreground">
                                            No customers registered.
                                        </p>
                                    </div>
                                </div>
                            )}

                            <Dialog
                                open={isDeleteOpen}
                                onOpenChange={(open) =>
                                    open
                                        ? setIsDeleteOpen(true)
                                        : closeDeleteModal()
                                }
                            >
                                <DialogContent>
                                    <DialogHeader>
                                        <DialogTitle>
                                            Confirmar exclusao
                                        </DialogTitle>
                                        <DialogDescription>
                                            {customerToDelete
                                                ? `Tem certeza que deseja excluir ${customerToDelete.name}? Essa acao nao pode ser desfeita.`
                                                : 'Tem certeza que deseja excluir este customer?'}
                                        </DialogDescription>
                                    </DialogHeader>
                                    <DialogFooter>
                                        <Button
                                            type="button"
                                            variant="outline"
                                            onClick={closeDeleteModal}
                                            disabled={isDeleting}
                                        >
                                            Cancelar
                                        </Button>
                                        <Button
                                            type="button"
                                            variant="destructive"
                                            onClick={handleConfirmDelete}
                                            disabled={isDeleting}
                                        >
                                            {isDeleting
                                                ? 'Excluindo...'
                                                : 'Excluir'}
                                        </Button>
                                    </DialogFooter>
                                </DialogContent>
                            </Dialog>
                        </>
                    </CardContent>
                </Card>
            </div>
        </AppLayout>
    );
}
