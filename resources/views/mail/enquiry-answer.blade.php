@extends('mail.layout')

@section('title', 'Our reply to your message')

@section('content')
    <div style="color:#141414;word-break:break-word;">{!! nl2br(e($body)) !!}</div>
    <div style="margin:28px 0 0;padding:0 0 0 16px;border-left:3px solid #e5e2db;font-size:14px;color:#767268;word-break:break-word;">
        <p style="margin:0 0 6px;font-weight:600;">You wrote on {{ $enquiry->created_at->format('j F Y') }}:</p>
        {!! nl2br(e($enquiry->message)) !!}
    </div>
@endsection
