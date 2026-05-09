from flask import Flask, jsonify
from flask_cors import CORS
import database
from routes.students import students_bp

app = Flask(__name__)

CORS(app, origins=["http://localhost:5173"])

database.init_db()

app.register_blueprint(students_bp)

@app.route("/")
def home():
    return jsonify({"message": "Flask server is running"}), 200

if __name__ == "__main__":
    app.run(debug=True)