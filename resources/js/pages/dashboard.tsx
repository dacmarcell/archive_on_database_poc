import { Head } from '@inertiajs/react';
import { PlaceholderPattern } from '@/components/ui/placeholder-pattern';
import AppLayout from '@/layouts/app-layout';
import type { BreadcrumbItem } from '@/types';
import { dashboard } from '@/routes';
import useCustomers from '@/hooks/use-customers';

const breadcrumbs: BreadcrumbItem[] = [
    {
        title: 'Dashboard',
        href: dashboard().url,
    },
];

export default function Dashboard() {
    const { customersResponse } = useCustomers(true);

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="Dashboard" />
            <div className="flex h-full flex-1 flex-col gap-4 overflow-x-auto rounded-xl p-4">
                <div className="grid auto-rows-min gap-4 md:grid-cols-3">
                    {customersResponse?.data
                        ? customersResponse.data.map((customer) => {
                              return (
                                  <div
                                      key={customer.id}
                                      className="relative aspect-video overflow-hidden rounded-xl border border-sidebar-border/70 dark:border-sidebar-border"
                                  >
                                      <PlaceholderPattern className="absolute inset-0 size-full stroke-neutral-900/20 dark:stroke-neutral-100/20" />
                                      <div className="absolute inset-0 flex items-center justify-center">
                                          <span className="text-sm font-medium text-neutral-900/70 dark:text-neutral-100/70">
                                              {customer.name}
                                          </span>
                                      </div>
                                  </div>
                              );
                          })
                        : null}
                </div>
            </div>
        </AppLayout>
    );
}
