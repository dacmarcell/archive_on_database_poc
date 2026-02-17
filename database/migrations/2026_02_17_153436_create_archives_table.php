<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Run the migrations.
     */
    public function up(): void
    {
        Schema::create('archives', function (Blueprint $table) {
            $table->id();
            $table->string("table_name");
            $table->string("record_id");
            $table->json("data");
            $table->timestampTz("archived_at")->useCurrent();
            $table->string("caused_by_table")->nullable();
            $table->string("caused_by_id")->nullable();
            $table->timestamps();
        });

        Schema::table("archives", function (Blueprint $table) {
            $table->index(["table_name", "record_id"]);
            $table->index("archived_at");
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('archives');
    }
};
