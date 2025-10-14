<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use App\Models\Student;

class StudentController extends Controller
{
    public function index()
    {
        return response()->json(Student::orderBy('created_at', 'desc')->get());
    }

    public function store(Request $request)
    {
        try {
            $data = $request->validate([
                'first_name' => 'required|string|max:255',
                'last_name' => 'required|string|max:255',
                'email' => 'required|email|unique:student,email',
                'student_id' => 'required|string|unique:student,student_id',
                'course' => 'nullable|string|max:255',
                'department' => 'nullable|string|max:255',
                'year_level' => 'nullable|string|max:50',
                'avatar' => 'nullable|string'
            ]);

            $student = Student::create($data);

            return response()->json($student, 201);
        } catch (\Illuminate\Validation\ValidationException $ve) {
            return response()->json(['message' => 'Validation failed', 'errors' => $ve->errors()], 422);
        } catch (\Exception $e) {
            return response()->json(['message' => 'Server error', 'error' => $e->getMessage()], 500);
        }
    }

    public function update(Request $request, $id)
    {
        try {
            $student = Student::findOrFail($id);

            $data = $request->validate([
                'first_name' => 'required|string|max:255',
                'last_name' => 'required|string|max:255',
                'email' => 'required|email|unique:student,email,'.$student->id,
                'student_id' => 'required|string|unique:student,student_id,'.$student->id,
                'course' => 'nullable|string|max:255',
                'department' => 'nullable|string|max:255',
                'year_level' => 'nullable|string|max:50',
                'avatar' => 'nullable|string'
            ]);

            $student->update($data);

            return response()->json($student);
        } catch (\Illuminate\Validation\ValidationException $ve) {
            return response()->json(['message' => 'Validation failed', 'errors' => $ve->errors()], 422);
        } catch (\Exception $e) {
            return response()->json(['message' => 'Server error', 'error' => $e->getMessage()], 500);
        }
    }

    /**
     * Return counts of students grouped by course.
     * Response shape: { labels: [...], data: [...], colors: [...] }
     */
    public function countsPerCourse(\Illuminate\Http\Request $request)
    {
        $department = $request->query('department');

        try {
            // Group by course and count, optionally scoped to department
            $query = Student::select('course', \DB::raw('count(*) as total'))
                ->groupBy('course')
                ->orderBy('total', 'desc');

            if ($department) {
                $query->where('department', $department);
            }

            $rows = $query->get();

            $labels = $rows->pluck('course')->map(function ($c) {
                return $c ?: 'Unknown';
            })->toArray();

            $data = $rows->pluck('total')->toArray();
        } catch (\Exception $e) {
            // If DB is not configured in the environment (common in fresh checkouts),
            // fall back to sample data so the frontend can still render during development.
            \Log::warning('countsPerCourse DB query failed, returning sample data: '.$e->getMessage());
            $labels = ["BSIT","BSCS","BSEMC-DA","BSEMC-GD","BLIS"];
            $data = [80,60,40,30,10];
        }

        // Simple deterministic palette, will repeat if more labels exist
        $palette = ["#F87171","#60A5FA","#34D399","#FBBF24","#F472B6","#93C5FD","#6EE7B7","#FCD34D","#FCA5A5","#818CF8","#F9A8D4","#A7F3D0","#FDE68A","#BFDBFE"];
        $colors = [];
        for ($i = 0; $i < count($labels); $i++) {
            $colors[] = $palette[$i % count($palette)];
        }

        return response()->json([
            'labels' => $labels,
            'data' => $data,
            'colors' => $colors,
        ]);
    }

    /**
     * Return a list of distinct departments for use in UI dropdowns.
     * Response: { departments: [...] }
     */
    public function departments()
    {
        try {
            $rows = Student::select('department')
                ->distinct()
                ->whereNotNull('department')
                ->orderBy('department')
                ->pluck('department')
                ->toArray();
            if (empty($rows)) {
                // If no rows, still return a sensible sample list
                $rows = ["AP","ASP","BAP","CJEP","CSP","ETP","NP","TEP","THMP"];
            }
        } catch (\Exception $e) {
            \Log::warning('departments list failed, returning sample list: '.$e->getMessage());
            $rows = ["AP","ASP","BAP","CJEP","CSP","ETP","NP","TEP","THMP"];
        }

        return response()->json(['departments' => $rows]);
    }

    /**
     * Remove the specified student from storage.
     *
     * @param  int  $id
     * @return \Illuminate\Http\JsonResponse
     */
    public function destroy($id)
    {
        try {
            $student = Student::findOrFail($id);
            $student->delete();
            return response()->json(null, 204);
        } catch (\Exception $e) {
            return response()->json(['message' => 'Server error', 'error' => $e->getMessage()], 500);
        }
    }
}
