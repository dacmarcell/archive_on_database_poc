export type Archive = {
    table_name: string;
    record_id: string;
    data: Record<string, unknown>;
    archived_at: string;
};
