import csv
import os

import psycopg2
from dotenv import load_dotenv

load_dotenv(os.path.join(os.path.dirname(__file__), '..', 'server', '.env'))

conn = psycopg2.connect(os.environ['DATABASE_URL'])
cur = conn.cursor()
cur.execute('SELECT id, title, description, status, created_at FROM tasks ORDER BY id')
rows = cur.fetchall()
headers = [col[0] for col in cur.description]

with open('tasks.csv', 'w', newline='', encoding='utf-8') as f:
    writer = csv.writer(f)
    writer.writerow(headers)
    writer.writerows(rows)

print(f'Выгружено задач: {len(rows)} -> tasks.csv')
cur.close()
conn.close()
