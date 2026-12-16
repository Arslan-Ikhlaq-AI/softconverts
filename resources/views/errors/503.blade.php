@extends('errors.layout')

@section('code', '503')
@section('title', 'We will be right back')
@section('message', 'The website is being updated. Try again in a few minutes.')
@section('links')
    <a href="/">Try again</a>
@endsection
