<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Concerns\HasUuids;
use Illuminate\Database\Eloquent\Model;

class Notification extends Model
{
    use HasUuids;

    protected $guarded = ['id'];

    public function users()
{
    return $this->belongsToMany(User::class, 'notification_users')
                ->withPivot('read_at')
                ->withTimestamps();
}   
}
