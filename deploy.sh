#!/usr/bin/env bash
#
# Deploys the SoftConverts website on the server (Hostinger, or a cPanel host such as Namecheap).
#
# GitHub Actions builds every push to main into the production branch
# (.github/workflows/deploy.yml). Run on the server, from the folder the site
# was cloned into, this script brings that build in:
#
#   bash ~/softconverts/deploy.sh
#
# The domain's document root must be the "public" folder inside it. Hostinger always serves
# ~/domains/softconverts.com/public_html, so there that folder is a link to ~/softconverts/public.
#
# Without git it also works: run "npm run build" on your computer, upload the
# project without node_modules, vendor, .env, public/hot and database/database.sqlite,
# then run it.
#
# The first run writes .env with the production settings and a new app key.
# Later runs keep .env as it is: edit it on the server to change a setting, then run this again.
#
# After the first run, make an account for each person who uses the admin panel:
#
#   /opt/alt/php83/usr/bin/php artisan admin:create

set -euo pipefail

# PHP 8.3, the version the site is built and tested on; the server's default php may differ.
PHP_BIN="${PHP_BIN:-/opt/alt/php83/usr/bin/php}"
DEPLOY_BRANCH="${DEPLOY_BRANCH:-production}"

write_production_env() {
    cat > .env <<'EOF'
APP_NAME=SoftConverts
APP_ENV=production
APP_KEY=
APP_DEBUG=false
APP_URL=https://softconverts.com

LOG_CHANNEL=daily
LOG_LEVEL=warning

# Enquiries and accounts live in database/database.sqlite
# (or set DB_CONNECTION=mysql and the DB_* settings for a cPanel MySQL database).
DB_CONNECTION=sqlite
SESSION_DRIVER=database
SESSION_SECURE_COOKIE=true
CACHE_STORE=file
QUEUE_CONNECTION=sync

# Until SMTP is saved in the admin panel (Email settings), emails are only logged.
MAIL_MAILER=log
MAIL_FROM_ADDRESS=contact@softconverts.com
MAIL_FROM_NAME=SoftConverts

# Shown on the website
CONTACT_EMAIL=contact@softconverts.com

# Shared hosting cannot keep the Inertia SSR server running, so pages are drawn in the browser.
INERTIA_SSR_ENABLED=false
EOF
}

# Rules for this server only, put ahead of the repo's public/.htaccess: PHP 8.3 for the site
# (cPanel only, Hostinger sets the version in hPanel), and one address for it, https without www.
# Certificate checks under /.well-known pass through.
server_htaccess_rules() {
    local host="$1"
    local host_pattern="${host//./\\.}"

    echo '# Added by deploy.sh on the server: edit public/.htaccess in the repo instead.'

    if [[ ! -d "$HOME/domains/$host" ]]; then
        cat <<'EOF'
<IfModule mime_module>
    AddHandler application/x-httpd-alt-php83 .php .php8 .phtml
</IfModule>

EOF
    fi

    # A CDN in front of the site may reach it over http, and says so in X-Forwarded-Proto.
    cat <<EOF
<IfModule mod_rewrite.c>
    RewriteEngine On
    RewriteCond %{REQUEST_URI} !^/\.well-known/
    RewriteCond %{HTTPS} off
    RewriteCond %{HTTP:X-Forwarded-Proto} !^https$ [NC]
    RewriteRule ^ https://${host}%{REQUEST_URI} [L,R=301]

    RewriteCond %{REQUEST_URI} !^/\.well-known/
    RewriteCond %{HTTP_HOST} !^${host_pattern}$ [NC]
    RewriteRule ^ https://${host}%{REQUEST_URI} [L,R=301]
</IfModule>
# End of the rules added by deploy.sh

EOF
}

main() {
    local app_dir site_host is_first_deploy=false

    app_dir="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
    cd "$app_dir"

    if [[ -d .git ]]; then
        echo "→ Fetching the latest build from the $DEPLOY_BRANCH branch"
        git fetch --depth 1 origin "$DEPLOY_BRANCH"
        git reset --hard FETCH_HEAD
    fi

    if [[ ! -f public/build/manifest.json ]]; then
        echo "✗ public/build is missing. Run \"npm run build\" and bring that folder along." >&2
        exit 1
    fi

    # Left by "npm run dev". With it, the live site would look for files on your computer.
    rm -f public/hot

    if [[ ! -f .env ]]; then
        echo "→ Writing .env with the production settings"
        write_production_env
        is_first_deploy=true
    fi

    echo "→ Installing Composer packages"
    # Hostinger turns off proc_open, which Composer needs to run scripts, so the one that matters runs after it.
    "$PHP_BIN" "$(command -v composer)" install --no-dev --no-scripts --optimize-autoloader --no-interaction --no-progress
    rm -f bootstrap/cache/{config,events,packages,routes-v7,services}.php
    "$PHP_BIN" artisan package:discover

    if grep -q '^APP_KEY=$' .env; then
        "$PHP_BIN" artisan key:generate --force
    fi

    echo "→ Adding the server's rules to public/.htaccess"
    site_host="$(sed -n 's#^APP_URL=https\{0,1\}://\([^/]*\).*#\1#p' .env)"
    sed -i '/^# Added by deploy.sh on the server/,/^# End of the rules added by deploy.sh/d' public/.htaccess
    { server_htaccess_rules "$site_host"; cat public/.htaccess; } > public/.htaccess.new
    mv public/.htaccess.new public/.htaccess

    # SQLite is the default: its file sits in database/, which git leaves alone.
    if ! grep -qE '^DB_CONNECTION=[^s]' .env; then
        touch database/database.sqlite
    fi

    echo "→ Updating the database"
    "$PHP_BIN" artisan migrate --force

    echo "→ Caching config, routes, views and events"
    "$PHP_BIN" artisan optimize

    echo "✓ Deployed to https://$site_host"

    # Anyone can try "password" on the login page, so do not leave it there.
    "$PHP_BIN" artisan admin:check

    if [[ "$is_first_deploy" == true ]]; then
        echo "→ Next, make your admin panel account: $PHP_BIN artisan admin:create"
    fi
}

# One line, so bash has read all of it before git reset replaces this file.
main "$@"; exit
