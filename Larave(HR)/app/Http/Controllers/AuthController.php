<?php

namespace App\Http\Controllers;

use App\Models\Employee;
use App\Models\User;
use App\Notifications\CustomResetPassword;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Facades\Password;
use Illuminate\Support\Facades\Validator;

class AuthController extends Controller
{
    public function login(Request $request)
    {
        $validator = Validator::make($request->all(), [
            // 'name'=>'required',
            'email' => 'required',
            'password' => 'required',
        ]);
        if ($validator->fails()) {
            return response([
                'status' => false,
                'errors' => $validator->errors()
            ], 422);
        }
        $credentials = $request->only('email', 'password');
        if (Auth::attempt($credentials)) {
            $token = Auth::user()->createToken('API Token')->plainTextToken;
            return response([
                'status' => true,
                'token' => $token,
                'message' => 'login successfully'
            ], 200);
        } else {
            return response([
                'status' => false,
                'message' => 'Invalid email or password'
            ], 401);
        }
    }
    public function EmployeeLogin(Request $request)
    {
        $validator = Validator::make($request->all(), [
            'email' => 'required',
            'password' => 'required',
        ]);
        if ($validator->fails()) {
            return response([
                'status' => false,
                'errors' => $validator->errors()
            ], 422);
        }
        $employee = Employee::where('email', $request->email)->first();
        if (!$employee || !Hash::check($request->password, $employee->password)) {
            return response()->json([
                'status' => false,
                'message' => 'អ៊ីមែល ឬពាក្យសម្ងាត់មិនត្រឹមត្រូវទេ'
            ], 401);
        }
        $employee->tokens()->delete();

        // Create new token
        $token = $employee->createToken('API Token')->plainTextToken;

        return response()->json([
            'status' => true,
            'message' => 'ចូលប្រើប្រាស់ដោយជោគជ័យ',
            'data' => [
                'empl$employee' => [
                    'id' => $employee->id,
                    'name' => $employee->name,
                    'email' => $employee->email,
                    'position' => $employee->position,
                    'phone' => $employee->phone,
                    'hire_date' => $employee->hire_date,
                    'status' => $employee->status,
                ],
            ],
            'token' => $token,
            'token_type' => 'Bearer',
            'role' => 'empl$employee'
        ], 200);
    }
    public function adminChangePassword(Request $request)
    {
        $user = Auth::user(); // for admin, authenticated via sanctum
        if (!$user) {
            return response()->json(['status' => false, 'message' => 'Unauthorized'], 401);
        }

        $validator = Validator::make($request->all(), [
            // 'old_password' => 'required',
            // 'new_password' => 'required|min:6|confirmed', // expects new_password_confirmation
        ]);

        if ($validator->fails()) {
            return response()->json([
                'status' => false,
                'message' => 'Validation failed',
                'errors' => $validator->errors(),
            ], 422);
        }

        if (!Hash::check($request->old_password, $user->password)) {
            return response()->json([
                'status' => false,
                'message' => 'Old password is incorrect'
            ], 400);
        }

        $user->password = Hash::make($request->new_password);
        $user->save();

        return response()->json([
            'status' => true,
            'message' => 'Password changed successfully'
        ], 200);
    }
    public function employeeChangePassword(Request $request)
{
    // Authenticate with sanctum guard for Employee
    $employee = Auth::guard('employee')->user();

    // If you're using the default Sanctum setup and Employee is the authenticatable model for employee tokens,
    // then just use Auth::user() instead:
    // $employee = Auth::user();

    if (!$employee) {
        return response()->json(['status' => false, 'message' => 'Unauthorized'], 401);
    }

    $validator = Validator::make($request->all(), [
        // 'old_password' => 'required',
        // 'new_password' => 'required|min:6|confirmed', // expects new_password_confirmation
    ]);

    if ($validator->fails()) {
        return response()->json([
            'status' => false,
            'message' => 'Validation failed',
            'errors' => $validator->errors(),
        ], 422);
    }

    if (!Hash::check($request->old_password, $employee->password)) {
        return response()->json([
            'status' => false,
            'message' => 'Old password is incorrect'
        ], 400);
    }

    $employee->password = Hash::make($request->new_password);
    $employee->save();

    return response()->json([
        'status' => true,
        'message' => 'Password changed successfully'
    ], 200);
}

  public function sendResetLinkEmail(Request $request)
{
    $request->validate(['email' => 'required|email']);
    $user = User::where('email', $request->email)->first();
    if (!$user) {
        return response()->json(['status' => false, 'message' => 'Email not found'], 404);
    }

    $token = app('auth.password.broker')->createToken($user);

    $user->notify(new CustomResetPassword($token, $user->email));

    return response()->json(['status' => true, 'message' => 'Reset email sent! Please check your inbox.']);
}
    public function reset(Request $request)
       {
           $request->validate([
               'token' => 'required',
               'email' => 'required|email',
               'password' => 'required|min:8|confirmed',
           ]);
           $status = Password::reset(
               $request->only('email', 'password', 'password_confirmation', 'token'),
               function ($user, $password) {
                   $user->forceFill(['password' => Hash::make($password)])->save();
               }
           );
           return $status === Password::PASSWORD_RESET
               ? response()->json(['status' => true, 'message' => __($status)])
               : response()->json(['status' => false, 'message' => __($status)], 400);
       }





    public function register(Request $request){
        $validator=Validator::make($request->all(),[
            // 'email'=>'required',
            // 'name'=>'required',
        ]);
        if($validator->fails()){
            return response([
                'status'=>false,
                'errors'=>$validator->errors()
            ],422);
        }
        $user=new User();
        $user->email="nan@gmail.com";
        $user->name="nan";
        $user->role="user";
        $user->password=Hash::make("123");
        $user->save();
        
        //create token for user
        $token=$user->createToken('API Token')->plainTextToken;
        return response([
            'status'=>true,
            'message'=>'Registration successfully created',
            'token'=>$token
            
        ],201);
    }
    // public function logout(){
    //     Auth::user()->tokens()->delete();
    //     return response([
    //        'status'=>true,
    //        'message'=>'logout successfully'
    //     ],200);
    // }
}