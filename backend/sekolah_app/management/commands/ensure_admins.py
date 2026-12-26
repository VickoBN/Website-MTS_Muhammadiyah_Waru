import json
import os

from django.contrib.auth import get_user_model
from django.core.management.base import BaseCommand, CommandError


class Command(BaseCommand):
    help = "Create or update staff accounts from ADMIN_BOOTSTRAP_USERS."

    def handle(self, *args, **options):
        raw_users = os.environ.get("ADMIN_BOOTSTRAP_USERS", "[]")
        try:
            users = json.loads(raw_users)
        except json.JSONDecodeError as error:
            raise CommandError("ADMIN_BOOTSTRAP_USERS must contain valid JSON.") from error

        if not isinstance(users, list):
            raise CommandError("ADMIN_BOOTSTRAP_USERS must be a JSON list.")

        User = get_user_model()
        for entry in users:
            if not isinstance(entry, dict):
                raise CommandError("Each admin account must be a JSON object.")

            username = entry.get("username", "").strip()
            password = entry.get("password", "")
            if not username or not password:
                raise CommandError("Each admin account needs a username and password.")

            user, created = User.objects.get_or_create(username=username)
            user.is_active = True
            user.is_staff = True
            user.set_password(password)
            user.save(update_fields=["is_active", "is_staff", "password"])
            action = "dibuat" if created else "diperbarui"
            self.stdout.write(f"Akun staf {username} {action}.")
