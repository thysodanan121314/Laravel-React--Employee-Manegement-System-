<?php

namespace App\Http\Controllers;

use App\Models\Department;
use App\Models\Employee;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\Validator;

class EmployeeController extends Controller
{
    public function employeeProfile(){
        $employee = Auth::guard('employee')->user();
        $profile = Employee::where('id', $employee->id)->first();
        return response()->json([
            'status' => true,
            'message' => 'Employee profile retrieved successfully',
            'data' => $profile,
        ], 200);
    }
    public function employeeAdminProfile(string $id){
        $profile = Employee::where('id', $id)->first();
        if (!$profile) {
            return response()->json([
                'status' => false,
                'message' => "Employee not found with id: {$id}",
            ], 404);
        }
        return response()->json([
            'status' => true,
            'message' => 'Employee profile retrieved successfully',
            'data' => $profile,
        ], 200);
    }
       public function index()
       {
        $employees = Employee::orderBy('id', 'DESC')->with('department')->get();
        $department = Department::orderBy('id', 'DESC')->get();
        if ($employees->isEmpty()) {
            return response()->json([
                'status' => false,
                'message' => 'No employees found',
            ], 404);
        } 
        return response()->json([
            'status' => true,
            'message' => 'Employees retrieved successfully',
            'data' => $employees,
            'department' => $department,
        ], 200);
    }
    
    // Store a new employee
    public function store(Request $request)
    {
        $validator = Validator::make($request->all(), [
            // 'employee_id'      => 'required|unique:employees,employee_id',
            // 'name'             => 'required|string|max:255',
            // 'email'            => 'required|email|unique:employees,email',
            // 'gender'           => 'required|string',
            // 'designation'      => 'required|string',
            // 'salary'           => 'required|numeric',
            // 'role'             => 'required|string',
            // 'date'             => 'required|date',
            // 'marital_status'   => 'required|string',
            // 'department'       => 'required|string',
            // 'password'         => 'required|string|min:6',
            // 'department_id'    => 'required|exists:departments,id',
            // 'image'            => 'nullable|image|max:2048', // optional image validation
        ]);

        if ($validator->fails()) {
            return response()->json([
                'status' => false,
                'message' => 'Validation failed',
                'errors' => $validator->errors(),
            ], 422);
        }

        $employee = new Employee();
        $employee->employee_id = $request->employee_id;
        $employee->name = $request->name;
        $employee->email = $request->email;
        $employee->gender = $request->gender;
        $employee->designation = $request->designation;
        $employee->salary = $request->salary;
        $employee->role = $request->role;
        $employee->date = $request->date;
        $employee->marital_status = $request->marital_status;
        $employee->password = bcrypt($request->password);
        $employee->department_id= $request->department_id;
       // ... previous code ...

if ($request->hasFile('image')) {
    $file = $request->file('image');
    $fileName = rand(0,999999999).'.'.$file->getClientOriginalExtension();
    $file->move(public_path('uploads'), $fileName);
    $employee->image = "http://127.0.0.1:8000/uploads/$fileName";
} else {
    $employee->image = null; // or a default image URL
}
    
$employee->save();
    
        return response()->json([
            'status' => true,
            'message' => 'Employee created successfully',
            'data' => $employee,
        ], 201);
    
    }
    // Display a single employee
    public function getById(string $id)
    {
        $employee = Employee::find($id);

        if (!$employee) {
            return response()->json([
                'status' => false,
                'message' => "Employee not found with id: {$id}",
            ], 404);
        }

        return response()->json([
            'status' => true,
            'message' => 'Employee found successfully',
            'data' => $employee,
        ], 200);
    }

    // Update an employee
 public function update(Request $request, string $id)
{
    $employee = Employee::find($id);

    if (!$employee) {
        return response()->json([
            'status' => false,
            'message' => "Employee not found with id: {$id}",
        ], 404);
    }

    $validator = Validator::make($request->all(), [
        // 'employee_id'      => 'sometimes|required|unique:employees,employee_id,'.$id,
        // 'name'             => 'sometimes|required|string|max:255',
        // 'email'            => 'sometimes|required|email|unique:employees,email,'.$id,
        // 'gender'           => 'sometimes|required|string',
        // 'designation'      => 'sometimes|required|string',
        // 'salary'           => 'sometimes|required|numeric',
        // 'role'             => 'sometimes|required|string',
        // 'date'             => 'sometimes|required|date',
        // 'marital_status'   => 'sometimes|required|string',
        // 'department'       => 'sometimes|required|string',
        // 'password'         => 'nullable|string|min:6',
        // 'department_id'    => 'sometimes|required|exists:departments,id',
        // 'image'            => 'nullable|image|max:2048',
    ]);

    if ($validator->fails()) {
        return response()->json([
            'status' => false,
            'message' => 'Validation failed',
            'errors' => $validator->errors(),
        ], 422);
    }

    // Update fields if provided in request
    foreach ([
        'employee_id', 'name', 'email', 'gender', 'designation', 'salary', 'role',
        'date', 'marital_status', 'department_id'
    ] as $field) {
        if ($request->has($field)) {
            $employee->$field = $request->$field;
        }
    }

    // Update password if provided
    if ($request->filled('password')) {
        $employee->password = bcrypt($request->password);
    }

    // Handle image update (same as store logic)
    if ($request->hasFile('image')) {
        $file = $request->file('image');
        $fileName = rand(0,999999999).'.'.$file->getClientOriginalExtension();
        $file->move(public_path('uploads'), $fileName);
        $employee->image = "http://127.0.0.1:8000/uploads/$fileName";
    }
    // Optionally, if you want to set image to null when no file is sent:
    // else {
    //     $employee->image = null; // or keep the old image if you prefer
    // }

    $employee->save();

    return response()->json([
        'status' => true,
        'message' => 'Employee updated successfully',
        'data' => $employee,
    ], 200);
}

    // Delete an employee
    public function destroy(string $id)
    {
        $employee = Employee::find($id);

        if (!$employee) {
            return response()->json([
                'status' => false,
                'message' => "Employee not found with id: {$id}",
            ], 404);
        }
        $employee->delete();
        return response()->json([
            'status' => true,
            'message' => 'Employee deleted successfully',
        ], 200);
    }
}

