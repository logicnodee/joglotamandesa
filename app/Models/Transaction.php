<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Concerns\HasUuids;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\SoftDeletes;
use Illuminate\Notifications\Notifiable;

class Transaction extends Model
{
    use HasFactory, Notifiable, HasUuids, SoftDeletes;

    protected $guarded = ['id'];

    public function items(){
        return $this->hasMany(Item::class);
    }

    public function payments(){
        return $this->hasMany(Payment::class);
    }
}
