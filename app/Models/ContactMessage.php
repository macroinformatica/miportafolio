<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class ContactMessage extends Model
{
    protected $fillable = [
        'name', 'email', 'phone', 'topic', 'message', 'ip', 'user_agent', 'mail_sent',
    ];

    protected $casts = [
        'mail_sent' => 'boolean',
        'read_at'   => 'datetime',
    ];
}
