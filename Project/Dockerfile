FROM python:3.10-slim
WORKDIR /app
COPY requirements.txt .
RUN pip install --no-cache-dir -r requirements.txt
COPY ./data ./
COPY ./instance ./instance
EXPOSE 5200
CMD ["python", "app.py"]