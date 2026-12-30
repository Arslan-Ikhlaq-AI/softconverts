New enquiry from {!! $enquiry->name !!}

Name: {!! $enquiry->name !!}
Email: {!! $enquiry->email !!}
Needs: {!! $enquiry->service->label() !!}

{!! $enquiry->message !!}

Open in the admin panel: {!! route('enquiries.show', $enquiry) !!}
You can also reply to this email. Your answer goes to {!! $enquiry->name !!}.
