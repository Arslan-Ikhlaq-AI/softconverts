@extends('mail.layout')

@section('title', "Your {$licence->app_name} licence is ready")

@section('content')
    <p style="margin:0 0 16px;">Hello {{ $licence->user?->name }},</p>
    <p style="margin:0 0 16px;">Thank you for buying {{ $licence->app_name }}. This is your licence key:</p>
    <p style="margin:0 0 16px;font-size:20px;font-weight:600;letter-spacing:1px;">{{ $licence->key }}</p>
    <p style="margin:0 0 16px;">If you already used this key for the trial, the app unlocks by itself the next time it is online. Otherwise open the app, enter the key and choose Activate.</p>
    <p style="margin:0 0 16px;">The key works on {{ $licence->max_devices === 1 ? 'one computer' : "{$licence->max_devices} computers" }}. To move it to another computer, reply to this email.</p>
    <p style="margin:0;">The {{ config('app.name') }} team</p>
@endsection
