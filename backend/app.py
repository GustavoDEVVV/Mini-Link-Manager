from flask import Flask, jsonify, request
from flask_cors import CORS


app = Flask(__name__)
CORS(app, resources={ r"/api/*": {"origins": "http://localhost:5173"}})
links = []

@app.route("/api/links", methods=["GET"])
def get_links():
    return jsonify(links), 200

@app.route("/api/links", methods=["POST"])
def create_link():
    data = request.get_json(silent=True)

    if not data:
        return jsonify({"error": "Invalid request"}), 400
    

    if("url" not in data or "title" not in data):
        return  jsonify({"error": "Missing required fields"}), 400

    new_link = {
        'url': data["url"],
        'title': data["title"]
    }

    links.append(new_link)
    return jsonify(new_link), 201
    

if __name__ == "__main__":
    app.run(debug=True)