export type FetchRecord<T> = {
    current_page: number;
    data: T[];
    first_page_url: string;
    from: number;
    last_page: number;
    last_page_url: string;
    links: {
        url: string | null;
        label: string;
        page: string | null;
        active: boolean;
    }[];
    next_page_url: string | null;
    path: string;
    prev_page_url: string | null;
    to: number;
    total: number;
};
