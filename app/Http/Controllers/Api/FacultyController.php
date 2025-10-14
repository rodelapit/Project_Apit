<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use App\Models\Faculty;

class FacultyController extends Controller
{
    public function index()
    {
        return response()->json(Faculty::orderBy('created_at', 'desc')->get());
    }

    public function store(Request $request)
    {
        try {
            $data = $request->validate([
                'name' => 'required|string|max:255',
                'email' => 'required|email|unique:faculties,email',
                'phone' => 'nullable|string|max:50',
                'role' => 'nullable|string|max:255',
                'department' => 'nullable|string|max:255',
                'experience' => 'nullable|integer|min:0',
                // allow either a URL or a base64 data uri from the client preview
                'avatar' => 'nullable|string'
            ]);

            $faculty = Faculty::create($data);

            return response()->json($faculty, 201);
        } catch (\Illuminate\Validation\ValidationException $ve) {
            return response()->json(['message' => 'Validation failed', 'errors' => $ve->errors()], 422);
        } catch (\Exception $e) {
            // return JSON error so frontend won't try to parse an HTML error page
            return response()->json(['message' => 'Server error', 'error' => $e->getMessage()], 500);
        }
    }

    public function update(Request $request, $id)
    {
        try {
            $faculty = Faculty::findOrFail($id);

            $data = $request->validate([
                'name' => 'required|string|max:255',
                'email' => 'required|email|unique:faculties,email,'.$faculty->id,
                'phone' => 'nullable|string|max:50',
                'role' => 'nullable|string|max:255',
                'department' => 'nullable|string|max:255',
                'experience' => 'nullable|integer|min:0',
                'avatar' => 'nullable|string'
            ]);

            $faculty->update($data);

            return response()->json($faculty);
        } catch (\Illuminate\Validation\ValidationException $ve) {
            return response()->json(['message' => 'Validation failed', 'errors' => $ve->errors()], 422);
        } catch (\Exception $e) {
            return response()->json(['message' => 'Server error', 'error' => $e->getMessage()], 500);
        }
    }

    public function destroy($id)
    {
        try {
            $faculty = Faculty::findOrFail($id);
            $faculty->delete();
            return response()->json(['message' => 'Faculty deleted']);
        } catch (\Illuminate\Database\Eloquent\ModelNotFoundException $e) {
            return response()->json(['message' => 'Faculty not found'], 404);
        } catch (\Exception $e) {
            return response()->json(['message' => 'Server error', 'error' => $e->getMessage()], 500);
        }
    }
}
