""" from app import create_app

app = create_app()

if __name__ == "__main__":
    print("啟動戰術推演盤：http://127.0.0.1:5000")
    app.run(debug=True)
"""

from app import create_app

app = create_app()

if __name__ == "__main__":
    app.run(host="0.0.0.0", port=5000)
