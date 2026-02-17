<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Support\Facades\DB;

return new class extends Migration
{
    /**
     * Run the migrations.
     */
    public function up(): void
    {
       DB::unprepared("
        CREATE OR REPLACE FUNCTION archive_on_delete()
        RETURNS trigger AS $$
        BEGIN
            INSERT INTO archives (id, table_name, record_id, data, created_at)
            VALUES (
                nextval('archives_id_seq'),
                TG_TABLE_NAME,
                OLD.id::text,
                row_to_json(OLD),
                NOW()
            );
            RETURN OLD;
        END
        $$ LANGUAGE plpgsql;
       ");
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        DB::unprepared("
            DROP FUNCTION IF EXISTS archive_on_delete();
        ");
    }
};
