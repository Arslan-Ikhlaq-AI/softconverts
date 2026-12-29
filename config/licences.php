<?php

return [

    /*
     * Signs the licences of the desktop apps. Made once with "php artisan licences:key".
     * Keep a copy somewhere safe: without it, no installed app can be activated again.
     */
    'private_key' => env('LICENCE_KEY_FILE', storage_path('licence.key')),

];
