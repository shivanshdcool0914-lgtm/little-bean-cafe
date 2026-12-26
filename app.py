
# ==================================================
# LITTLE BEAN CAFE SERVER
# ==================================================

from flask import Flask, send_from_directory


# ==================================================
# INITIALIZATION
# ==================================================

app = Flask(__name__)


# ==================================================
# ROUTES
# ==================================================

@app.route("/")
@app.route("/pages/index.html")
@app.route("/pages/index.html/<section>")
def index(section=None):
    return send_from_directory("pages", "index.html")

@app.route("/404.html")
def error_page():
    return send_from_directory(".", "404.html")


# ==================================================
# SOURCE FILES
# ==================================================

@app.route("/src/<path:filename>")
def source_files(filename):
    return send_from_directory("src", filename)



# ==================================================
# CUSTOM 404 PAGE
# ==================================================

@app.errorhandler(404)
def page_not_found(error):
    return send_from_directory(".", "404.html"), 404


# ==================================================
# SERVER
# ==================================================

if __name__ == "__main__":
    app.run(debug=True, port=5000)
