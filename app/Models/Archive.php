<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Archive extends Model
{
    protected $fillable = [
        "table_name",
        "record_id",
        "data",
        "archived_at"
    ];
}
