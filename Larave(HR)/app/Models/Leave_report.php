<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Leave_report extends Model
{
    public function leave(){
        return $this->belongsTo(Leave::class);
    }
    public function department(){
        return $this->belongsTo(Department::class);
    }
    public function employee(){
        return $this->belongsTo(Employee::class);
    }
}
