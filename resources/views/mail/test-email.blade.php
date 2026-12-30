@extends('mail.layout')

@section('title', 'Your email settings work')

@section('content')
    <p style="margin:0;">This test was sent from the {{ config('app.name') }} admin panel. New enquiries and confirmations will go out with the same settings.</p>
@endsection
