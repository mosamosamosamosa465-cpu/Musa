# Python Flask Backend
from flask import Flask, request

app = Flask(__name__)

@app.route('/submit', methods=['POST'])
def submit_form():
    name = request.form.get('name')
    email = request.form.get('email')
    message = request.form.get('message')

    # تخزين البيانات أو إرسالها للإيميل
    print(f"New message from {name} ({email}): {message}")

    return "تم إرسال رسالتك بنجاح!"

if __name__ == '__main__':
    app.run(debug=True)
