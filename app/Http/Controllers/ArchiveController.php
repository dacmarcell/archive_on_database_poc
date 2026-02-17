<?php

namespace App\Http\Controllers;

use App\Models\Archive;

class ArchiveController extends Controller
{
    public function index()
    {
        return Archive::paginate(10);
    }

    public function destroy(Archive $archive)
    {
        $archive->delete();

        return response()->noContent();
    }
}
