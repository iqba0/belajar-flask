from flask import Flask, render_template, request, Response
import requests
import json

app = Flask(__name__)

OllAMA_API_URL = "http://localhost:11434/api/generate"
MODEL_NAME = "deepseek-r1:8b"

@app.route('/')
def home():
    return render_template('index.html')

@app.route("/chat", methods=["POST"])
def chat():
    user_input = request.json.get("message")

    def generate():
        payload = {
            "model": MODEL_NAME,
            "prompt": f"Answer in 1 short casual sentence ONLY. Do not explain. User said: {user_input}",
            "stream": True
        }
        with requests.post(OllAMA_API_URL, json=payload, stream=True) as r:
            for line in r.iter_lines():
                if line:
                    data = json.loads(line.decode("utf-8"))
                    if "response" in data:
                        yield data["response"]
    return Response(generate(), mimetype="text/plain")

if __name__ == '__main__':
    app.run(debug=True)