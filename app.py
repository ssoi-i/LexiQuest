
from flask import Flask

app = Flask(__name__)


@app.route("/")
def home():
    return """
    <html>
    <head>
        <meta charset="UTF-8">
        <title>LexiQuest</title>
        <style>
            body {
                background: #182820;
                color: #e8d9b5;
                text-align: center;
                padding-top: 15vh;
                font-family: Georgia, serif;
            }
            h1 {
                font-size: 64px;
                letter-spacing: 6px;
            }
            h2 {
                font-weight: normal;
            }
            p {
                color: #a6b9a0;
            }
        </style>
    </head>
    <body>
        <h1>LexiQuest</h1>
        <h2>The Paths of Wisdom</h2>
        <p>Every choice shapes your destiny.</p>
        <p>Development Build 0.0.1</p>
    </body>
    </html>
    """


if __name__ == "__main__":
    app.run(debug=True)
