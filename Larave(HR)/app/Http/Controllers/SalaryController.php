<?php

namespace App\Http\Controllers;

use App\Models\Department;
use App\Models\Employee;
use App\Models\Salary;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\Validator;

class SalaryController extends Controller
{
    public function index()
    {
        $members = Salary::orderBy('id', 'DESC')->get();
        $employee = Employee::all();
        $department = Department::all();
        return response()->json([
            'status' => true,
            'message' => 'Members retrieved successfully',
            'data' => $members,
            'employee' => $employee,
            'department' => $department,
        ], 200);
    }
    public function getEmployeesByDepartment($departmentId)

    {
        // Only get employees where department_id matches
        $employees = Employee::where('department_id', $departmentId)->get();

        return response()->json([
            'status' => true,
            'message' => 'Employees retrieved successfully',
            'data' => $employees,
        ], 200);
    }
    public function getEmployeeSalary()
    {
        $employee = Auth::guard('employee')->user();

        // Get only salary records for the logged-in employee
        if (!$employee) {
            return response()->json([
                'status' => false,
                'message' => 'Employee not found',
            ], 404);
        }
        $salary = Salary::where('employee_id', $employee->id)
            ->orderBy('id', 'DESC')->with('employee') // Assuming you have a relationship defined in Leave_report model
            ->get();

        return response()->json([
            'status' => true,
            'message' => 'salary employee retrieved successfully',
            'data' => $salary,
        ], 200);
    }
    public function employeeAdminSalaryEmployee(string $id)
    {
        $salary = Salary::where('employee_id', $id)
            ->orderBy('id', 'DESC')->with('employee') // Assuming you have a relationship defined in Leave_report model
            ->get();

        if ($salary->isEmpty()) {
            return response()->json([
                'status' => false,
                'message' => "Salary not found for employee with id: {$id}",
            ], 404);
        }

        return response()->json([
            'status' => true,
            'message' => 'Salary employee retrieved successfully',
            'data' => $salary,
        ], 200);
    }

    public function store(Request $request)
    {
        $validator = Validator::make($request->all(), [
            'department_id' => 'required|exists:departments,id',
            'employee_id' => 'required|exists:employees,id',
            'bonus' => 'nullable|numeric',
            'deduction' => 'nullable|numeric',
            'salary_date' => 'required|date',
        ]);

        if ($validator->fails()) {
            return response()->json([
                'status' => false,
                'message' => 'Validation failed',
                'errors' => $validator->errors(),
            ], 422);
        }

        // Fetch employee's current basic salary
        $employee = Employee::find($request->employee_id);

        if (!$employee) {
            return response()->json([
                'status' => false,
                'message' => 'Employee not found',
            ], 404);
        }

        $employeeSalary = $employee->salary; // Use submitted salary
        $bonus = $request->bonus ?? 0;
        $deduction = $request->deduction ?? 0;

        // Calculate total_salary
        $total_salary = $employeeSalary + $bonus - $deduction;

        // Delete all previous salary records for this employee
        Salary::where('employee_id', $request->employee_id)->delete();

        // Insert into salaries table
        $salary = new Salary();
        $salary->department_id = $request->department_id;
        $salary->employee_id = $request->employee_id;
        $salary->bonus = $bonus;
        $salary->deduction = $deduction;
        $salary->total_salary = $total_salary;
        $salary->salary_date = $request->salary_date;
        $salary->save();
        // Update employee's salary to new total_salary
        return response()->json([
            'status' => true,
            'message' => 'Salary and employee updated successfully',
            'data' => $salary,
        ], 201);
    }

    /**
     * Display the specified member
     */
    public function getById(string $id)
    {
        $member = Salary::find($id);

        if (!$member) {
            return response()->json([
                'status' => false,
                'message' => "Member not found with id: {$id}",
            ], 404);
        }

        return response()->json([
            'status' => true,
            'message' => 'Member found successfully',
            'data' => $member,
        ], 200);
    }

    /**
     * Update the specified member
     */
    public function update(Request $request, string $id)
    {
        $validator = Validator::make($request->all(), [
            'name' => 'required|string|max:255',

        ]);

        if ($validator->fails()) {
            return response()->json([
                'status' => false,
                'message' => 'Validation failed',
                'errors' => $validator->errors(),
            ], 422);
        }

        $member = Salary::find($id);

        if (!$member) {
            return response()->json([
                'status' => false,
                'message' => "Member not found with id: {$id}",
            ], 404);
        }

        // Update basic fields
        $member->name = $request->name;
        $member->status = $request->des;


        $member->save();

        return response()->json([
            'status' => true,
            'message' => 'Member updated successfully',
            'data' => $member,
        ], 200);
    }

    /**
     * Remove the specified member
     */
    public function destroy(string $id)
    {
        $member = Salary::find($id);

        if (!$member) {
            return response()->json([
                'status' => false,
                'message' => "Member not found with id: {$id}",
            ], 404);
        }
        $member->delete();
        return response()->json([
            'status' => true,
            'message' => 'Member deleted successfully',
        ], 200);
    }
}
