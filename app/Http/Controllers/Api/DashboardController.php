<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use App\Models\Student;
use App\Models\Faculty;
use Illuminate\Support\Facades\DB;

class DashboardController extends Controller
{
    /**
     * Return aggregated counts used by the dashboard.
     * Response shape: { total_students: int, total_faculty: int, total_courses: int, total_departments: int }
     */
    public function stats(Request $request)
    {
        try {
            $totalStudents = Student::count();
        } catch (\Exception $e) {
            // If DB unavailable, return sample/0 values
            \Log::warning('Dashboard stats student count failed: '.$e->getMessage());
            $totalStudents = 0;
        }

        try {
            $totalFaculty = Faculty::count();
        } catch (\Exception $e) {
            \Log::warning('Dashboard stats faculty count failed: '.$e->getMessage());
            $totalFaculty = 0;
        }

        try {
            // Count distinct courses in students table
            $totalCourses = (int) Student::select('course')->distinct()->whereNotNull('course')->count();
        } catch (\Exception $e) {
            \Log::warning('Dashboard stats courses count failed: '.$e->getMessage());
            $totalCourses = 0;
        }

        try {
            $totalDepartments = (int) Student::select('department')->distinct()->whereNotNull('department')->count();
        } catch (\Exception $e) {
            \Log::warning('Dashboard stats departments count failed: '.$e->getMessage());
            $totalDepartments = 0;
        }

        return response()->json([
            'total_students' => $totalStudents,
            'total_faculty' => $totalFaculty,
            'total_courses' => $totalCourses,
            'total_departments' => $totalDepartments,
        ]);
    }
}
