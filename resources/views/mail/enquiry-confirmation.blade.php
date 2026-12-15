@extends('mail.layout')

@section('title', 'We received your message')

@section('content')
    <p style="margin:0 0 16px;">Hello {{ $enquiry->name }},</p>
    <p style="margin:0 0 16px;">Thank you for writing to {{ config('app.name') }}. Your message has reached our team. We will read it and reply to you by email with our questions about your project.</p>
    <p style="margin:0 0 16px;">If you want to add something, reply to this email.</p>
    <p style="margin:0;">The {{ config('app.name') }} team</p>
    <p style="margin:24px 0 0;font-size:13px;color:#767268;">You get this email because someone entered this address in the contact form on our website. If that was not you, you can ignore it.</p>
@endsection
