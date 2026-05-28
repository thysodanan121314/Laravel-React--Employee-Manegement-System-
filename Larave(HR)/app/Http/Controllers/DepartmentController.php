<?php

namespace App\Http\Controllers;

use App\Models\Department;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;

class DepartmentController extends Controller
{
        public function index()
    {
        $members = Department::orderBy('id', 'DESC')->get();
        if ($members->isEmpty()) {
            return response()->json([
                'status' => false,
                'message' => 'No members found',
            ], 404);
        } 
        return response()->json([
            'status' => true,
            'message' => 'Members retrieved successfully',
            'data' => $members,
        ], 200);
    }
    
    public function store(Request $request)
    {
        $validator = Validator::make($request->all(), [
            'name' => 'required',
        ]);

        if ($validator->fails()) {
            return response()->json([
                'status' => false,
                'message' => 'Validation failed',
                'errors' => $validator->errors(),
            ], 422);
        }

        $member = new Department();
        $member->name = $request->name;
        $member->des = $request->desc;
        $member->save();

        return response()->json([
            'status' => true,
            'message' => 'Brand created successfully',
            'data' => $member,
        ], 201);
    }

    /**
     * Display the specified member
     */
    public function getById(string $id)
    {
        $member = Department::find($id);
        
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

        $member = Department::find($id);
        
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
        $member = Department::find($id);
        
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
