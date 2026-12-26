FROM python:3.12-slim
RUN pip install --no-cache-dir uv
WORKDIR /app
ENV UV_PROJECT_ENVIRONMENT=/opt/venv UV_CACHE_DIR=/tmp/uv-cache PATH=/opt/venv/bin:$PATH
COPY pyproject.toml uv.lock ./
RUN uv sync --frozen --no-dev
COPY . .
RUN SECRET_KEY=hanya-untuk-build python manage.py collectstatic --noinput \
 && rm -rf /tmp/uv-cache && useradd -m app && mkdir -p media && chown -R app /app /opt/venv
USER app
CMD ["sh", "-c", "python manage.py migrate --noinput && python manage.py ensure_admins && gunicorn config.wsgi --bind 0.0.0.0:${PORT:-8000}"]
