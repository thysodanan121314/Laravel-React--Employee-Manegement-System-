<?php

namespace App\Http\Controllers;

use App\Models\Leave;
use App\Models\Leave_report;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\Validator;

class LeaveReportController extends Controller
{
    public function index(Request $request)
    {

        // dd($request->status);
    $employee = Auth::guard('employee')->user();
   
        // Individual field filters

        // dd($data);
    // Get only leave reports for the logged-in employee
    $reports =Leave_report::where('employee_id', $employee->id)
                ->orderBy('id', 'DESC')->with('leave')->get();
    $leaveType=Leave::all();
        
        return response()->json([
            'status' => true,
            'message' => 'Leave reports retrieved successfully',
            'data' => $reports,
            'leave_types' => $leaveType, // Include leave types in the response
        ], 200);
    }
    public function indexAdmin(Request $request)
    
        // Get the authenticated employee from the employee guard
    {
   
    // Get only leave reports for the logged-in employee
     $query  = Leave_report::orderBy('id', 'DESC')->with(['leave', 'employee']);

        // Individual field filters
    if($request->filled('status')) {
        $query->where('status', $request->status);
    }
      if($request->filled('search')) {
        $query->where(function($q) use ($request) {
            $q->where('employee_id', 'like', '%' . $request->search . '%')
              ->orWhereHas('employee', function($sub) use ($request) {
                  $sub->where('name', 'like', '%' . $request->search . '%');
              });
        });
    }

        // dd($data);
    // Get only leave reports for the logged-in employee
    $reports =$query->get();
        return response()->json([
            'status' => true,
            'message' => 'Leave reports retrieved successfully',
            'data' => $reports,
        ], 200);
    }
    public function getLeaveView($id)
    {
   
    // Get only leave reports for the logged-in employee
    $reports = Leave_report::where('id',$id)->orderBy('id', 'DESC')->with(['leave','department','employee']) // Assuming you have a relationship defined in Leave_report model
                ->get();
        return response()->json([
            'status' => true,
            'message' => 'Leave reports retrieved successfully',
            'data' => $reports,
        ], 200);
    }
   public function adminUpdateStatusLeaveEmployee(Request $request, $id)
{
    $validator = Validator::make($request->all(), [
        'status' => 'required|in:approved,rejected'
    ]);
    if ($validator->fails()) {
        return response()->json([
            'status' => false,
            'message' => 'Validation failed',
            'errors' => $validator->errors(),
        ], 422);
    }

    $report = Leave_report::find($id);
    if (!$report) {
        return response()->json([
            'status' => false,
            'message' => "Leave report not found with id: {$id}",
        ], 404);
    }

    // Only update if status is not already approved or rejected
    if ($report->status === 'approved' || $report->status === 'rejected') {
        return response()->json([
            'status' => false,
            'message' => 'Leave report already finalized',
        ], 400);
    }

    $report->status = $request->status;
    $report->approved_date = now();
    $report->save();

    return response()->json([
        'status' => true,
        'message' => 'Leave report status updated successfully',
        'data' => $report,
    ], 200);
}
    public function getLeave()
    {
        $leaveType=Leave::all();
        
        return response()->json([
            'status' => true,
            'message' => 'Leave reports retrieved successfully',
            'leave_types' => $leaveType, // Include leave types in the response
        ], 200);
    }

    public function store(Request $request)
    {
         // Get the authenticated employee from the employee guard
    $employee = Auth::guard('employee')->user();
    if (!$employee) {
        return response()->json([
            'status' => false,
            'message' => 'Unauthorized',
        ], 401);
    }
        $validator = Validator::make($request->all(), [
            // 'employee_id'   => 'required|exists:employees,id',
            // 'leave_id'      => 'required|exists:leaves,id',
            // 'leave_date'    => 'required|date',
            // 'start_work'    => 'required|date',
            // 'leave_type'    => 'required|string|max:255',
            // // 'reason'     => 'nullable|string',
            // 'status'        => 'required|in:pending,approved,rejected',
            // 'approved_date' => 'nullable|date',
        ]);

        if ($validator->fails()) {
            return response()->json([
                'status' => false,
                'message' => 'Validation failed',
                'errors' => $validator->errors(),
            ], 422);
        }

        $report = new Leave_report();
        $report->employee_id   = $employee->id; // <-- set from token
        $report->leave_id      = $request->leave_id;
        $report->leave_date    = $request->leave_date;
        $report->start_work    = $request->start_work;
        // $report->leave_type    = $request->leave_type;
        $report->reason     = $request->reason;
        $report->status        = "Pending";
        // $report->approved_date = $request->approved_date;
        $report->save();

        return response()->json([
            'status' => true,
            'message' => 'Leave report created successfully',
            'data' => $report,
        ], 201);
    }

    /**
     * Display the specified leave report
     */
    public function getById(string $id)
    {
        $report = Leave_report::find($id);

        if (!$report) {
            return response()->json([
                'status' => false,
                'message' => "Leave report not found with id: {$id}",
            ], 404);
        }

        return response()->json([
            'status' => true,
            'message' => 'Leave report found successfully',
            'data' => $report,
        ], 200);
    }

    /**
     * Update the specified leave report
     */
    public function update(Request $request, string $id)
    {
        $validator = Validator::make($request->all(), [
            'employee_id'   => 'sometimes|required|exists:employees,id',
            'leave_id'      => 'sometimes|required|exists:leaves,id',
            'leave_date'    => 'sometimes|required|date',
            'start_work'    => 'sometimes|required|date',
            'leave_type'    => 'sometimes|required|string|max:255',
            // 'reason'     => 'nullable|string',
            'status'        => 'sometimes|required|in:pending,approved,rejected',
            'approved_date' => 'nullable|date',
        ]);

        if ($validator->fails()) {
            return response()->json([
                'status' => false,
                'message' => 'Validation failed',
                'errors' => $validator->errors(),
            ], 422);
        }

        $report = Leave_report::find($id);

        if (!$report) {
            return response()->json([
                'status' => false,
                'message' => "Leave report not found with id: {$id}",
            ], 404);
        }

        // Update fields only if present in request
        if ($request->has('employee_id'))   $report->employee_id   = $request->employee_id;
        if ($request->has('leave_id'))      $report->leave_id      = $request->leave_id;
        if ($request->has('leave_date'))    $report->leave_date    = $request->leave_date;
        if ($request->has('start_work'))    $report->start_work    = $request->start_work;
        if ($request->has('leave_type'))    $report->leave_type    = $request->leave_type;
        // if ($request->has('reason'))     $report->reason        = $request->reason;
        if ($request->has('status'))        $report->status        = $request->status;
        if ($request->has('approved_date')) $report->approved_date = $request->approved_date;

        $report->save();

        return response()->json([
            'status' => true,
            'message' => 'Leave report updated successfully',
            'data' => $report,
        ], 200);
    }

    /**
     * Remove the specified leave report
     */
    public function destroy(string $id)
    {
        $report =Leave_report::find($id);

        if (!$report) {
            return response()->json([
                'status' => false,
                'message' => "Leave report not found with id: {$id}",
            ], 404);
        }
        $report->delete();
        return response()->json([
            'status' => true,
            'message' => 'Leave report deleted successfully',
        ], 200);
    }
}