<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Student extends Model
{
    // Migration creates table named `student` (singular)
    protected $table = 'student';

    // Mass assignable fields used by the controller
    protected $fillable = [
        'first_name',
        'last_name',
        'middle_name',
        'email',
        'student_id',
        'course',
        'department',
        'year_level',
        'avatar',
        'contact',
        'address',
        'city',
        'zip',
        'sex',
        'dob',
        'age',
        'date_enrolled',
        'status',
    ];
}
