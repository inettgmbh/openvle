# Credentials and tokens: never searchable or sortable (a match or an ordering
# would leak them bit by bit) and never written to the changelog
SENSITIVE_FIELDS = frozenset(
    {
        "hashed_password",
        "password",
        "password_new",
        "twoFactorSecret",
        "resetToken",
        "resetTokenCreatedAt",
        "mailValidateToken",
    }
)
