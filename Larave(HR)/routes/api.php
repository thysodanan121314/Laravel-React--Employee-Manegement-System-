<?php

use App\Http\Controllers\AuthController;
use App\Http\Controllers\DepartmentController;
use App\Http\Controllers\EmployeeController;
use App\Http\Controllers\LeaveController;
use App\Http\Controllers\LeaveReportController;
use App\Http\Controllers\ProductController;
use App\Http\Controllers\SalaryController;
use App\Models\Salary;
use Faker\Guesser\Name;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\Route;


Route::post('/register', [AuthController::class, 'register'])->name('register');
Route::post('/admin/login', [AuthController::class, 'login']);
// Route::post('/admin/change-password',[AuthController::class, 'adminChangePassword']);
Route::post('/admin/change-password', [AuthController::class, 'adminChangePassword']);
Route::post('/employee/change-password', [AuthController::class, 'employeeChangePassword']);
Route::post('/employee/login', [AuthController::class, 'EmployeeLogin']);


Route::post('forgot-password', [AuthController::class, 'sendResetLinkEmail']);
Route::post('reset-password', [AuthController::class, 'reset']);

Route::group(['middleware' => ['auth:sanctum', 'checkAdminRole']], function () {

    //Admin Create Department
    Route::get('/department', [DepartmentController::class, 'index']);
    Route::post('/department/store', [DepartmentController::class, 'store']);
    Route::post('/department/delete/{id}', [DepartmentController::class, 'destroy']);
    Route::get('/department/edit/{id}', [DepartmentController::class, 'getById']);
    Route::post('department/update/{id}', [DepartmentController::class, 'update']);


    //Admin Create Employee
    Route::get('/employee', [EmployeeController::class, 'index']);
    Route::post('/employee/store', [EmployeeController::class, 'store']);
    Route::post('/employee/delete/{id}', [EmployeeController::class, 'destroy']);
    Route::get('/employee/edit/{id}', [EmployeeController::class, 'getById']);
    Route::post('employee/update/{id}', [EmployeeController::class, 'update']);


    //Admin View Profile employee
    Route::get('/employeeAdmin/profile/{id}', [EmployeeController::class, 'employeeAdminProfile']);


    Route::get('/salary', [EmployeeController::class, 'index']);
    Route::post('/salary/delete/{id}', [EmployeeController::class, 'destroy']);
    Route::get('/salary/edit/{id}', [EmployeeController::class, 'getById']);
    Route::post('salary/update/{id}', [EmployeeController::class, 'update']);
    
    
    Route::get('/leave', [LeaveController::class, 'index']);
    Route::post('/leave/store', [LeaveController::class, 'store']);
    Route::post('/leave/delete/{id}', [LeaveController::class, 'destroy']);
    Route::get('/leave/edit/{id}', [LeaveController::class, 'getById']);
    Route::post('leave/update/{id}', [LeaveController::class, 'update']);
    
    //Admin Update Employee Salary
    Route::get('employeeAdmin/salary/{id}', [SalaryController::class, 'employeeAdminSalaryEmployee']);
    Route::get('department/{id}/employees', [SalaryController::class, 'getEmployeesByDepartment']);

    //admin Update Salary for Employee
    Route::post('admin/updateSalary/store', [SalaryController::class, 'store']);


    //Admin Update Leave for Employee
    Route::get('/admin/leave', [LeaveReportController::class, 'indexAdmin']);
    Route::get('/admin/leave/view/{id}', [LeaveReportController::class, 'getLeaveView']);
    Route::post('admin/leave/update-status/{id}', [LeaveReportController::class, 'adminUpdateStatusLeaveEmployee']);

});

Route::middleware(['auth:sanctum', 'checkEmployeeRole'])->group(function () {
    
    Route::get('/employee/profile', [EmployeeController::class, 'employeeProfile']);

    //Employee View Salary
    Route::get('/employee/salary', [SalaryController::class, 'getEmployeeSalary']);
    // routes for employees only
   
    Route::get('/leave-report', [LeaveReportController::class, 'index']);
    Route::get('/leave-report/getLeave', [LeaveReportController::class, 'getLeave']);
    Route::post('/leave-report/store', [LeaveReportController::class, 'store']);
    Route::post('/leave-report/delete/{id}', [LeaveReportController::class, 'destroy']);
    Route::get('/leave-report/edit/{id}', [LeaveReportController::class, 'getById']);
    Route::post('leave-report/update/{id}', [LeaveReportController::class, 'update']);


    Route::post('/admin/leave/store', [LeaveReportController::class, 'store']);
    Route::post('/admin/leave/delete/{id}', [LeaveReportController::class, 'destroy']);
    Route::get('/admin/leave/edit/{id}', [LeaveReportController::class, 'getById']);
    Route::post('/admin/leave/update/{id}', [LeaveReportController::class, 'update']);


    // Employee routes (only employee can access)
});
