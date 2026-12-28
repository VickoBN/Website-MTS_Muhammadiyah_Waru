
FROM python:3.12-bookworm

RUN python -m pip install --no-cache-dir uv

WORKDIR /app

ENV UV_PROJECT_ENVIRONMENT=/opt/venv \
    UV_CACHE_DIR=/tmp/uv-cache \
    PATH="/opt/venv/bin:$PATH"

RUN python -m venv /opt/venv

COPY pyproject.toml uv.lock ./

RUN /usr/local/bin/python -m uv sync --frozen --no-dev --python /opt/venv/bin/python --verbose \
    && test -x /opt/venv/bin/gunicorn

COPY . .

RUN SECRET_KEY=hanya-untuk-build python manage.py collectstatic --noinput \
    && rm -rf /tmp/uv-cache \
    && useradd -m app \
    && mkdir -p media \
    && chown -R app /app \
    && if [ -d /opt/venv ]; then chown -R app /opt/venv; fi

USER app

CMD ["sh", "-c", "python manage.py migrate --noinput && python manage.py ensure_admins && gunicorn config.wsgi --bind 0.0.0.0:${PORT:-8000}"]
