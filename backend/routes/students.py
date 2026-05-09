from flask import Blueprint, jsonify, request
import database

students_bp = Blueprint("students", __name__)

@students_bp.route("/get_students", methods=["GET"])
def get_students():
    conn = database.get_connection()
    cur = conn.cursor()

    cur.execute("SELECT * FROM cors_demo.students ORDER BY id;")
    students = cur.fetchall()

    cur.close()
    conn.close()

    return jsonify(students), 200


@students_bp.route("/get_student/<int:id>", methods=["GET"])
def get_student(id):
    conn = database.get_connection()
    cur = conn.cursor()

    cur.execute("SELECT * FROM cors_demo.students WHERE id = %s;", (id,))
    student = cur.fetchone()

    cur.close()
    conn.close()

    if student is None:
        return jsonify({"message": "Student not found"}), 404

    return jsonify(student), 200


@students_bp.route("/add_student", methods=["POST"])
def add_student():
    data = request.get_json()

    name = data.get("name")
    email = data.get("email")

    conn = database.get_connection()
    cur = conn.cursor()

    cur.execute("""
        INSERT INTO cors_demo.students (name, email)
        VALUES (%s, %s)
        RETURNING *;
    """, (name, email))

    new_student = cur.fetchone()

    conn.commit()
    cur.close()
    conn.close()

    return jsonify(new_student), 201


@students_bp.route("/update_student/<int:id>", methods=["PUT"])
def update_student(id):
    data = request.get_json()

    name = data.get("name")
    email = data.get("email")

    conn = database.get_connection()
    cur = conn.cursor()

    cur.execute("""
        UPDATE cors_demo.students
        SET name = %s, email = %s
        WHERE id = %s
        RETURNING *;
    """, (name, email, id))

    updated_student = cur.fetchone()

    conn.commit()
    cur.close()
    conn.close()

    if updated_student is None:
        return jsonify({"message": "Student not found"}), 404

    return jsonify(updated_student), 200


@students_bp.route("/delete_student/<int:id>", methods=["DELETE"])
def delete_student(id):
    conn = database.get_connection()
    cur = conn.cursor()

    cur.execute("""
        DELETE FROM cors_demo.students
        WHERE id = %s
        RETURNING *;
    """, (id,))

    deleted_student = cur.fetchone()

    conn.commit()
    cur.close()
    conn.close()

    if deleted_student is None:
        return jsonify({"message": "Student not found"}), 404

    return jsonify({"message": "Student deleted"}), 200