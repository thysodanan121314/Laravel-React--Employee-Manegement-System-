<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Salary extends Model
{
      public function salary(){
        return $this->belongsTo(Salary::class);
    }
   
    public function employee(){
        return $this->belongsTo(Employee::class);
    }
}
