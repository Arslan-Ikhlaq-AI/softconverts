Hello {!! $licence->user?->name !!},

Thank you for buying {!! $licence->app_name !!}. This is your licence key:

{!! $licence->key !!}

If you already used this key for the trial, the app unlocks by itself the next time it is online. Otherwise open the app, enter the key and choose Activate.

The key works on {!! $licence->max_devices === 1 ? 'one computer' : "{$licence->max_devices} computers" !!}. To move it to another computer, reply to this email.

The {!! config('app.name') !!} team
