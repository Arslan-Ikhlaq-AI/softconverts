@extends('mail.layout')

@section('title', "New enquiry from {$enquiry->name}")

@section('content')
    <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="margin:0 0 20px;">
        @foreach (['Name' => $enquiry->name, 'Email' => $enquiry->email, 'Needs' => $enquiry->service->label()] as $label => $value)
            <tr>
                <td width="80" style="padding:6px 0;color:#767268;">{{ $label }}</td>
                <td style="padding:6px 0;color:#141414;font-weight:600;word-break:break-word;">{{ $value }}</td>
            </tr>
        @endforeach
    </table>
    <div style="margin:0 0 24px;padding:18px 20px;background:#f6f5f2;border-radius:12px;color:#141414;word-break:break-word;">{!! nl2br(e($enquiry->message)) !!}</div>
    <a href="{{ route('enquiries.show', $enquiry) }}" style="display:inline-block;padding:12px 24px;background:#141414;border-radius:100px;color:#ffffff;font-weight:600;text-decoration:none;">Open in the admin panel</a>
    <p style="margin:20px 0 0;font-size:14px;">You can also reply to this email. Your answer goes to {{ $enquiry->name }}.</p>
@endsection
